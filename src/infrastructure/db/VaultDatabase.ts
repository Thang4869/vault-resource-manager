import Dexie, { Table } from 'dexie';
import { Collection, Tag, VaultMetadata, VaultResource, WorkspacePreferences } from '../../domain/types';

export class VaultDatabase extends Dexie {
  public resources!: Table<VaultResource, string>;
  public collections!: Table<Collection, string>;
  public tags!: Table<Tag, string>;
  public preferences!: Table<WorkspacePreferences, string>;
  public metadata!: Table<VaultMetadata, string>;

  constructor(dbName = 'VaultResourceManagerDB') {
    super(dbName);
    this.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
    this.version(2).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt',
      preferences: '&key'
    });
    this.version(3).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt',
      preferences: '&key',
      metadata: '&key'
    });
  }
}

export const defaultVaultDb = new VaultDatabase();
