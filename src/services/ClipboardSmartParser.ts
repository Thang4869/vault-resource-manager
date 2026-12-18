import { CreateResourceInput } from '../domain/types';
import { ImageDataUrlValidator } from '../validators/ImageDataUrlValidator';
import { ColorUtils } from '../utils/ColorUtils';

const IMAGE_TITLE = 'Ảnh từ clipboard';

export class ClipboardSmartParser {
  public static parse(text: string): CreateResourceInput | null {
    const value = text.trim();
    if (!value) return null;

    if (/^https?:\/\/\S+$/i.test(value)) {
      try {
        const url = new URL(value);
        return {
          type: 'link',
          title: url.hostname.replace(/^www\./, ''),
          url: value
        };
      } catch {
        return { type: 'text', title: this.titleFrom(value), content: value };
      }
    }

    if (/^(?:#[\da-f]{3}(?:[\da-f]{3})?|rgba?\([^)]*\))$/i.test(value) && ColorUtils.parse(value)) {
      return { type: 'color', title: value.toUpperCase(), colorInput: value };
    }

    if (this.looksLikeCode(value)) {
      return { type: 'code', title: this.titleFrom(value), code: value, language: this.guessLanguage(value) };
    }

    return { type: 'text', title: this.titleFrom(value), content: value };
  }

  public static async parseImageBlob(blob: Blob): Promise<CreateResourceInput> {
    if (blob.size === 0 || blob.size > ImageDataUrlValidator.MAX_IMAGE_BYTES) {
      throw new Error('Kích thước ảnh phải lớn hơn 0 và không vượt quá 5 MB.');
    }

    const dataUrl = await this.readAsDataUrl(blob);
    const prefix = `data:${blob.type};base64,`;
    const encoded = dataUrl.startsWith(prefix) ? dataUrl.slice(prefix.length) : '';
    const paddingBytes = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0;
    const decodedBytes = encoded.length % 4 === 0
      ? (encoded.length / 4) * 3 - paddingBytes
      : 0;
    if (decodedBytes !== blob.size) {
      throw new Error('Kích thước ảnh clipboard không khớp dữ liệu Base64.');
    }
    const validationError = ImageDataUrlValidator.validate(dataUrl, blob.type, decodedBytes);
    if (validationError) throw new Error(validationError);

    return {
      type: 'image',
      title: IMAGE_TITLE,
      dataUrl,
      mimeType: blob.type,
      sizeBytes: decodedBytes
    };
  }

  private static readAsDataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== 'string') {
          reject(new Error('Không thể đọc dữ liệu ảnh từ clipboard.'));
          return;
        }
        resolve(reader.result);
      };
      reader.onerror = () => reject(reader.error ?? new Error('Không thể đọc dữ liệu ảnh từ clipboard.'));
      reader.readAsDataURL(blob);
    });
  }

  private static looksLikeCode(value: string): boolean {
    return /(?:=>|[{};]|\b(?:const|let|var|function|class|import|export|return|def|select|create table|fn|impl|pub|interface|type)\b|::|\b(?:display|color|margin|padding)\s*:)/i.test(value);
  }

  private static guessLanguage(value: string): string {
    if (/^\s*(?:def |from \w+ import |import \w+\n)/m.test(value)) return 'python';
    if (/^\s*(?:SELECT|CREATE TABLE)\b/im.test(value)) return 'sql';
    if (/^\s*(?:fn |pub\s+fn |use\s+\w+::|impl\s+)/m.test(value)) return 'rust';
    if (/^\s*(?:[.#][\w-]+\s*\{|@media\b)|\b(?:display|color|margin|padding)\s*:[^;]+;/m.test(value)) return 'css';
    if (/^\s*<(?:!doctype|html|div|section)\b/i.test(value)) return 'html';
    if (/^\s*(?:interface|type)\s+\w+|:\s*(?:string|number|boolean)\b/.test(value)) return 'typescript';
    return 'javascript';
  }

  private static titleFrom(value: string): string {
    return value.split(/\r?\n/, 1)[0].trim().slice(0, 80) || 'Quick capture';
  }
}
