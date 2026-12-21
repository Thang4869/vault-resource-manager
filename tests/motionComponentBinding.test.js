import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');

test('keeps Motion components separate from persisted motion settings', () => {
  assert.match(appSource, /import\s*\{[^}]*\bmotion\b[^}]*\}\s*from\s*['"]motion\/react['"]/);
  assert.ok(appSource.includes('const [motionSettings, setMotionSettings] ='));
  assert.ok(!appSource.includes('const [motion, setMotion] ='));
  assert.ok(appSource.includes('<motion.div'));
  assert.ok(appSource.includes('</motion.div>'));
  assert.ok(appSource.includes('<motion.button'));
  assert.ok(appSource.includes('</motion.button>'));
  assert.ok(!appSource.includes('</motionSettings.'));
});

test('persists motion preferences under the existing storage key', () => {
  const persistenceSource = readFileSync(new URL('../src/app/hooks/useResourceCollection.js', import.meta.url), 'utf8');
  assert.ok(persistenceSource.includes('...preferences, items'));
  assert.ok(appSource.includes('motion={motionSettings}'));
  assert.ok(appSource.includes('onMotionChange={setMotionSettings}'));
});
