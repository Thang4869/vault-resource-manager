import {
  Collection,
  RestoreMode,
  RestoreReport,
  Tag,
  VaultBackupPayload,
  VaultResource
} from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ChecksumUtils } from '../utils/ChecksumUtils';
import { BackupValidator } from '../validators/BackupValidator';

export class BackupService {
  private static readonly SNAPSHOT_KEY = 'vault_pre_restore_snapshot';

  constructor(
    private readonly resourceRepo: IRepository<VaultResource>,
    private readonly collectionRepo: IRepository<Collection>,
    private readonly tagRepo: IRepository<Tag>,
    private readonly db: VaultDatabase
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
    const colors = resources.filter((resource) => resource.type === 'color');
    const lines = colors.map((color) => {
      const slug = color.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'color';
      return `  --vault-${slug}: ${color.hex}; /* ${color.rgb} */`;
    });
    return `:root {\n${lines.join('\n')}\n}\n`;
  }

  public async restoreBackup(rawJson: string, mode: RestoreMode = 'merge'): Promise<RestoreReport> {
    if (mode !== 'merge' && mode !== 'replace') {
      throw new Error('Chế độ khôi phục không được hỗ trợ.');
    }
    const payload = BackupValidator.validateAndParse(rawJson);

    // Prepare the optional safety snapshot before any destructive operation.
    const snapshot = await this.exportBackup();
    const snapshotCreatedAt = Date.now();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(BackupService.SNAPSHOT_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // A browser quota failure must not break the atomic database transaction.
    }

    return this.db.transaction(
      'rw',
      this.db.resources,
      this.db.collections,
      this.db.tags,
      async () => {
        const validCollectionIds = new Set(payload.data.collections.map((collection) => collection.id));

        if (mode === 'replace') {
          const cleanedResources = payload.data.resources.map((resource) => ({
            ...resource,
            collectionId: resource.collectionId && validCollectionIds.has(resource.collectionId)
              ? resource.collectionId
              : null
          }));
          await Promise.all([
            this.resourceRepo.clear(),
            this.collectionRepo.clear(),
            this.tagRepo.clear()
          ]);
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

        const [existingResources, existingCollections, existingTags] = await Promise.all([
          this.resourceRepo.findAll(),
          this.collectionRepo.findAll(),
          this.tagRepo.findAll()
        ]);
        const existingResourceIds = new Set(existingResources.map((resource) => resource.id));
        const existingCollectionIds = new Set(existingCollections.map((collection) => collection.id));
        const existingTagNames = new Set(existingTags.map((tag) => tag.name));
        const newCollections = payload.data.collections.filter((collection) => !existingCollectionIds.has(collection.id));
        const allCollectionIds = new Set([...existingCollectionIds, ...newCollections.map((collection) => collection.id)]);
        const newResources = payload.data.resources
          .filter((resource) => !existingResourceIds.has(resource.id))
          .map((resource) => ({
            ...resource,
            collectionId: resource.collectionId && allCollectionIds.has(resource.collectionId)
              ? resource.collectionId
              : null
          }));
        const newTags = payload.data.tags.filter((tag) => !existingTagNames.has(tag.name));
        const skippedDuplicates =
          payload.data.resources.length - newResources.length +
          payload.data.collections.length - newCollections.length +
          payload.data.tags.length - newTags.length;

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
    );
  }
}
