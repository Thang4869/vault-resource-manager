import { beforeEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { SeedService } from '../services/SeedService';

describe('SeedService', () => {
  let db: VaultDatabase;
  let seedService: SeedService;

  beforeEach(() => {
    db = new VaultDatabase(`VaultTestSeed_${Math.random().toString(36).slice(2)}`);
    seedService = new SeedService(db);
  });

  it('creates exactly one seed set under concurrent initialization', async () => {
    await Promise.all([
      seedService.seedIfEmpty(),
      seedService.seedIfEmpty(),
      seedService.seedIfEmpty()
    ]);

    expect(await db.collections.count()).toBe(3);
    expect(await db.resources.count()).toBe(5);
    expect(await db.metadata.get(SeedService.SEED_KEY)).toMatchObject({
      key: SeedService.SEED_KEY,
      version: SeedService.SEED_VERSION
    });
  });

  it('does not reseed existing user data', async () => {
    await db.resources.put({
      id: 'user_resource',
      type: 'text',
      title: 'User note',
      content: 'Keep this',
      collectionId: null,
      tags: [],
      isFavorite: false,
      isPinned: false,
      createdAt: 1,
      updatedAt: 1
    });

    await seedService.seedIfEmpty();

    expect(await db.resources.count()).toBe(1);
    expect(await db.collections.count()).toBe(0);
  });

  it('is idempotent across repeated initialization', async () => {
    await seedService.seedIfEmpty();
    await seedService.seedIfEmpty();

    expect(await db.resources.count()).toBe(5);
    expect(await db.collections.count()).toBe(3);
  });
});
