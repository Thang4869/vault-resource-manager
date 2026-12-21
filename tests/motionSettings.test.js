import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_MOTION_SETTINGS, normalizeMotionSettings } from '../src/utils/motionSettings.js';

test('uses enabled defaults when no saved motion preferences exist', () => {
  assert.deepEqual(normalizeMotionSettings(null), { ...DEFAULT_MOTION_SETTINGS });
});

test('preserves valid individual preferences and repairs invalid values', () => {
  assert.deepEqual(normalizeMotionSettings({
    enabled: false,
    paperLift: false,
    ambientMotion: 'yes',
    staggerReveal: true,
    sharedElementMorph: false,
    zoomMorph: false,
    liquidDistortion: true,
  }), {
    enabled: false,
    paperLift: false,
    ambientMotion: true,
    staggerReveal: true,
    morphTransition: true,
    sharedElementMorph: false,
    toastMotion: true,
    zoomMorph: false,
    liquidDistortion: true,
    depthParallax: true,
    magneticSnap: true,
    cascadeTransition: true,
  });
});

test('does not mutate the frozen defaults', () => {
  const normalized = normalizeMotionSettings({});
  normalized.enabled = false;
  assert.equal(DEFAULT_MOTION_SETTINGS.enabled, true);
});
