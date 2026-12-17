import { ImportExportError } from '../domain/errors';
import { Collection, Tag, VaultBackupPayload, VaultResource } from '../domain/types';
import { ChecksumUtils } from '../utils/ChecksumUtils';
import { ImageDataUrlValidator } from './ImageDataUrlValidator';

export class BackupValidator {
  public static readonly CURRENT_SCHEMA_VERSION = 2;
  public static readonly MIN_SCHEMA_VERSION = 1;
  public static readonly MAX_BACKUP_BYTES = 50 * 1024 * 1024;
  public static readonly MAX_RECORDS = 10_000;

  public static validateAndParse(rawJson: string): VaultBackupPayload {
    if (typeof rawJson !== 'string' || rawJson.length === 0) {
      throw new ImportExportError('Tệp sao lưu đang trống.');
    }
    if (new TextEncoder().encode(rawJson).byteLength > this.MAX_BACKUP_BYTES) {
      throw new ImportExportError('Tệp sao lưu vượt quá giới hạn 50 MB.');
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      throw new ImportExportError('Tệp sao lưu không phải định dạng JSON hợp lệ.');
    }
    if (!this.isRecord(parsed)) {
      throw new ImportExportError('Cấu trúc dữ liệu sao lưu không hợp lệ.');
    }

    if (parsed.app !== 'VAULT') {
      throw new ImportExportError('Tệp JSON này không thuộc ứng dụng VAULT.');
    }
    if (
      !Number.isInteger(parsed.schemaVersion) ||
      typeof parsed.schemaVersion !== 'number' ||
      parsed.schemaVersion < this.MIN_SCHEMA_VERSION ||
      parsed.schemaVersion > this.CURRENT_SCHEMA_VERSION
    ) {
      throw new ImportExportError(`Phiên bản schema (${String(parsed.schemaVersion)}) không được hỗ trợ.`);
    }
    if (!this.isFiniteNumber(parsed.exportedAt) || !this.isRecord(parsed.data)) {
      throw new ImportExportError('Metadata hoặc dữ liệu trong tệp sao lưu không hợp lệ.');
    }

    const { resources, collections, tags } = parsed.data;
    if (!Array.isArray(resources) || !Array.isArray(collections) || !Array.isArray(tags)) {
      throw new ImportExportError('Tệp sao lưu phải có đủ resources, collections và tags.');
    }
    if (resources.length + collections.length + tags.length > this.MAX_RECORDS) {
      throw new ImportExportError(`Bản sao lưu vượt quá giới hạn ${this.MAX_RECORDS} bản ghi.`);
    }
    if (!resources.every((item) => this.isValidResource(item))) {
      throw new ImportExportError('Một hoặc nhiều tài nguyên trong bản sao lưu không hợp lệ.');
    }
    if (!collections.every((item) => this.isValidCollection(item))) {
      throw new ImportExportError('Một hoặc nhiều collection trong bản sao lưu không hợp lệ.');
    }
    if (!tags.every((item) => this.isValidTag(item))) {
      throw new ImportExportError('Một hoặc nhiều tag trong bản sao lưu không hợp lệ.');
    }
    const resourceIds = new Set<string>();
    for (const resource of resources) {
      if (!this.isRecord(resource) || typeof resource.id !== 'string') {
        throw new ImportExportError('Một hoặc nhiều tài nguyên có mã định danh không hợp lệ.');
      }
      if (resourceIds.has(resource.id)) {
        throw new ImportExportError(`Bản sao lưu có tài nguyên trùng mã định danh: ${resource.id}`);
      }
      resourceIds.add(resource.id);
    }
    const collectionIds = new Set(collections.map((collection) => collection.id));
    for (const resource of resources) {
      if (!this.isRecord(resource) || !('collectionId' in resource)) continue;
      if (resource.collectionId !== null &&
        typeof resource.collectionId === 'string' &&
        !collectionIds.has(resource.collectionId)) {
        throw new ImportExportError(`Tài nguyên tham chiếu collection không tồn tại: ${resource.collectionId}`);
      }
    }
    if (typeof parsed.checksum !== 'string' || !parsed.checksum.trim()) {
      throw new ImportExportError('Bản sao lưu thiếu checksum để xác minh tính toàn vẹn.');
    }
    if (!ChecksumUtils.verify(parsed.data, parsed.checksum)) {
      throw new ImportExportError('Kiểm tra checksum thất bại: tệp sao lưu có thể đã bị chỉnh sửa hoặc hỏng.');
    }

    return {
      app: 'VAULT',
      schemaVersion: parsed.schemaVersion,
      exportedAt: parsed.exportedAt,
      checksum: parsed.checksum,
      data: {
        resources: resources as VaultResource[],
        collections: collections as Collection[],
        tags: tags as Tag[]
      }
    };
  }

  private static isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private static isFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
  }

  private static hasBaseResourceFields(value: unknown): value is Record<string, unknown> {
    if (!this.isRecord(value)) return false;
    return (
      typeof value.id === 'string' && value.id.length > 0 &&
      typeof value.title === 'string' && value.title.trim().length > 0 && value.title.length <= 140 &&
      (value.description === undefined || typeof value.description === 'string') &&
      (value.collectionId === null || typeof value.collectionId === 'string') &&
      Array.isArray(value.tags) && value.tags.every((tag) => typeof tag === 'string' && tag.length <= 32) &&
      typeof value.isFavorite === 'boolean' && typeof value.isPinned === 'boolean' &&
      this.isFiniteNumber(value.createdAt) && this.isFiniteNumber(value.updatedAt)
    );
  }

  private static isValidResource(value: unknown): value is VaultResource {
    if (!this.hasBaseResourceFields(value)) return false;
    switch (value.type) {
      case 'link': {
        if (typeof value.url !== 'string' || typeof value.domain !== 'string') return false;
        try {
          const url = new URL(value.url);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      }
      case 'image': {
        return ImageDataUrlValidator.validate(
          value.dataUrl,
          value.mimeType,
          value.sizeBytes
        ) === null;
      }
      case 'color':
        return typeof value.hex === 'string' && /^#[0-9a-f]{6}$/i.test(value.hex) &&
          typeof value.rgb === 'string' && typeof value.hsl === 'string';
      case 'text':
        return typeof value.content === 'string';
      case 'code':
        return typeof value.code === 'string' && typeof value.language === 'string' && value.language.length > 0;
      default:
        return false;
    }
  }

  private static isValidCollection(value: unknown): value is Collection {
    return this.isRecord(value) &&
      typeof value.id === 'string' && value.id.length > 0 &&
      typeof value.name === 'string' && value.name.trim().length > 0 && value.name.length <= 60 &&
      typeof value.icon === 'string' && typeof value.color === 'string' &&
      (value.description === undefined || typeof value.description === 'string') &&
      this.isFiniteNumber(value.createdAt) && this.isFiniteNumber(value.updatedAt);
  }

  private static isValidTag(value: unknown): value is Tag {
    return this.isRecord(value) &&
      typeof value.name === 'string' && value.name.trim().length > 0 && value.name.length <= 32 &&
      (value.color === undefined || typeof value.color === 'string') &&
      this.isFiniteNumber(value.createdAt);
  }
}
