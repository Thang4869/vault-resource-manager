import { ValidationError } from '../domain/errors';
import { CreateResourceInput, VaultResource } from '../domain/types';
import { ColorUtils } from '../utils/ColorUtils';
import { ResourceValidator } from '../validators/ResourceValidator';

export class ResourceFactory {
  public static generateId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `vault_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  public static create(input: CreateResourceInput): VaultResource {
    const validation = ResourceValidator.validateCreate(input);
    if (!validation.valid) {
      throw new ValidationError('Dữ liệu tài nguyên không hợp lệ.', validation.errors);
    }

    const now = Date.now();
    const base = {
      id: this.generateId(),
      title: input.title.trim(),
      description: input.description?.trim() || undefined,
      collectionId: input.collectionId ?? null,
      tags: ResourceValidator.sanitizeTags(input.tags),
      isFavorite: Boolean(input.isFavorite),
      isPinned: Boolean(input.isPinned),
      createdAt: now,
      updatedAt: now
    };

    switch (input.type) {
      case 'link': {
        const cleanUrl = (input.url ?? '').trim();
        const domain = new URL(cleanUrl).hostname.replace(/^www\./, '');
        return { ...base, type: 'link', url: cleanUrl, domain };
      }
      case 'image': {
        return {
          ...base,
          type: 'image',
          dataUrl: input.dataUrl ?? '',
          mimeType: input.mimeType || 'image/png',
          width: input.width,
          height: input.height,
          sizeBytes: input.sizeBytes ?? 0
        };
      }
      case 'color': {
        const parsed = ColorUtils.parse(input.colorInput ?? '');
        if (!parsed) {
          throw new ValidationError('Mã màu không hợp lệ.', { colorInput: 'Mã màu không hợp lệ.' });
        }
        return {
          ...base,
          type: 'color',
          hex: parsed.hex,
          rgb: parsed.rgb,
          hsl: parsed.hsl
        };
      }
      case 'text': {
        return {
          ...base,
          type: 'text',
          content: (input.content ?? '').trim()
        };
      }
      case 'code': {
        return {
          ...base,
          type: 'code',
          code: input.code ?? '',
          language: (input.language ?? 'typescript').trim().toLowerCase()
        };
      }
    }
  }
}
