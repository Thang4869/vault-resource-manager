import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DEFAULT_MOTION_SETTINGS, normalizeMotionSettings } from '../src/utils/motionSettings.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const appSource = read('../src/App.jsx');
const settingsSource = read('../src/components/SettingsPanel.jsx');
const cardSource = read('../src/motion/MotionResourceCard.jsx');
const cssSource = read('../src/styles/index.css');
const motionEffectsStart = cssSource.indexOf('/* Motion card layers');
const themeStylesStart = cssSource.indexOf('/* Theme-specific materials');
const motionEffectsCss = cssSource.slice(motionEffectsStart, themeStylesStart > motionEffectsStart ? themeStylesStart : undefined);

test('removes Zoom Morph and the placeholder Liquid Distortion implementation', () => {
  for (const source of [appSource, settingsSource, cardSource, cssSource]) {
    assert.doesNotMatch(source, /zoomMorph|liquidDistortion|vault-liquid-layer|vault-zoom-enter|vault-liquid-ripple/);
  }
  assert.equal(Object.hasOwn(DEFAULT_MOTION_SETTINGS, 'zoomMorph'), false);
  assert.equal(Object.hasOwn(DEFAULT_MOTION_SETTINGS, 'liquidDistortion'), false);
  assert.equal(Object.hasOwn(normalizeMotionSettings({ zoomMorph: true, liquidDistortion: true }), 'zoomMorph'), false);
});

test('removes the unused 3D card flip feature completely', () => {
  for (const source of [appSource, settingsSource, cardSource, cssSource]) {
    assert.doesNotMatch(source, /cardFlip|flippedIds|vault-card-flip/);
  }
  assert.equal(Object.hasOwn(DEFAULT_MOTION_SETTINGS, 'cardFlip'), false);
});

test('uses a visible per-card cascade without blur filters', () => {
  assert.ok(cardSource.includes('cascadeIndex * 0.085'));
  assert.ok(cardSource.includes('opacity: 0, y: 22, scale: 0.94'));
  assert.ok(motionEffectsCss.includes('vault-cascade-item'));
  assert.doesNotMatch(motionEffectsCss, /filter:\s*blur/);
});

test('keeps pointer-driven depth transforms on a nested layer separate from cascade transforms', () => {
  assert.ok(appSource.includes('(horizontal - 0.5) * 14'));
  assert.ok(cardSource.includes("depthEnabled ? 'vault-depth-layer' : undefined"));
  assert.ok(cardSource.includes("'vault-motion-card-shell'"));
  assert.ok(cssSource.includes('perspective(900px)'));
  assert.ok(cssSource.includes('translateZ(14px)'));
  assert.ok(cssSource.includes('.vault-depth-layer::after'));
});

test('clips the depth highlight to the rounded resource-card shape', () => {
  assert.ok(cssSource.includes('.vault-motion-card-shell {\n  position: relative;\n  width: 100%;\n  border-radius: inherit;'));
  assert.ok(cssSource.includes('.vault-depth-layer {\n  position: relative;\n  border-radius: inherit;'));
  assert.ok(cssSource.includes('.vault-depth-layer::after {\n  position: absolute; z-index: 2; inset: 0; border-radius: inherit;'));
  assert.ok(appSource.includes('vault-resource-card vault-glass-card vault-glass-surface group absolute overflow-hidden rounded-2xl border'));
});

test('renders a visible magnetic alignment frame', () => {
  assert.ok(cssSource.includes(".vault-resource-card[data-magnetic-snap='true']::before"));
  assert.ok(cssSource.includes('vault-magnetic-lock'));
  assert.ok(appSource.includes('dataset.magneticSnap = String(snapped.snappedX || snapped.snappedY)'));
});

test('does not update the full resource list during pointer movement', () => {
  const start = appSource.indexOf('  const handlePointerMove =');
  const end = appSource.indexOf('  const handlePointerUp =', start);
  assert.ok(start >= 0 && end > start);
  const pointerMove = appSource.slice(start, end);
  assert.doesNotMatch(pointerMove, /setItems\s*\(/);
  assert.ok(pointerMove.includes('drag.nextX = nextX'));
  assert.ok(pointerMove.includes('--vault-drag-x'));
});

test('commits drag coordinates once on pointer release', () => {
  const start = appSource.indexOf('  const handlePointerUp =');
  const end = appSource.indexOf('  const handleAutoArrange =', start);
  assert.ok(start >= 0 && end > start);
  assert.match(appSource.slice(start, end), /if \(drag\.moved\)\s*\{\s*setItems/);
});
