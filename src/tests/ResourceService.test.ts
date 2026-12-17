import { beforeEach, describe, expect, it } from 'vitest';
import { ValidationError } from '../domain/errors';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ServiceContainer } from '../services/ServiceContainer';

describe('ResourceService', () => {
  let services: ServiceContainer;

  beforeEach(() => {
    const db = new VaultDatabase(`VaultTestRes_${Math.random().toString(36).slice(2)}`);
    services = new ServiceContainer(db);
  });

  it('creates, filters, toggles favorite/pin, and preserves items when collection is deleted', async () => {
    const col = await services.collectionService.create('Engineering', 'code', '#06B6D4');
    const item = await services.resourceService.create({
      type: 'code',
      title: 'Debounce Hook',
      code: 'export const useDebounce = () => {};',
      language: 'typescript',
      collectionId: col.id,
      tags: ['react', 'hooks']
    });

    await services.resourceService.toggleFavorite(item.id);
    await services.resourceService.togglePin(item.id);

    const all = await services.resourceRepo.findAll();
    const favs = services.resourceService.filterAndSort(all, {
      favoritesOnly: true,
      query: 'debounce'
    });
    expect(favs).toHaveLength(1);
    expect(favs[0].isPinned).toBe(true);

    // Safe collection delete keeps the resource as uncategorized
    await services.collectionService.remove(col.id);
    const afterDelete = await services.resourceRepo.findById(item.id);
    expect(afterDelete?.collectionId).toBeNull();
  });

  it('rejects an image update with forged size metadata without changing stored data', async () => {
    const image = await services.resourceService.create({
      type: 'image',
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    });

    await expect(
      services.resourceService.update(image.id, { sizeBytes: 4 })
    ).rejects.toThrow(ValidationError);

    const stored = await services.resourceRepo.findById(image.id);
    expect(stored?.type).toBe('image');
    if (stored?.type === 'image') {
      expect(stored.sizeBytes).toBe(5);
      expect(stored.dataUrl).toBe('data:image/png;base64,aGVsbG8=');
    }
  });
 
  it('persists a selected paper tone and allows changing it', async () => {
    const item = await services.resourceService.create({
      type: 'text',
      title: 'Design inspiration',
      content: 'Warm paper UI',
      paperTone: 'mint'
    });

    expect(item.paperTone).toBe('mint');

    const updated = await services.resourceService.update(item.id, { paperTone: 'blush' });
    expect(updated.paperTone).toBe('blush');

    const stored = await services.resourceRepo.findById(item.id);
    expect(stored?.paperTone).toBe('blush');
  });

  it('assigns the default paper tone when updating a legacy record without one', async () => {
    const item = await services.resourceService.create({
      type: 'text',
      title: 'Legacy note',
      content: 'Created before paper colors'
    });
    const legacyItem = { ...item };
    delete legacyItem.paperTone;
    await services.resourceRepo.save(legacyItem);

    const updated = await services.resourceService.update(item.id, { title: 'Updated legacy note' });
    expect(updated.paperTone).toBe('paper');
  });

  it('duplicates a resource and applies bulk favorite/tag operations', async () => {
    const first = await services.resourceService.create({
      type: 'text',
      title: 'Reusable note',
      content: 'Bulk operation note',
      tags: ['one']
    });
    const second = await services.resourceService.create({
      type: 'color',
      title: 'Brand color',
      colorInput: '#3B82F6',
      tags: ['brand']
    });

    const duplicated = await services.resourceService.duplicate(first.id);
    expect(duplicated.id).not.toBe(first.id);
    expect(duplicated.title).toBe('Reusable note — Copy');
    expect(duplicated.isFavorite).toBe(false);

    await services.resourceService.setFavoriteMany([first.id, second.id], true);
    await services.resourceService.setTagsMany([first.id, second.id], ['bulk', 'important']);

    const updated = await services.resourceRepo.findAll();
    const selected = updated.filter((item) => item.id === first.id || item.id === second.id);
    expect(selected).toHaveLength(2);
    expect(selected.every((item) => item.isFavorite)).toBe(true);
    expect(selected.every((item) => item.tags.includes('bulk'))).toBe(true);
  });

  it('filters and sorts a 10,000-resource dataset within the initial search target', () => {
    const items = Array.from({ length: 10_000 }, (_, index) => ({
      id: `resource-${index}`,
      type: 'text' as const,
      title: `Resource ${index}`,
      content: index % 2 === 0 ? 'Needle in an offline vault' : 'Other content',
      collectionId: null,
      tags: index % 10 === 0 ? ['benchmark'] : ['standard'],
      isFavorite: index % 5 === 0,
      isPinned: index % 20 === 0,
      createdAt: index,
      updatedAt: 10_000 - index
    }));

    const started = performance.now();
    const results = services.resourceService.filterAndSort(items, {
      query: 'needle',
      sortBy: 'pinned_newest'
    });
    const elapsed = performance.now() - started;

    expect(results.length).toBeGreaterThan(0);
    expect(elapsed).toBeLessThan(300);
  });
});
