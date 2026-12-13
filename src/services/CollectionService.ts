import { NotFoundError, ValidationError } from '../domain/errors';
import { ResourceFactory } from '../domain/ResourceFactory';
import { Collection } from '../domain/types';
import { DexieResourceRepository } from '../infrastructure/db/DexieRepositories';
import { IRepository } from '../infrastructure/db/IRepository';

export class CollectionService {
  constructor(
    private readonly collectionRepo: IRepository<Collection>,
    private readonly resourceRepo: DexieResourceRepository
  ) {}

  public async create(name: string, icon = 'folder', color = '#6366F1', description?: string): Promise<Collection> {
    const cleanName = name.trim();
    if (!cleanName) {
      throw new ValidationError('Tên collection không được để trống.', { name: 'Vui lòng nhập tên.' });
    }
    if (cleanName.length > 60) {
      throw new ValidationError('Tên collection tối đa 60 ký tự.', { name: 'Tối đa 60 ký tự.' });
    }

    const now = Date.now();
    const collection: Collection = {
      id: ResourceFactory.generateId(),
      name: cleanName,
      icon,
      color,
      description: description?.trim() || undefined,
      createdAt: now,
      updatedAt: now
    };
    return this.collectionRepo.save(collection);
  }

  public async update(id: string, patch: Partial<Pick<Collection, 'name' | 'icon' | 'color' | 'description'>>): Promise<Collection> {
    const existing = await this.collectionRepo.findById(id);
    if (!existing) throw new NotFoundError('Collection', id);

    const nextName = patch.name !== undefined ? patch.name.trim() : existing.name;
    if (!nextName) {
      throw new ValidationError('Tên collection không được để trống.', { name: 'Vui lòng nhập tên.' });
    }

    const updated: Collection = {
      ...existing,
      name: nextName,
      icon: patch.icon ?? existing.icon,
      color: patch.color ?? existing.color,
      description: patch.description !== undefined ? patch.description.trim() || undefined : existing.description,
      updatedAt: Date.now()
    };
    return this.collectionRepo.save(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.collectionRepo.findById(id);
    if (!existing) throw new NotFoundError('Collection', id);
    await this.resourceRepo.unassignCollection(id);
    await this.collectionRepo.delete(id);
  }
}
