import { describe, expect, it } from 'vitest';
import { ClipboardSmartParser } from '../utils/ClipboardSmartParser';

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
});
