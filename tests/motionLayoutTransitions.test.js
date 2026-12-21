import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const settingsSource = readFileSync(new URL('../src/components/SettingsPanel.jsx', import.meta.url), 'utf8');
const motionSource = readFileSync(new URL('../src/utils/motionSettings.js', import.meta.url), 'utf8');
const cssSource = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
const providerSource = readFileSync(new URL('../src/motion/MotionProvider.jsx', import.meta.url), 'utf8');

test('wraps Board and Compact resources in AnimatePresence for enter and exit morphs', () => {
  assert.ok(appSource.includes("import { AnimatePresence, motion } from 'motion/react';"));
  assert.ok(appSource.includes('<AnimatePresence initial={false}>'));
  assert.ok(appSource.includes('exit={motionSettings.enabled && motionSettings.morphTransition'));
  assert.ok(appSource.includes('duration: 0.42'));
  assert.ok(appSource.includes('scale: 0.88'));
  assert.ok(appSource.includes('layoutId="vault-filter-active-pill"'));
  assert.ok(appSource.includes('stiffness: 145, damping: 18, mass: 0.95'));
  assert.ok(appSource.includes("layout={motionSettings.enabled && motionSettings.morphTransition && !isDragging ? 'position' : false}"));
  assert.ok(appSource.includes("layout={motionSettings.enabled && motionSettings.morphTransition ? true : false}"));
  assert.ok(!appSource.includes('filterPillStyle'));
  assert.ok(cssSource.includes('.vault-filter-morph-pill'));
});

test('respects operating-system reduced motion and the global motion switch', () => {
  assert.ok(providerSource.includes("reducedMotion={enabled ? 'user' : 'always'}"));
  assert.ok(cssSource.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(cssSource.includes('.vault-motion-off'));
});

test('exposes Layout and Filter Morph as a persisted motion preference', () => {
  assert.ok(settingsSource.includes("key: 'morphTransition', label: 'Layout & Filter Morph'"));
  assert.ok(motionSource.includes('morphTransition: true'));
  assert.doesNotMatch(settingsSource, /Zoom Morph|Liquid Distortion/);
  assert.doesNotMatch(motionSource, /zoomMorph|liquidDistortion/);
});
