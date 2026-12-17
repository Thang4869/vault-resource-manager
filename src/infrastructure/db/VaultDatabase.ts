import Dexie, { Table } from 'dexie';
import { Collection, Tag, VaultResource } from '../../domain/types';

export class VaultDatabase extends Dexie {
  public resources!: Table<VaultResource, string>;
  public collections!: Table<Collection, string>;
  public tags!: Table<Tag, string>;\n  public preferences!: Table<{ key: string; density: 'comfortable' | 'compact'; viewMode: 'list' | 'compact-list' | 'grid' | 'cards' | 'masonry' | 'tiles' }, string>;

  constructor(dbName = 'VaultResourceManagerDB') {
    super(dbName);
    this.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
  }
}

export const defaultVaultDb = new VaultDatabase();
