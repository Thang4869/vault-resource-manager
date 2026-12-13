import { beforeEach, describe, expect, it } from 'vitest';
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
});
