import test from 'node:test';
import assert from 'node:assert/strict';
import { restoreDeletedResources, toggleSelectedIds } from '../src/utils/selection.js';

test('toggles an item in and out of the selected id set', () => {
  assert.deepEqual(toggleSelectedIds(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleSelectedIds(['a', 'b'], 'a'), ['b']);
});

test('restores multiple deleted resources in their original order', () => {
  const original = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
  const remaining = [original[0], original[2]];
  const deleted = [
    { item: original[1], index: 1 },
    { item: original[3], index: 3 },
  ];
  assert.deepEqual(restoreDeletedResources(remaining, deleted), original);
});

test('does not duplicate a resource that has already been restored', () => {
  const item = { id: 'a' };
  assert.deepEqual(restoreDeletedResources([item], [{ item, index: 0 }]), [item]);
});
