import { ImportExportError } from '../domain/errors';
import { VaultBackupPayload } from '../domain/types';
import { ChecksumUtils } from '../utils/ChecksumUtils';

export class BackupValidator {
  public static readonly CURRENT_SCHEMA_VERSION = 1;

  public static validateAndParse(rawJson: string): VaultBackupPayload {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      throw new ImportExportError('Tệp sao lưu không phải định dạng JSON hợp lệ.');
    }

    if (!parsed || typeof parsed !== 'object') {
      throw new ImportExportError('Cấu trúc dữ liệu sao lưu không hợp lệ.');
    }

    const payload = parsed as Partial<VaultBackupPayload>;
    if (payload.app !== 'VAULT') {
      throw new ImportExportError('Tệp JSON này không thuộc ứng dụng VAULT.');
    }

    if (
      typeof payload.schemaVersion !== 'number' ||
      payload.schemaVersion > this.CURRENT_SCHEMA_VERSION ||
      payload.schemaVersion < 1
    ) {
      throw new ImportExportError(
        `Phiên bản schema (${String(payload.schemaVersion)}) không được hỗ trợ.`
      );
    }

    if (!payload.data || !Array.isArray(payload.data.resources) || !Array.isArray(payload.data.collections)) {
      throw new ImportExportError('Thiếu dữ liệu resources hoặc collections trong tệp sao lưu.');
    }

    if (payload.checksum && !ChecksumUtils.verify(payload.data, payload.checksum)) {
      throw new ImportExportError(
        'Kiểm tra tính toàn vẹn (checksum) thất bại: tệp sao lưu có thể đã bị chỉnh sửa hoặc hỏng.'
      );
    }

    return {
      app: 'VAULT',
      schemaVersion: payload.schemaVersion,
      exportedAt: typeof payload.exportedAt === 'number' ? payload.exportedAt : Date.now(),
      checksum: payload.checksum ?? ChecksumUtils.compute(payload.data),
      data: {
        resources: payload.data.resources,
        collections: payload.data.collections,
        tags: Array.isArray(payload.data.tags) ? payload.data.tags : []
      }
    };
  }
}
