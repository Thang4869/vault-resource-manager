import Dexie, { Table } from 'dexie';
import { Collection, Tag, VaultResource, WorkspacePreferences } from '../../domain/types';

export class VaultDatabase extends Dexie {
  public resources!: Table<VaultResource, string>;
  public collections!: Table<Collection, string>;
  public tags!: Table<Tag, string>;
  public preferences!: Table<WorkspacePreferences, string>;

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
  }
}

export const defaultVaultDb = new VaultDatabase();
