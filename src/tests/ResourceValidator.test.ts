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

  it('sanitizes and deduplicates tags', () => {
    const tags = ResourceValidator.sanitizeTags(['#UI', 'ui', ' React ', '', 'Design']);
    expect(tags).toEqual(['ui', 'react', 'design']);
  });
});
