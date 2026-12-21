import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const settingsSource = readFileSync(new URL('../src/components/SettingsPanel.jsx', import.meta.url), 'utf8');
const motionSource = readFileSync(new URL('../src/utils/motionSettings.js', import.meta.url), 'utf8');

test('wraps Board and Compact resources in AnimatePresence for enter and exit morphs', () => {
  assert.ok(appSource.includes("import { AnimatePresence, motion } from 'motion/react';"));
  assert.ok(appSource.includes('<AnimatePresence initial={false}>'));
  assert.ok(appSource.includes('exit={motionSettings.enabled && motionSettings.morphTransition'));
  assert.ok(appSource.includes("layout={motionSettings.enabled && motionSettings.morphTransition && !isDragging ? 'position' : false}"));
  assert.ok(appSource.includes("layout={motionSettings.enabled && motionSettings.morphTransition ? true : false}"));
});

test('exposes Layout and Filter Morph as a persisted motion preference', () => {
  assert.ok(settingsSource.includes("key: 'morphTransition', label: 'Layout & Filter Morph'"));
  assert.ok(motionSource.includes('morphTransition: true'));
});
