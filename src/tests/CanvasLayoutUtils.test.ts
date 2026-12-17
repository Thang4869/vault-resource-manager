import { describe, expect, it } from 'vitest';
import { CanvasLayoutUtils } from '../utils/CanvasLayoutUtils';

describe('CanvasLayoutUtils', () => {
  it('snaps positions to the layout grid and clamps horizontal bounds', () => {
    expect(CanvasLayoutUtils.findAvailablePosition({ x: 987, y: 31 }, [], 680)).toEqual({ x: 680, y: 32 });
  });

  it('moves overlapping notes to the next available canvas row', () => {
    const occupied = [{ x: 16, y: 16 }, { x: 16, y: 496 }];
    expect(CanvasLayoutUtils.findAvailablePosition({ x: 16, y: 16 }, occupied, 680)).toEqual({ x: 16, y: 976 });
  });

  it('creates stable three-column default positions', () => {
    expect(CanvasLayoutUtils.getDefaultPosition(0)).toEqual({ x: 16, y: 16 });
    expect(CanvasLayoutUtils.getDefaultPosition(2)).toEqual({ x: 646, y: 16 });
    expect(CanvasLayoutUtils.getDefaultPosition(3)).toEqual({ x: 16, y: 496 });
  });
});
