import { describe, expect, it } from 'vitest';
import { GridDensityUtils } from '../utils/GridDensityUtils';

describe('GridDensityUtils', () => {
  it('maps all requested presets to the intended content density', () => {
    expect(GridDensityUtils.density({ columns: 3, rows: 3 })).toBe('spacious');
    expect(GridDensityUtils.density({ columns: 5, rows: 5 })).toBe('balanced');
    expect(GridDensityUtils.density({ columns: 7, rows: 7 })).toBe('micro');
    expect(GridDensityUtils.density({ columns: 8, rows: 8 })).toBe('micro');
    expect(GridDensityUtils.density({ columns: 9, rows: 9 })).toBe('ultra');
    expect(GridDensityUtils.density({ columns: 10, rows: 10 })).toBe('ultra');
  });

  it('clamps free grid values to supported bounds', () => {
    expect(GridDensityUtils.normalize({ columns: 12, rows: 1 })).toEqual({ columns: 10, rows: 2 });
  });
});
