import { describe, expect, it } from 'vitest';
import { ResourceValidator } from '../validators/ResourceValidator';

describe('ResourceValidator', () => {
  it('rejects empty title and invalid link protocol', () => {
    const result = ResourceValidator.validateCreate({
      type: 'link',
      title: '   ',
      url: 'javascript:alert(1)'
    });
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBeDefined();
    expect(result.errors.url).toBeDefined();
  });

  it('accepts valid link, color, and code resources', () => {
    expect(
      ResourceValidator.validateCreate({
        type: 'link',
        title: 'Vite Docs',
        url: 'https://vitejs.dev'
      }).valid
    ).toBe(true);

    expect(
      ResourceValidator.validateCreate({
        type: 'color',
        title: 'Emerald',
        colorInput: '#10B981'
      }).valid
    ).toBe(true);

    expect(
      ResourceValidator.validateCreate({
        type: 'code',
        title: 'Hello',
        code: 'console.log("hi")',
        language: 'typescript'
      }).valid
    ).toBe(true);
  });

  it('accepts an image only when MIME, Base64, and actual byte size match', () => {
    const validImage = {
      type: 'image' as const,
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    };
    expect(ResourceValidator.validateCreate(validImage).valid).toBe(true);
    expect(ResourceValidator.validateCreate({ ...validImage, sizeBytes: 4 }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, mimeType: 'image/jpeg' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, dataUrl: 'data:image/png;base64,%%%=' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, dataUrl: 'data:image/png;base64,' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, mimeType: 'image/svg+xml' }).valid).toBe(false);
  });

  it('rejects image payloads larger than the actual 5 MB limit', () => {
    const oversizedEncoded = 'A'.repeat(Math.ceil((ResourceValidator.MAX_IMAGE_BYTES + 1) / 3) * 4);
    const result = ResourceValidator.validateCreate({
      type: 'image',
      title: 'Oversized',
      dataUrl: `data:image/png;base64,${oversizedEncoded}`,
      mimeType: 'image/png',
      sizeBytes: 0
    });
    expect(result.valid).toBe(false);
    expect(result.errors.dataUrl).toBeDefined();
  });

  it('validates partial image updates against the existing image metadata', () => {
    const existingImage = {
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    };
    expect(ResourceValidator.validateUpdate('image', { title: 'Renamed' }, existingImage).valid).toBe(true);
    expect(ResourceValidator.validateUpdate('image', { sizeBytes: 4 }, existingImage).valid).toBe(false);
    expect(ResourceValidator.validateUpdate('image', { dataUrl: 'data:image/jpeg;base64,aGVsbG8=' }, existingImage).valid).toBe(false);
    expect(ResourceValidator.validateUpdate('image', { mimeType: 'image/jpeg' }, existingImage).valid).toBe(false);
  });

  it('sanitizes and deduplicates tags', () => {
    const tags = ResourceValidator.sanitizeTags(['#UI', 'ui', ' React ', '', 'Design']);
    expect(tags).toEqual(['ui', 'react', 'design']);
  });
});
