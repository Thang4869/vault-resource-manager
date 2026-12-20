export function toggleSelectedIds(currentIds, targetId) {
  return currentIds.includes(targetId)
    ? currentIds.filter((id) => id !== targetId)
    : [...currentIds, targetId];
}

export function restoreDeletedResources(currentItems, deletedEntries) {
  const restored = [...currentItems];
  const orderedEntries = [...deletedEntries].sort((a, b) => a.index - b.index);

  for (const entry of orderedEntries) {
    if (restored.some((item) => item.id === entry.item.id)) continue;
    const index = Math.max(0, Math.min(entry.index, restored.length));
    restored.splice(index, 0, entry.item);
  }

  return restored;
}
