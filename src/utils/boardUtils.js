import { STORAGE_KEY } from '../constants/board.js';

export const isHexColor = (s) => /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(s.trim());
export const isRgbColor = (s) => /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(\s*,\s*[\d.]+)?\s*\)$/i.test(s.trim());
export const isUrl = (s) => /^(https?:\/\/|www\.)\S+$/i.test(s.trim());

export function normalizeUrl(url) {
  const t = url.trim();
  return /^https?:\/\//i.test(t) ? t : `https://${t}`;
}

export function getDomain(url) {
  try {
    return new URL(normalizeUrl(url)).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function detectTypeFromText(raw) {
  const text = (raw || '').trim();
  if (isHexColor(text) || isRgbColor(text)) return 'color';
  if (isUrl(text)) return 'link';
  return 'text';
}

export function safeLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.items) && parsed.items.length >= 0) return parsed;
  } catch {
    return null;
  }
  return null;
}

export function safeSave(payload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota/sandbox errors
  }
}

export function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  fallbackCopy(text);
  return Promise.resolve();
}

export function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // ignore
  }
  ta.remove();
}

export function computeAutoPositions(items, containerWidth = 760) {
  const pad = 20;
  const gap = 12;
  const maxW = Math.max(320, containerWidth - pad * 2);
  let cx = pad;
  let cy = pad;
  let rowH = 0;

  return items.map((item) => {
    const isShort =
      (item.type === 'text' && !item.value && item.title.length <= 20) ||
      (item.type === 'color' && !item.note && item.title.length <= 16);
    const w = isShort ? 148 : item.type === 'text' && item.value.length > 70 ? 268 : 210;
    const h = isShort ? 50 : item.type === 'color' ? 102 : item.type === 'text' && item.value.length > 70 ? 116 : 86;

    if (cx + w > maxW + pad && cx > pad) {
      cx = pad;
      cy += rowH + gap;
      rowH = 0;
    }
    const next = { ...item, x: cx, y: cy };
    cx += w + gap;
    rowH = Math.max(rowH, h);
    return next;
  });
}

export function hexToVarName(str, fallbackIdx) {
  const slug = (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || `color-${fallbackIdx + 1}`;
}
