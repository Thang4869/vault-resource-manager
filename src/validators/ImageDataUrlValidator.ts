export class ImageDataUrlValidator {
  public static readonly MAX_IMAGE_BYTES = 5 * 1024 * 1024;

  private static readonly ALLOWED_MIME_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/bmp',
    'image/avif'
  ]);

  public static validate(
    dataUrl: unknown,
    mimeType: unknown,
    sizeBytes: unknown
  ): string | null {
    if (typeof mimeType !== 'string' || !this.ALLOWED_MIME_TYPES.has(mimeType)) {
      return 'Định dạng ảnh không được hỗ trợ.';
    }

    if (typeof dataUrl !== 'string') {
      return 'Dữ liệu ảnh không hợp lệ.';
    }

    const prefix = `data:${mimeType};base64,`;
    if (!dataUrl.startsWith(prefix)) {
      return 'MIME type không khớp với dữ liệu ảnh.';
    }

    const encoded = dataUrl.slice(prefix.length);
    if (encoded.length === 0 || encoded.length % 4 !== 0) {
      return 'Dữ liệu Base64 của ảnh không hợp lệ.';
    }

    const paddingBytes = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0;
    const body = paddingBytes > 0 ? encoded.slice(0, -paddingBytes) : encoded;
    const expectedRemainder = paddingBytes === 2 ? 2 : paddingBytes === 1 ? 3 : 0;
    if (
      body.length === 0 ||
      body.length % 4 !== expectedRemainder ||
      !/^[A-Za-z0-9+/]+$/.test(body)
    ) {
      return 'Dữ liệu Base64 của ảnh không hợp lệ.';
    }

    const decodedBytes = (encoded.length / 4) * 3 - paddingBytes;
    if (decodedBytes <= 0 || decodedBytes > this.MAX_IMAGE_BYTES) {
      return 'Kích thước ảnh phải lớn hơn 0 và không vượt quá 5 MB.';
    }

    if (
      typeof sizeBytes !== 'number' ||
      !Number.isSafeInteger(sizeBytes) ||
      sizeBytes !== decodedBytes
    ) {
      return 'Kích thước ảnh khai báo không khớp với dữ liệu thực tế.';
    }

    return null;
  }
}
