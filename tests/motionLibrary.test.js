import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DEFAULT_MOTION_SETTINGS, normalizeMotionSettings } from '../src/utils/motionSettings.js';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const settingsSource = readFileSync(new URL('../src/components/SettingsPanel.jsx', import.meta.url), 'utf8');
const cardSource = readFileSync(new URL('../src/motion/MotionResourceCard.jsx', import.meta.url), 'utf8');
const cssSource = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
const effects = ['zoomMorph','liquidDistortion','cardFlip','depthParallax','magneticSnap','cascadeTransition'];

test('persists all six new motion preferences with enabled defaults', () => {
  for (const effect of effects) {
    assert.equal(DEFAULT_MOTION_SETTINGS[effect], true);
    assert.ok(settingsSource.includes(`key: '${effect}'`));
  }
  const normalized = normalizeMotionSettings({ zoomMorph: false, cardFlip: false });
  assert.equal(normalized.zoomMorph, false);
  assert.equal(normalized.cardFlip, false);
  assert.equal(normalized.liquidDistortion, true);
});

test('connects all six effects to the application motion lifecycle', () => {
  for (const effect of effects) assert.ok(appSource.includes(`motionSettings.${effect}`), `Missing ${effect}`);
});

test('provides reversible 3D card faces with complete detail content', () => {
  assert.ok(cardSource.includes('animate={{ rotateY: isFlipped ? 180 : 0 }}'));
  assert.ok(cardSource.includes('item.value ||'));
  assert.ok(cardSource.includes('aria-pressed={isFlipped}'));
});

test('defines transient motion and reduced-motion safeguards', () => {
  for (const name of ['vault-zoom-enter-a','vault-liquid-wave-a','vault-cascade-enter-a']) assert.ok(cssSource.includes(`@keyframes ${name}`));
  assert.ok(cssSource.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(cssSource.includes('.vault-motion-magnetic .vault-resource-card'));
});
