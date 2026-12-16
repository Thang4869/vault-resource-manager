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
});
