import { describe, expect, it } from 'vitest';
import { ColorUtils } from '../utils/ColorUtils';

describe('ColorUtils', () => {
  it('parses 6-digit and 3-digit HEX values', () => {
    const c1 = ColorUtils.parse('#6366f1');
    expect(c1?.hex).toBe('#6366F1');
    expect(c1?.rgb).toBe('rgb(99, 102, 241)');

    const c2 = ColorUtils.parse('#0af');
    expect(c2?.hex).toBe('#00AAFF');
    expect(c2?.rgb).toBe('rgb(0, 170, 255)');
  });

  it('parses valid RGB values and rejects out-of-range values', () => {
    const valid = ColorUtils.parse('rgb(16, 185, 129)');
    expect(valid?.hex).toBe('#10B981');

    expect(ColorUtils.parse('rgb(300, 0, 0)')).toBeNull();
    expect(ColorUtils.parse('not-a-color')).toBeNull();
  });

  it('chooses accessible contrast text color', () => {
    expect(ColorUtils.getContrastTextColor('#FFFFFF')).toBe('#0F172A');
    expect(ColorUtils.getContrastTextColor('#090D16')).toBe('#F8FAFC');
  });
});
