import { describe, expect, it } from 'vitest';
import { getCardSizing } from '../utils/cardSizing';

describe('getCardSizing', () => {
  it('packs short notes and links into pills at supported densities', () => {
    for (const cols of [3, 5, 7]) {
      expect(getCardSizing({ type: 'text', title: 'Hi', content: 'OK' }, cols).asCompactPill).toBe(true);
      expect(getCardSizing({ type: 'link', title: 'Docs', url: 'https://a.dev' }, cols).asCompactPill).toBe(true);
    }
    expect(getCardSizing({ type: 'text', title: 'Long note', content: 'x'.repeat(60) }, 7).asCompactPill).toBe(false);
  });

  it('expands long code and notes across two columns only in 3–5 column layouts', () => {
    const code = { type: 'code' as const, title: 'Example', code: Array.from({ length: 5 }, () => 'const value = 1;').join('\n') };
    expect(getCardSizing(code, 3).colSpan).toBe(2);
    expect(getCardSizing(code, 5).colSpan).toBe(2);
    expect(getCardSizing(code, 7).colSpan).toBe(1);
    expect(getCardSizing({ type: 'text', title: 'Notes', content: 'x'.repeat(220) }, 4).colSpan).toBe(2);
  });

  it('keeps images out of compact pill sizing and compacts short color resources', () => {
    expect(getCardSizing({ type: 'image', title: 'Photo' }, 3).asCompactPill).toBe(false);
    expect(getCardSizing({ type: 'color', title: 'Warm brown', hex: '#8C775D' }, 5).asCompactPill).toBe(true);
    expect(getCardSizing({ type: 'color', title: 'Warm brown', hex: '#8C775D' }, 7).asCompactPill).toBe(false);
  });
});
