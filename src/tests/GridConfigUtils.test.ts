import { describe, expect, it } from 'vitest';
import { GridConfigUtils } from '../utils/GridConfigUtils';

describe('GridConfigUtils', () => {
  it('clamps both dimensions to the supported range', () => {
    expect(GridConfigUtils.normalize({ columns: 12, rows: 1 })).toEqual({ columns: 10, rows: 2 });
  });

  it.each([
    [{ columns: 3, rows: 4 }, 'spacious'],
    [{ columns: 5, rows: 6 }, 'balanced'],
    [{ columns: 7, rows: 8 }, 'micro'],
    [{ columns: 9, rows: 9 }, 'ultra']
  ] as const)('classifies %o as %s', (size, density) => {
    expect(GridConfigUtils.density(size)).toBe(density);
  });

  it('provides viewport-based tile sizing and grid CSS variables', () => {
    const variables = GridConfigUtils.cssVariables({ columns: 5, rows: 5 });

    expect(variables['--grid-cols']).toBe(5);
    expect(variables['--grid-rows']).toBe(5);
    expect(variables['--tile-h']).toContain('max(68px, calc(');
    expect(variables['--grid-template-cols']).toBe('repeat(5, minmax(0, 1fr))');
  });
});
