import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const dialogSource = readFileSync(new URL('../src/components/ConfirmDialog.jsx', import.meta.url), 'utf8');

test('new resources become fully visible and follow the active resource type', () => {
  assert.ok(appSource.includes('setFilterType(form.type)'));
  assert.equal((appSource.match(/animate=\{\{ opacity: pendingDeleteIds\.includes\(item\.id\) \? 0 : 1/g) ?? []).length, 3);
});

test('editor deletion returns the shared card before starting its undo fade', () => {
  const deleteHandler = appSource.slice(
    appSource.indexOf('const handleDelete ='),
    appSource.indexOf('const handleUndo =')
  );

  assert.ok(deleteHandler.indexOf('setModalOpen(false)') < deleteHandler.indexOf('setPendingDeleteIds'));
  assert.ok(deleteHandler.includes('duration: 6000'));
  assert.ok(appSource.includes('const handleToastDismiss = useCallback'));
  assert.ok(appSource.includes('setItems((current) => current.filter((item) => !deletedIdSet.has(item.id)))'));
});

test('bulk delete uses an in-app accessible confirmation dialog', () => {
  const bulkDeleteHandler = appSource.slice(
    appSource.indexOf('const handleDeleteSelected ='),
    appSource.indexOf('// Export JSON')
  );

  assert.ok(!bulkDeleteHandler.includes('window.confirm'));
  assert.ok(bulkDeleteHandler.includes('setBulkDeleteDialogOpen(true)'));
  assert.ok(appSource.includes('<ConfirmDialog'));
  assert.ok(dialogSource.includes('role="alertdialog"'));
  assert.ok(dialogSource.includes('aria-modal="true"'));
  assert.ok(dialogSource.includes("event.key === 'Escape'"));
  assert.ok(dialogSource.includes("event.key !== 'Tab'"));
});

test('filter selection uses a slower elastic shared-layout spring', () => {
  assert.ok(appSource.includes('stiffness: 145, damping: 18, mass: 0.95'));
});
