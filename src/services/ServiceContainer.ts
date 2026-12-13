import {
  DexieCollectionRepository,
  DexieResourceRepository,
  DexieTagRepository
} from '../infrastructure/db/DexieRepositories';
import { defaultVaultDb, VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { BackupService } from './BackupService';
import { CollectionService } from './CollectionService';
import { ResourceService } from './ResourceService';
import { SeedService } from './SeedService';

export class ServiceContainer {
  public readonly resourceRepo: DexieResourceRepository;
  public readonly collectionRepo: DexieCollectionRepository;
  public readonly tagRepo: DexieTagRepository;
  public readonly resourceService: ResourceService;
  public readonly collectionService: CollectionService;
  public readonly backupService: BackupService;
  public readonly seedService: SeedService;

  constructor(db: VaultDatabase = defaultVaultDb) {
    this.resourceRepo = new DexieResourceRepository(db);
    this.collectionRepo = new DexieCollectionRepository(db);
    this.tagRepo = new DexieTagRepository(db);

    this.resourceService = new ResourceService(this.resourceRepo, this.tagRepo);
    this.collectionService = new CollectionService(this.collectionRepo, this.resourceRepo);
    this.backupService = new BackupService(this.resourceRepo, this.collectionRepo, this.tagRepo, db);
    this.seedService = new SeedService(
      this.resourceRepo,
      this.collectionRepo,
      this.resourceService,
      this.collectionService
    );
  }
}

export const vaultServices = new ServiceContainer();
