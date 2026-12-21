import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DEFAULT_MOTION_SETTINGS, normalizeMotionSettings } from '../src/utils/motionSettings.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const appSource = read('../src/App.jsx');
const settingsSource = read('../src/components/SettingsPanel.jsx');
const cardSource = read('../src/motion/MotionResourceCard.jsx');
const cssSource = read('../src/styles/index.css');
const motionEffectsCss = cssSource.slice(cssSource.indexOf('/* PowerPoint-inspired transitions'));

test('keeps Zoom Morph and Liquid Distortion as independent preferences', () => {
  for (const effect of ['zoomMorph', 'liquidDistortion']) {
    assert.equal(DEFAULT_MOTION_SETTINGS[effect], true);
    assert.ok(settingsSource.includes(`key: '${effect}'`));
    assert.ok(appSource.includes(`motionSettings.${effect}`));
  }
  assert.equal(normalizeMotionSettings({ zoomMorph: false }).zoomMorph, false);
});

test('removes the unused 3D card flip feature completely', () => {
  for (const source of [appSource, settingsSource, cardSource, cssSource]) {
    assert.doesNotMatch(source, /cardFlip|flippedIds|vault-card-flip/);
  }
  assert.equal(Object.hasOwn(DEFAULT_MOTION_SETTINGS, 'cardFlip'), false);
});

test('uses a lightweight ripple without clip-path or filter animation', () => {
  assert.ok(cssSource.includes('@keyframes vault-liquid-ripple'));
  assert.ok(cssSource.includes('radial-gradient(ellipse at center'));
  assert.doesNotMatch(motionEffectsCss, /clip-path|filter:\s*blur/);
});

test('uses per-card cascade delays without blur filters', () => {
  assert.ok(cardSource.includes('Math.floor(cascadeIndex / 3) * 0.1'));
  assert.ok(cardSource.includes('opacity: 0, y: 12, scale: 0.985'));
  assert.doesNotMatch(motionEffectsCss, /vault-cascade-enter|filter:\s*blur/);
});

test('makes depth response visible with bounded pointer tilt and layered highlight', () => {
  assert.ok(appSource.includes('(horizontal - 0.5) * 14'));
  assert.ok(cssSource.includes('perspective(1050px)'));
  assert.ok(cssSource.includes('.vault-depth-layer::after'));
  assert.ok(cssSource.includes('translateZ(9px)'));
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
