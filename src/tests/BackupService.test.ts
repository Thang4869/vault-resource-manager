import { beforeEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ServiceContainer } from '../services/ServiceContainer';
import { ImportExportError } from '../domain/errors';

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

    // Add another item locally before merge restore
    await services.resourceService.create({
      type: 'text',
      title: 'Local Note',
      content: 'Keep me on merge'
    });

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
      id: 'tampered',
      name: 'Tampered',
      icon: 'folder',
      color: '#000000',
      createdAt: 1,
      updatedAt: 1
    });

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'merge')
    ).rejects.toThrow(ImportExportError);
  });
});
