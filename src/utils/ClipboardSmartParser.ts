import { CreateResourceInput } from '../domain/types';
import { ColorUtils } from './ColorUtils';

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
      const language = this.guessLanguage(value);
      return { type: 'code', title: this.titleFrom(value), code: value, language };
    }

    return { type: 'text', title: this.titleFrom(value), content: value };
  }

  private static looksLikeCode(value: string): boolean {
    return /(?:=>|[{};]|\b(?:const|let|var|function|class|import|export|return|def|SELECT|CREATE TABLE)\b)/.test(value);
  }

  private static guessLanguage(value: string): string {
    if (/^\s*(?:def |from \w+ import |import \w+\n)/m.test(value)) return 'python';
    if (/^\s*(?:SELECT|CREATE TABLE)\b/im.test(value)) return 'sql';
    if (/^\s*<(?:!doctype|html|div|section)\b/i.test(value)) return 'html';
    if (/^\s*(?:const|let|var)\b/m.test(value) && /:\s*(?:string|number|boolean)\b/.test(value)) return 'typescript';
    return 'javascript';
  }

  private static titleFrom(value: string): string {
    return value.split(/\r?\n/, 1)[0].trim().slice(0, 80) || 'Quick capture';
  }
}
