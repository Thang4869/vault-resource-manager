import { describe, expect, it } from 'vitest';
import { ClipboardSmartParser } from '../services/ClipboardSmartParser';

describe('ClipboardSmartParser', () => {
  it('classifies URLs and retains the complete address', () => {
    expect(ClipboardSmartParser.parse('https://example.com/path?a=1')).toMatchObject({
      type: 'link',
      title: 'example.com',
      url: 'https://example.com/path?a=1'
    });
  });

  it('recognizes valid hex and RGB colors, but not invalid colors', () => {
    expect(ClipboardSmartParser.parse('#aabbcc')).toMatchObject({ type: 'color', colorInput: '#aabbcc' });
    expect(ClipboardSmartParser.parse('rgb(1, 2, 3)')).toMatchObject({ type: 'color' });
    expect(ClipboardSmartParser.parse('rgb(999, 2, 3)')?.type).toBe('text');
  });

  it('detects code language and keeps ordinary text as text', () => {
    expect(ClipboardSmartParser.parse('def hello():\n  return 1')).toMatchObject({ type: 'code', language: 'python' });
    expect(ClipboardSmartParser.parse('Remember to call Sam')).toMatchObject({
      type: 'text',
      title: 'Remember to call Sam'
    });
    expect(ClipboardSmartParser.parse('https://')).toMatchObject({ type: 'text', content: 'https://' });
    expect(ClipboardSmartParser.parse('  ')).toBeNull();
  });

  it.each([
    ['fn main() { println!("hello"); }', 'rust'],
    ['interface Note { title: string }', 'typescript'],
    ['SELECT id FROM resources;', 'sql'],
    ['.card { color: #3a3025; }', 'css']
  ])('detects %s as %s', (source, language) => {
    expect(ClipboardSmartParser.parse(source)).toMatchObject({ type: 'code', language });
  });

  it('uses the exact decoded byte count for pasted images', async () => {
    const image = new Blob([new Uint8Array([0x89, 0x50, 0x4e])], { type: 'image/png' });
    await expect(ClipboardSmartParser.parseImageBlob(image)).resolves.toMatchObject({
      type: 'image',
      mimeType: 'image/png',
      sizeBytes: 3,
      dataUrl: 'data:image/png;base64,iVBO'
    });
  });

  it('rejects unsupported clipboard image formats', async () => {
    const image = new Blob([new Uint8Array([1])], { type: 'application/octet-stream' });
    await expect(ClipboardSmartParser.parseImageBlob(image)).rejects.toThrow('Định dạng ảnh không được hỗ trợ.');
  });
});
