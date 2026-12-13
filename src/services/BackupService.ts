import {
  Collection,
  RestoreMode,
  RestoreReport,
  Tag,
  VaultBackupPayload,
  VaultResource
} from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { ChecksumUtils } from '../utils/ChecksumUtils';
import { BackupValidator } from '../validators/BackupValidator';

export class BackupService {
  private static readonly SNAPSHOT_KEY = 'vault_pre_restore_snapshot';

  constructor(
    private readonly resourceRepo: IRepository<VaultResource>,
    private readonly collectionRepo: IRepository<Collection>,
    private readonly tagRepo: IRepository<Tag>
  ) {}

  public async exportBackup(): Promise<VaultBackupPayload> {
    const [resources, collections, tags] = await Promise.all([
      this.resourceRepo.findAll(),
      this.collectionRepo.findAll(),
      this.tagRepo.findAll()
    ]);

    const data = { resources, collections, tags };
    return {
      app: 'VAULT',
      schemaVersion: BackupValidator.CURRENT_SCHEMA_VERSION,
      exportedAt: Date.now(),
      checksum: ChecksumUtils.compute(data),
      data
    };
  }

  public async exportColorsAsCss(): Promise<string> {
    const resources = await this.resourceRepo.findAll();
    const colors = resources.filter((r) => r.type === 'color');
    const lines = colors.map((c) => {
      const slug = c.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'color';
      return `  --vault-${slug}: ${c.hex}; /* ${c.rgb} */`;
    });
    return `:root {\n${lines.join('\n')}\n}\n`;
  }

  public async restoreBackup(rawJson: string, mode: RestoreMode = 'merge'): Promise<RestoreReport> {
    const payload = BackupValidator.validateAndParse(rawJson);

    // Data protection: save a pre-restore snapshot in localStorage when available
    const snapshot = await this.exportBackup();
    const snapshotCreatedAt = Date.now();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(BackupService.SNAPSHOT_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // Ignore quota errors on optional safety snapshot
    }

    const validCollectionIds = new Set(payload.data.collections.map((c) => c.id));

    if (mode === 'replace') {
      await Promise.all([
        this.resourceRepo.clear(),
        this.collectionRepo.clear(),
        this.tagRepo.clear()
      ]);

      const cleanedResources = payload.data.resources.map((r) => ({
        ...r,
        collectionId: r.collectionId && validCollectionIds.has(r.collectionId) ? r.collectionId : null
      }));

      await Promise.all([
        this.collectionRepo.saveMany(payload.data.collections),
        this.resourceRepo.saveMany(cleanedResources),
        this.tagRepo.saveMany(payload.data.tags)
      ]);

      return {
        mode,
        resourcesImported: cleanedResources.length,
        collectionsImported: payload.data.collections.length,
        tagsImported: payload.data.tags.length,
        skippedDuplicates: 0,
        snapshotCreatedAt
      };
    }

    // Merge mode: preserve existing items and add non-duplicate IDs
    const [existingResources, existingCollections, existingTags] = await Promise.all([
      this.resourceRepo.findAll(),
      this.collectionRepo.findAll(),
      this.tagRepo.findAll()
    ]);

    const existingResIds = new Set(existingResources.map((r) => r.id));
    const existingColIds = new Set(existingCollections.map((c) => c.id));
    const existingTagNames = new Set(existingTags.map((t) => t.name));

    const newCollections = payload.data.collections.filter((c) => !existingColIds.has(c.id));
    const allKnownColIds = new Set([...existingColIds, ...newCollections.map((c) => c.id)]);

    const newResources = payload.data.resources
      .filter((r) => !existingResIds.has(r.id))
      .map((r) => ({
        ...r,
        collectionId: r.collectionId && allKnownColIds.has(r.collectionId) ? r.collectionId : null
      }));

    const newTags = payload.data.tags.filter((t) => !existingTagNames.has(t.name));
    const skippedDuplicates =
      payload.data.resources.length -
      newResources.length +
      (payload.data.collections.length - newCollections.length);

    await Promise.all([
      this.collectionRepo.saveMany(newCollections),
      this.resourceRepo.saveMany(newResources),
      this.tagRepo.saveMany(newTags)
    ]);

    return {
      mode,
      resourcesImported: newResources.length,
      collectionsImported: newCollections.length,
      tagsImported: newTags.length,
      skippedDuplicates,
      snapshotCreatedAt
    };
  }
}
