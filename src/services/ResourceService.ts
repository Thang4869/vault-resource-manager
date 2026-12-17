import { NotFoundError, ValidationError } from '../domain/errors';
import { ResourceFactory } from '../domain/ResourceFactory';
import { CreateResourceInput, ResourceFilter, SortOption, Tag, UpdateResourceInput, VaultResource } from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { ColorUtils } from '../utils/ColorUtils';
import { ResourceValidator } from '../validators/ResourceValidator';

export class ResourceService {
  constructor(private readonly resourceRepo: IRepository<VaultResource>, private readonly tagRepo: IRepository<Tag>) {}

  public async create(input: CreateResourceInput): Promise<VaultResource> {
    const resource = ResourceFactory.create(input);
    await this.resourceRepo.save(resource);
    await this.syncTags(resource.tags);
    return resource;
  }

  public async update(id: string, patch: UpdateResourceInput): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);

    const existingImage = existing.type === 'image'
      ? { dataUrl: existing.dataUrl, mimeType: existing.mimeType, sizeBytes: existing.sizeBytes }
      : undefined;
    const validation = ResourceValidator.validateUpdate(existing.type, patch, existingImage);
    if (!validation.valid) throw new ValidationError('Cập nhật tài nguyên không hợp lệ.', validation.errors);

    const now = Date.now();
    const cleanTags = patch.tags !== undefined ? ResourceValidator.sanitizeTags(patch.tags) : existing.tags;
    const baseUpdated = {
      ...existing,
      title: patch.title !== undefined ? patch.title.trim() : existing.title,
      description: patch.description !== undefined ? patch.description.trim() || undefined : existing.description,
      collectionId: patch.collectionId !== undefined ? patch.collectionId : existing.collectionId,
      tags: cleanTags,
      isFavorite: patch.isFavorite !== undefined ? patch.isFavorite : existing.isFavorite,
      isPinned: patch.isPinned !== undefined ? patch.isPinned : existing.isPinned,
      paperTone: patch.paperTone ?? existing.paperTone ?? 'paper',
      updatedAt: now
    };

    let updated: VaultResource;
    switch (existing.type) {
      case 'link': {
        const nextUrl = patch.url !== undefined ? patch.url.trim() : existing.url;
        const domain = new URL(nextUrl).hostname.replace(/^www\./, '');
        updated = { ...baseUpdated, type: 'link', url: nextUrl, domain };
        break;
      }
      case 'image':
        updated = { ...baseUpdated, type: 'image', dataUrl: patch.dataUrl ?? existing.dataUrl, mimeType: patch.mimeType ?? existing.mimeType, width: patch.width ?? existing.width, height: patch.height ?? existing.height, sizeBytes: patch.sizeBytes ?? existing.sizeBytes };
        break;
      case 'color': {
        if (patch.colorInput !== undefined) {
          const parsed = ColorUtils.parse(patch.colorInput);
          if (!parsed) throw new ValidationError('Mã màu không hợp lệ.', { colorInput: 'Mã màu không hợp lệ.' });
          updated = { ...baseUpdated, type: 'color', hex: parsed.hex, rgb: parsed.rgb, hsl: parsed.hsl };
        } else {
          updated = { ...baseUpdated, type: 'color', hex: existing.hex, rgb: existing.rgb, hsl: existing.hsl };
        }
        break;
      }
      case 'text':
        updated = { ...baseUpdated, type: 'text', content: patch.content !== undefined ? patch.content.trim() : existing.content };
        break;
      case 'code':
        updated = { ...baseUpdated, type: 'code', code: patch.code !== undefined ? patch.code : existing.code, language: patch.language !== undefined ? patch.language.trim().toLowerCase() : existing.language };
        break;
    }

    await this.resourceRepo.save(updated);
    if (patch.tags !== undefined) await this.syncTags(cleanTags);
    return updated;
  }

  public async toggleFavorite(id: string): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    return this.resourceRepo.save({ ...existing, isFavorite: !existing.isFavorite, updatedAt: Date.now() });
  }

  public async togglePin(id: string): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    return this.resourceRepo.save({ ...existing, isPinned: !existing.isPinned, updatedAt: Date.now() });
  }

  public async duplicate(id: string): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    const now = Date.now();
    const duplicate: VaultResource = {
      ...existing,
      id: ResourceFactory.generateId(),
      title: `${existing.title} — Copy`,
      isFavorite: false,
      isPinned: false,
      createdAt: now,
      updatedAt: now
    };
    await this.resourceRepo.save(duplicate);
    await this.syncTags(duplicate.tags);
    return duplicate;
  }

  public async setFavoriteMany(ids: string[], isFavorite: boolean): Promise<VaultResource[]> {
    const uniqueIds = [...new Set(ids)];
    const existing = await Promise.all(uniqueIds.map((id) => this.resourceRepo.findById(id)));
    const found = existing.filter((item): item is VaultResource => item !== undefined);
    const now = Date.now();
    const updated = found.map((item) => ({ ...item, isFavorite, updatedAt: now }));
    await this.resourceRepo.saveMany(updated);
    return updated;
  }

  public async setTagsMany(ids: string[], tags: string[]): Promise<VaultResource[]> {
    const uniqueIds = [...new Set(ids)];
    const cleanTags = ResourceValidator.sanitizeTags(tags);
    const existing = await Promise.all(uniqueIds.map((id) => this.resourceRepo.findById(id)));
    const found = existing.filter((item): item is VaultResource => item !== undefined);
    const now = Date.now();
    const updated = found.map((item) => ({ ...item, tags: cleanTags, updatedAt: now }));
    await this.resourceRepo.saveMany(updated);
    await this.syncTags(cleanTags);
    return updated;
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    await this.resourceRepo.delete(id);
  }

  public filterAndSort(items: VaultResource[], filter: ResourceFilter): VaultResource[] {
    const q = (filter.query ?? '').trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (filter.type && filter.type !== 'all' && item.type !== filter.type) return false;
      if (filter.favoritesOnly && !item.isFavorite) return false;
      if (filter.pinnedOnly && !item.isPinned) return false;
      if (filter.collectionId && filter.collectionId !== 'all') {
        if (filter.collectionId === 'uncategorized') {
          if (item.collectionId !== null) return false;
        } else if (item.collectionId !== filter.collectionId) return false;
      }
      if (filter.tag && !item.tags.includes(filter.tag)) return false;
      if (q) {
        const haystack = [item.title, item.description ?? '', ...item.tags,
          item.type === 'link' ? `${item.url} ${item.domain}` : '',
          item.type === 'color' ? `${item.hex} ${item.rgb} ${item.hsl}` : '',
          item.type === 'text' ? item.content : '',
          item.type === 'code' ? `${item.language} ${item.code}` : ''
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return this.sortResources(filtered, filter.sortBy ?? 'pinned_newest');
  }

  private sortResources(items: VaultResource[], sortBy: SortOption): VaultResource[] {
    return [...items].sort((a, b) => {
      if (sortBy === 'pinned_newest') {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      }
      if (sortBy === 'favorites_first') {
        if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      }
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'title_asc') return a.title.localeCompare(b.title, 'vi');
      return b.updatedAt - a.updatedAt;
    });
  }

  private async syncTags(tags: string[]): Promise<void> {
    if (tags.length === 0) return;
    const now = Date.now();
    const existing = await this.tagRepo.findAll();
    const existingSet = new Set(existing.map((tag) => tag.name));
    const missing = tags.filter((name) => !existingSet.has(name)).map((name) => ({ name, createdAt: now }));
    if (missing.length > 0) await this.tagRepo.saveMany(missing);
  }
}
