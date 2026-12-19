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

  it('provides fixed grid dimensions and density-specific CSS variables', () => {
    const variables = GridConfigUtils.cssVariables({ columns: 5, rows: 5 });

    expect(variables['--grid-cols']).toBe(5);
    expect(variables['--grid-rows']).toBe(5);
    expect(variables['--tile-title-size']).toBe('10px');
    expect(variables['--tile-body-size']).toBe('9px');
  });

  it('uses compact typography at the densest preset', () => {
    const variables = GridConfigUtils.cssVariables({ columns: 9, rows: 9 });

    expect(variables['--grid-cols']).toBe(9);
    expect(variables['--grid-rows']).toBe(9);
    expect(variables['--tile-title-size']).toBe('8px');
    expect(variables['--tile-body-size']).toBe('8px');
  });
});
