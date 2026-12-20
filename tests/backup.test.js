import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeBackupItems, parseBackupItems } from '../src/utils/backup.js';

const sample = (overrides = {}) => ({
  id: 'resource-1',
  type: 'text',
  title: 'Note',
  value: 'Content',
  note: '',
  pinned: false,
  x: 24,
  y: 24,
  ...overrides,
});

test('parses a supported VAULT backup envelope', () => {
  const items = parseBackupItems({ app: 'VAULT-GLASS', version: 1, items: [sample()] });
  assert.deepEqual(items, [sample()]);
});

test('accepts legacy array backups', () => {
  assert.deepEqual(parseBackupItems([sample()]), [sample()]);
});

test('rejects unsupported backup app and version', () => {
  assert.throws(() => parseBackupItems({ app: 'OTHER', version: 1, items: [] }), /không thuộc định dạng/);
  assert.throws(() => parseBackupItems({ app: 'VAULT-GLASS', version: 2, items: [] }), /không được hỗ trợ/);
});

test('rejects malformed resources instead of silently dropping them', () => {
  assert.throws(() => parseBackupItems([sample(), sample({ type: 'unknown' })]), /không được hỗ trợ/);
  assert.throws(() => parseBackupItems([sample(), sample()]), /ID.*trùng/);
  assert.throws(() => parseBackupItems([sample({ x: Number.NaN })]), /Vị trí.*không hợp lệ/);
});

test('merge preserves existing resources and assigns a new id on collision', () => {
  const current = [sample()];
  const imported = [sample(), sample({ id: 'resource-2', title: 'Second' })];
  const merged = mergeBackupItems(current, imported);

  assert.equal(merged.length, 3);
  assert.equal(merged[0].id, 'resource-1');
  assert.notEqual(merged[1].id, 'resource-1');
  assert.equal(merged[2].id, 'resource-2');
});
