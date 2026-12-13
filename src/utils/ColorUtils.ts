export interface ParsedColor {
  hex: string;
  rgb: string;
  hsl: string;
  r: number;
  g: number;
  b: number;
}

export class ColorUtils {
  private static readonly HEX_REGEX = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  private static readonly RGB_REGEX =
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i;

  public static parse(input: string): ParsedColor | null {
    const trimmed = input.trim();
    if (!trimmed) return null;

    const hexMatch = trimmed.match(this.HEX_REGEX);
    if (hexMatch) {
      let raw = hexMatch[1];
      if (raw.length === 3) {
        raw = raw
          .split('')
          .map((ch) => ch + ch)
          .join('');
      }
      const r = parseInt(raw.slice(0, 2), 16);
      const g = parseInt(raw.slice(2, 4), 16);
      const b = parseInt(raw.slice(4, 6), 16);
      return this.fromRgbValues(r, g, b);
    }

    const rgbMatch = trimmed.match(this.RGB_REGEX);
    if (rgbMatch) {
      const r = Number(rgbMatch[1]);
      const g = Number(rgbMatch[2]);
      const b = Number(rgbMatch[3]);
      if (r > 255 || g > 255 || b > 255) return null;
      return this.fromRgbValues(r, g, b);
    }

    return null;
  }

  public static fromRgbValues(r: number, g: number, b: number): ParsedColor {
    const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
    const cr = clamp(r);
    const cg = clamp(g);
    const cb = clamp(b);

    const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
    const hex = `#${toHex(cr)}${toHex(cg)}${toHex(cb)}`;
    const rgb = `rgb(${cr}, ${cg}, ${cb})`;
    const hsl = this.rgbToHslString(cr, cg, cb);

    return { hex, rgb, hsl, r: cr, g: cg, b: cb };
  }

  public static rgbToHslString(r: number, g: number, b: number): string {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;

    if (max === min) {
      return `hsl(0, 0%, ${Math.round(l * 100)}%)`;
    }

    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;

    if (max === rn) {
      h = (gn - bn) / d + (gn < bn ? 6 : 0);
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h /= 6;

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  public static getContrastTextColor(hex: string): '#0F172A' | '#F8FAFC' {
    const parsed = this.parse(hex);
    if (!parsed) return '#F8FAFC';
    const luminance = (0.299 * parsed.r + 0.587 * parsed.g + 0.114 * parsed.b) / 255;
    return luminance > 0.62 ? '#0F172A' : '#F8FAFC';
  }
}
