import { Table } from 'dexie';
import { QuotaExceededError, StorageError } from '../../domain/errors';
import { Collection, Tag, VaultResource } from '../../domain/types';
import { IRepository } from './IRepository';
import { VaultDatabase } from './VaultDatabase';

abstract class BaseDexieRepository<T, TKey = string> implements IRepository<T, TKey> {
  protected abstract get table(): Table<T, TKey>;

  protected wrapError(err: unknown, action: string): never {
    if (err instanceof Error && err.name === 'QuotaExceededError') {
      throw new QuotaExceededError();
    }
    throw new StorageError(`Lỗi lưu trữ khi ${action}.`, err);
  }

  public async findById(id: TKey): Promise<T | undefined> {
    try {
      return await this.table.get(id);
    } catch (err) {
      this.wrapError(err, 'tìm kiếm bản ghi');
    }
  }

  public async findAll(): Promise<T[]> {
    try {
      return await this.table.toArray();
    } catch (err) {
      this.wrapError(err, 'tải danh sách bản ghi');
    }
  }

  public async save(entity: T): Promise<T> {
    try {
      await this.table.put(entity);
      return entity;
    } catch (err) {
      this.wrapError(err, 'lưu bản ghi');
    }
  }

  public async saveMany(entities: T[]): Promise<void> {
    try {
      if (entities.length === 0) return;
      await this.table.bulkPut(entities);
    } catch (err) {
      this.wrapError(err, 'lưu hàng loạt');
    }
  }

  public async delete(id: TKey): Promise<void> {
    try {
      await this.table.delete(id);
    } catch (err) {
      this.wrapError(err, 'xóa bản ghi');
    }
  }

  public async clear(): Promise<void> {
    try {
      await this.table.clear();
    } catch (err) {
      this.wrapError(err, 'xóa toàn bộ bảng');
    }
  }

  public async count(): Promise<number> {
    try {
      return await this.table.count();
    } catch (err) {
      this.wrapError(err, 'đếm bản ghi');
    }
  }
}

export class DexieResourceRepository extends BaseDexieRepository<VaultResource, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<VaultResource, string> {
    return this.db.resources;
  }

  public async unassignCollection(collectionId: string): Promise<void> {
    try {
      await this.db.resources
        .where('collectionId')
        .equals(collectionId)
        .modify({ collectionId: null, updatedAt: Date.now() });
    } catch (err) {
      this.wrapError(err, 'gỡ liên kết collection');
    }
  }
}

export class DexieCollectionRepository extends BaseDexieRepository<Collection, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<Collection, string> {
    return this.db.collections;
  }
}

export class DexieTagRepository extends BaseDexieRepository<Tag, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<Tag, string> {
    return this.db.tags;
  }
}
