import test from 'node:test';
import assert from 'node:assert/strict';
import { getMagneticSnap } from '../src/utils/magneticSnap.js';

test('snaps to nearby shared edges before falling back to the grid', () => {
  const result = getMagneticSnap({ x: 104, y: 206, width: 180, height: 100, gridSize: 16, targets: [{ left: 100, top: 200, width: 180, height: 100 }] });
  assert.equal(result.x, 100);
  assert.equal(result.y, 200);
  assert.equal(result.snappedX, true);
  assert.equal(result.snappedY, true);
});

test('keeps free coordinates when no magnetic target is close', () => {
  const result = getMagneticSnap({ x: 103, y: 207, width: 180, height: 100, gridSize: 0, targets: [{ left: 400, top: 500, width: 180, height: 100 }] });
  assert.equal(result.x, 103);
  assert.equal(result.y, 207);
  assert.equal(result.snappedX, false);
  assert.equal(result.snappedY, false);
});

test('supports grid snapping independently from card magnets', () => {
  const result = getMagneticSnap({ x: 103, y: 207, width: 180, height: 100, gridSize: 16 });
  assert.equal(result.x, 96);
  assert.equal(result.y, 208);
});
