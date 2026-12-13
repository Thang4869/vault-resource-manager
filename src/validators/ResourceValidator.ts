import { CreateResourceInput, UpdateResourceInput, ValidationResult, VaultResource } from '../domain/types';
import { ColorUtils } from '../utils/ColorUtils';
import { ImageDataUrlValidator } from './ImageDataUrlValidator';

export class ResourceValidator {
  public static readonly MAX_TITLE_LENGTH = 140;
  public static readonly MAX_IMAGE_BYTES = ImageDataUrlValidator.MAX_IMAGE_BYTES;

  public static sanitizeTags(tags: string[] | undefined): string[] {
    if (!tags || !Array.isArray(tags)) return [];
    const seen = new Set<string>();
    const result: string[] = [];
    for (const raw of tags) {
      const cleaned = raw.trim().toLowerCase().replace(/^#+/, '').slice(0, 32);
      if (cleaned && !seen.has(cleaned)) {
        seen.add(cleaned);
        result.push(cleaned);
      }
    }
    return result;
  }

  public static isValidHttpUrl(value: string): boolean {
    try {
      const url = new URL(value.trim());
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }

  public static validateCreate(input: CreateResourceInput): ValidationResult {
    const errors: Record<string, string> = {};
    const title = (input.title ?? '').trim();

    if (!title) {
      errors.title = 'Vui lòng nhập tiêu đề tài nguyên.';
    } else if (title.length > this.MAX_TITLE_LENGTH) {
      errors.title = `Tiêu đề tối đa ${this.MAX_TITLE_LENGTH} ký tự.`;
    }

    switch (input.type) {
      case 'link': {
        const url = (input.url ?? '').trim();
        if (!url) {
          errors.url = 'Vui lòng nhập đường dẫn URL.';
        } else if (!this.isValidHttpUrl(url)) {
          errors.url = 'URL phải bắt đầu bằng http:// hoặc https:// hợp lệ.';
        }
        break;
      }
      case 'image': {
        const imageError = ImageDataUrlValidator.validate(
          input.dataUrl,
          input.mimeType ?? 'image/png',
          input.sizeBytes ?? 0
        );
        if (imageError) errors.dataUrl = imageError;
        break;
      }
      case 'color': {
        const colorInput = (input.colorInput ?? '').trim();
        if (!colorInput) {
          errors.colorInput = 'Vui lòng nhập mã màu HEX (#6366F1) hoặc RGB (rgb(99, 102, 241)).';
        } else if (!ColorUtils.parse(colorInput)) {
          errors.colorInput = 'Mã màu không hợp lệ. Hỗ trợ #RGB, #RRGGBB hoặc rgb(r, g, b).';
        }
        break;
      }
      case 'text': {
        if (!(input.content ?? '').trim()) {
          errors.content = 'Nội dung văn bản không được để trống.';
        }
        break;
      }
      case 'code': {
        if (!(input.code ?? '').trim()) {
          errors.code = 'Đoạn mã code snippet không được để trống.';
        }
        break;
      }
      default:
        errors.type = 'Loại tài nguyên không được hỗ trợ.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }

  public static validateUpdate(
    type: CreateResourceInput['type'],
    input: UpdateResourceInput,
    existingImage?: Pick<Extract<VaultResource, { type: 'image' }>, 'dataUrl' | 'mimeType' | 'sizeBytes'>
  ): ValidationResult {
    const errors: Record<string, string> = {};

    if (input.title !== undefined) {
      const title = input.title.trim();
      if (!title) {
        errors.title = 'Tiêu đề không được để trống.';
      } else if (title.length > this.MAX_TITLE_LENGTH) {
        errors.title = `Tiêu đề tối đa ${this.MAX_TITLE_LENGTH} ký tự.`;
      }
    }

    if (type === 'link' && input.url !== undefined && !this.isValidHttpUrl(input.url)) {
      errors.url = 'URL phải bắt đầu bằng http:// hoặc https:// hợp lệ.';
    }

    if (type === 'image' && (
      input.dataUrl !== undefined ||
      input.mimeType !== undefined ||
      input.sizeBytes !== undefined
    )) {
      const imageError = ImageDataUrlValidator.validate(
        input.dataUrl ?? existingImage?.dataUrl,
        input.mimeType ?? existingImage?.mimeType,
        input.sizeBytes ?? existingImage?.sizeBytes
      );
      if (imageError) errors.dataUrl = imageError;
    }

    if (type === 'color' && input.colorInput !== undefined && !ColorUtils.parse(input.colorInput)) {
      errors.colorInput = 'Mã màu HEX hoặc RGB không hợp lệ.';
    }

    if (type === 'text' && input.content !== undefined && !input.content.trim()) {
      errors.content = 'Nội dung văn bản không được để trống.';
    }

    if (type === 'code' && input.code !== undefined && !input.code.trim()) {
      errors.code = 'Đoạn mã code snippet không được để trống.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }
}
