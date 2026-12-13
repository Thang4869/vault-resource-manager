export class VaultError extends Error {
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, code = 'VAULT_ERROR', details?: unknown) {
    super(message);
    this.name = 'VaultError';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends VaultError {
  public readonly fieldErrors: Record<string, string>;

  constructor(message: string, fieldErrors: Record<string, string> = {}) {
    super(message, 'VALIDATION_ERROR', fieldErrors);
    this.name = 'ValidationError';
    this.fieldErrors = fieldErrors;
  }
}

export class StorageError extends VaultError {
  constructor(message: string, details?: unknown) {
    super(message, 'STORAGE_ERROR', details);
    this.name = 'StorageError';
  }
}

export class QuotaExceededError extends StorageError {
  constructor(message = 'Dung lượng lưu trữ trình duyệt đã đầy. Hãy xóa bớt hình ảnh lớn hoặc xuất bản sao lưu.') {
    super(message);
    this.name = 'QuotaExceededError';
  }
}

export class NotFoundError extends VaultError {
  constructor(entity: string, id: string) {
    super(`${entity} (${id}) không tồn tại hoặc đã bị xóa.`, 'NOT_FOUND');
    this.name = 'NotFoundError';
  }
}

export class ImportExportError extends VaultError {
  constructor(message: string, details?: unknown) {
    super(message, 'IMPORT_EXPORT_ERROR', details);
    this.name = 'ImportExportError';
  }
}
