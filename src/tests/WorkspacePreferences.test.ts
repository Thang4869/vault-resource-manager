import Dexie from 'dexie';
import { afterEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';

const databases: VaultDatabase[] = [];

afterEach(async () => {
  await Promise.all(databases.splice(0).map(async (database) => {
    database.close();
    await database.delete();
  }));
});

describe('VaultDatabase workspace preferences', () => {
  it('persists density, view mode, ordering, and canvas positions', async () => {
    const db = new VaultDatabase('VaultWorkspacePreferencesTest');
    databases.push(db);
    await db.open();

    const preferences = {
      key: 'workspace' as const,
      theme: 'dark' as const,
      density: 'compact' as const,
      viewMode: 'board' as const,
      arrangeMode: true,
      resourceOrder: ['resource-a', 'resource-b'],
      canvasPositions: { 'resource-a': { x: 120, y: 240 } },
      collectionLayouts: {
        'collection-a': { density: 'compact' as const, viewMode: 'table' as const }
      }
    };
    await db.preferences.put(preferences);

    expect(await db.preferences.get('workspace')).toEqual(preferences);
  });

  it('upgrades version 1 without losing existing resources', async () => {
    const name = 'VaultWorkspaceMigrationTest';
    const legacy = new Dexie(name);
    legacy.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
    await legacy.open();
    await legacy.table('resources').put({
      id: 'legacy-resource',
      type: 'text',
      title: 'Keep this note',
      collectionId: null,
      tags: [],
      isFavorite: false,
      isPinned: false,
      createdAt: 1,
      updatedAt: 1,
      content: 'Existing local data'
    });
    legacy.close();

    const upgraded = new VaultDatabase(name);
    databases.push(upgraded);
    await upgraded.open();

    expect((await upgraded.resources.get('legacy-resource'))?.title).toBe('Keep this note');
    expect(await upgraded.preferences.count()).toBe(0);
  });

  it('upgrades version 2 preferences without losing legacy fields and persists new settings', async () => {
    const name = 'VaultWorkspacePreferencesV2MigrationTest';
    const legacy = new Dexie(name);
    legacy.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
    legacy.version(2).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt',
      preferences: '&key'
    });
    await legacy.open();
    const legacyPreferences = {
      key: 'workspace' as const,
      theme: 'dark' as const,
      density: 'compact' as const,
      viewMode: 'table' as const,
      arrangeMode: false,
      resourceOrder: ['legacy-resource'],
      canvasPositions: { 'legacy-resource': { x: 20, y: 30 } },
      collectionLayouts: {}
    };
    await legacy.table('resources').put({
      id: 'legacy-resource',
      type: 'text',
      title: 'Version 2 note',
      collectionId: null,
      tags: [],
      isFavorite: false,
      isPinned: false,
      createdAt: 1,
      updatedAt: 1,
      content: 'Keep this data'
    });
    await legacy.table('preferences').put(legacyPreferences);
    legacy.close();

    const upgraded = new VaultDatabase(name);
    databases.push(upgraded);
    await upgraded.open();

    expect((await upgraded.resources.get('legacy-resource'))?.title).toBe('Version 2 note');
    expect(await upgraded.preferences.get('workspace')).toEqual(legacyPreferences);

    const updatedPreferences = {
      ...legacyPreferences,
      sidebarCollapsed: true,
      gridCols: 7,
      gridRows: 7
    };
    await upgraded.preferences.put(updatedPreferences);
    expect(await upgraded.preferences.get('workspace')).toEqual(updatedPreferences);
  });
});
