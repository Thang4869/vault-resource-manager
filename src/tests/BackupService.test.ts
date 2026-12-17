import { beforeEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ServiceContainer } from '../services/ServiceContainer';
import { ImportExportError } from '../domain/errors';
import { ChecksumUtils } from '../utils/ChecksumUtils';

describe('BackupService', () => {
  let services: ServiceContainer;

  beforeEach(async () => {
    const db = new VaultDatabase(`VaultTestBackup_${Math.random().toString(36).slice(2)}`);
    services = new ServiceContainer(db);
  });

  it('exports with checksum and restores in merge and replace modes', async () => {
    const col = await services.collectionService.create('Design', 'palette', '#6366F1');
    await services.resourceService.create({
      type: 'color',
      title: 'Brand Blue',
      colorInput: '#3B82F6',
      collectionId: col.id,
      tags: ['brand']
    });
    const exported = await services.backupService.exportBackup();
    const json = JSON.stringify(exported);
    await services.resourceService.create({ type: 'text', title: 'Local Note', content: 'Keep me on merge' });

    const mergeReport = await services.backupService.restoreBackup(json, 'merge');
    expect(mergeReport.skippedDuplicates).toBeGreaterThanOrEqual(1);
    expect(await services.resourceRepo.count()).toBe(2);

    const replaceReport = await services.backupService.restoreBackup(json, 'replace');
    expect(replaceReport.resourcesImported).toBe(1);
    expect(await services.resourceRepo.count()).toBe(1);
  });

  it('rejects tampered backup payloads via checksum verification', async () => {
    const exported = await services.backupService.exportBackup();
    exported.data.collections.push({
      id: 'tampered', name: 'Tampered', icon: 'folder', color: '#000000',
      createdAt: 1, updatedAt: 1
    });
    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'merge')
    ).rejects.toThrow(ImportExportError);
  });

  it('rejects image backups whose declared byte size does not match decoded data', async () => {
    await services.resourceService.create({
      type: 'image',
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    });
    const exported = await services.backupService.exportBackup();
    const imageResource = exported.data.resources[0];
    if (imageResource.type !== 'image') {
      throw new Error('Expected exported image resource.');
    }
    imageResource.sizeBytes = 4;
    exported.checksum = ChecksumUtils.compute(exported.data);

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'replace')
    ).rejects.toThrow(ImportExportError);
    expect(await services.resourceRepo.count()).toBe(1);
  });

  it('rejects missing checksums and malformed records before writing', async () => {
    const exported = await services.backupService.exportBackup();
    await expect(
      services.backupService.restoreBackup(JSON.stringify({ ...exported, checksum: '' }), 'replace')
    ).rejects.toThrow(ImportExportError);

    const malformedData = {
      ...exported.data,
      resources: [{ id: 'bad', type: 'link', title: '', tags: [] }]
    };
    const malformed = {
      ...exported,
      data: malformedData,
      checksum: ChecksumUtils.compute(malformedData)
    };
    await expect(
      services.backupService.restoreBackup(JSON.stringify(malformed), 'replace')
    ).rejects.toThrow(ImportExportError);
    expect(await services.resourceRepo.count()).toBe(0);
  });

  it('rejects duplicate IDs and dangling collection references before writing', async () => {
    const exported = await services.backupService.exportBackup();
    exported.data.resources.push({
      id: 'dangling-resource',
      type: 'text',
      title: 'Dangling',
      content: 'Keep references valid',
      collectionId: 'missing_collection',
      tags: [],
      isFavorite: false,
      isPinned: false,
      createdAt: 1,
      updatedAt: 1
    });
    exported.checksum = ChecksumUtils.compute(exported.data);

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'replace')
    ).rejects.toThrow(ImportExportError);

    const duplicate = await services.backupService.exportBackup();
    if (duplicate.data.resources.length === 0) {
      await services.resourceService.create({
        type: 'text',
        title: 'One',
        content: 'duplicate test'
      });
    }
    const exportedWithDuplicate = await services.backupService.exportBackup();
    const first = exportedWithDuplicate.data.resources[0];
    exportedWithDuplicate.data.resources.push({ ...first });
    exportedWithDuplicate.checksum = ChecksumUtils.compute(exportedWithDuplicate.data);

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exportedWithDuplicate), 'replace')
    ).rejects.toThrow(ImportExportError);
  });

  it('rolls back a replace restore when any table write fails', async () => {
    await services.resourceService.create({
      type: 'text', title: 'Existing local data', content: 'Must survive failed restore'
    });
    const before = await services.resourceRepo.findAll();
    const exported = await services.backupService.exportBackup();
    const originalSaveMany = services.tagRepo.saveMany.bind(services.tagRepo);
    services.tagRepo.saveMany = async () => {
      throw new Error('simulated tag write failure');
    };

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'replace')
    ).rejects.toThrow();

    services.tagRepo.saveMany = originalSaveMany;
    expect(await services.resourceRepo.findAll()).toEqual(before);
  });
});
