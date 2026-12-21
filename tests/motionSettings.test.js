import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_MOTION_SETTINGS, normalizeMotionSettings } from '../src/utils/motionSettings.js';

test('uses enabled defaults when no saved motion preferences exist', () => {
  assert.deepEqual(normalizeMotionSettings(null), { ...DEFAULT_MOTION_SETTINGS });
});

test('preserves valid preferences and repairs invalid values', () => {
  assert.deepEqual(normalizeMotionSettings({
    enabled: false,
    paperLift: false,
    ambientMotion: 'yes',
    staggerReveal: true,
    sharedElementMorph: false,
    depthParallax: false,
  }), {
    enabled: false,
    paperLift: false,
    ambientMotion: true,
    staggerReveal: true,
    morphTransition: true,
    sharedElementMorph: false,
    toastMotion: true,
    depthParallax: false,
    magneticSnap: true,
    cascadeTransition: true,
  });
});

test('ignores preferences for removed effects when loading legacy settings', () => {
  const normalized = normalizeMotionSettings({ zoomMorph: true, liquidDistortion: false });
  assert.equal(Object.hasOwn(normalized, 'zoomMorph'), false);
  assert.equal(Object.hasOwn(normalized, 'liquidDistortion'), false);
  assert.deepEqual(normalized, { ...DEFAULT_MOTION_SETTINGS });
});

test('does not mutate the frozen defaults', () => {
  const normalized = normalizeMotionSettings({});
  normalized.enabled = false;
  assert.equal(DEFAULT_MOTION_SETTINGS.enabled, true);
});
