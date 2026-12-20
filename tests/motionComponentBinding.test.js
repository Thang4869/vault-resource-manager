import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');

test('keeps Motion components separate from persisted motion settings', () => {
  assert.match(appSource, /import\\s+\\{\\s*motion\\s*\\}\\s+from\\s+['"]motion\\/react['"]/);
  assert.match(appSource, /const\\s+\\[motionSettings,\\s*setMotionSettings\\]\\s*=/);
  assert.doesNotMatch(appSource, /const\\s+\\[motion,/);
  assert.match(appSource, /<motion\\.div\\b/);
  assert.match(appSource, /<motion\\.button\\b/);
});

test('persists motion preferences under the existing storage key', () => {
  assert.match(appSource, /safeSave\\(\\{[^}]*motion:\\s*motionSettings/s);
  assert.match(appSource, /motion=\\{motionSettings\\}/);
  assert.match(appSource, /onMotionChange=\\{setMotionSettings\\}/);
});
