import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';
import {
  CreateResourceInput,
  ResourceFilter,
  RestoreMode,
  UpdateResourceInput
} from '../domain/types';
import { vaultServices } from '../services/ServiceContainer';
import { ToastMessage } from '../components/common/ToastContainer';
import { useDebouncedValue } from './useDebouncedValue';

export function useVault() {
  const [filter, setFilter] = useState<ResourceFilter>({
    query: '',
    type: 'all',
    collectionId: 'all',
    tag: null,
    favoritesOnly: false,
    pinnedOnly: false,
    sortBy: 'pinned_newest'
  });

  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [ready, setReady] = useState(false);
  const debouncedQuery = useDebouncedValue(filter.query ?? '', 160);

  const pushToast = useCallback((
    type: ToastMessage['type'],
    message: string,
    action?: { label: string; onAction: () => void | Promise<void> }
  ) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, {
      id,
      type,
      message,
      actionLabel: action?.label,
      onAction: action?.onAction
    }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((item) => item.id === id ? { ...item, isExiting: true } : item));
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 160);
    }, action ? 5000 : 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.map((item) => item.id === id ? { ...item, isExiting: true } : item));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 160);
  }, []);

  useEffect(() => {
    let active = true;
    vaultServices.seedService
      .seedIfEmpty()
      .catch((err) => {
        console.error('Seed error:', err);
      })
      .finally(() => {
        if (active) setReady(true);
      });

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      active = false;
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const allResources = useLiveQuery(() => defaultVaultDb.resources.toArray(), [], []);
  const collections = useLiveQuery(
    () => defaultVaultDb.collections.orderBy('createdAt').toArray(),
    [],
    []
  );
  const tags = useLiveQuery(() => defaultVaultDb.tags.orderBy('name').toArray(), [], []);

  const filteredResources = useMemo(
    () => vaultServices.resourceService.filterAndSort(allResources, {
      ...filter,
      query: debouncedQuery
    }),
    [allResources, filter, debouncedQuery]
  );

  const createResource = useCallback(
    async (input: CreateResourceInput) => {
      const created = await vaultServices.resourceService.create(input);
      pushToast('success', `Đã lưu "${created.title}" vào VAULT.`);
      return created;
    },
    [pushToast]
  );

  const updateResource = useCallback(
    async (id: string, patch: UpdateResourceInput) => {
      const updated = await vaultServices.resourceService.update(id, patch);
      pushToast('success', `Đã cập nhật "${updated.title}".`);
      return updated;
    },
    [pushToast]
  );

  const deleteResource = useCallback(
    async (id: string) => {
      const deleted = allResources.find((resource) => resource.id === id);
      if (!deleted) return;
      await vaultServices.resourceService.remove(id);
      pushToast('info', 'Đã xóa tài nguyên.', {
        label: 'Hoàn tác',
        onAction: async () => {
          await vaultServices.resourceRepo.save(deleted);
          pushToast('success', 'Đã khôi phục tài nguyên.');
        }
      });
    },
    [allResources, pushToast]
  );

  const toggleFavorite = useCallback(async (id: string) => {
    await vaultServices.resourceService.toggleFavorite(id);
  }, []);

  const togglePin = useCallback(async (id: string) => {
    await vaultServices.resourceService.togglePin(id);
  }, []);
  const duplicateResource = useCallback(async (id: string) => {
    const duplicated = await vaultServices.resourceService.duplicate(id);
    pushToast('success', `Đã nhân đôi "${duplicated.title}".`);
    return duplicated;
  }, [pushToast]);
  const setFavoriteMany = useCallback(async (ids: string[], isFavorite: boolean) => {
    await vaultServices.resourceService.setFavoriteMany(ids, isFavorite);
  }, []);
  const setTagsMany = useCallback(async (ids: string[], tags: string[]) => {
    await vaultServices.resourceService.setTagsMany(ids, tags);
  }, []);

  const createCollection = useCallback(
    async (name: string, icon: string, color: string, description?: string) => {
      const col = await vaultServices.collectionService.create(name, icon, color, description);
      pushToast('success', `Đã tạo collection "${col.name}".`);
      return col;
    },
    [pushToast]
  );
  const updateCollection = useCallback(
    async (id: string, patch: Parameters<typeof vaultServices.collectionService.update>[1]) => {
      const updated = await vaultServices.collectionService.update(id, patch);
      pushToast('success', `Đã cập nhật collection "${updated.name}".`);
      return updated;
    },
    [pushToast]
  );

  const deleteCollection = useCallback(
    async (id: string) => {
      const deletedCollection = collections.find((collection) => collection.id === id);
      if (!deletedCollection) return;
      const affectedResources = allResources.filter((resource) => resource.collectionId === id);
      await vaultServices.collectionService.remove(id);
      setFilter((prev) => (prev.collectionId === id ? { ...prev, collectionId: 'all' } : prev));
      pushToast('info', 'Đã xóa collection (tài nguyên bên trong vẫn được giữ lại).', {
        label: 'Hoàn tác',
        onAction: async () => {
          await vaultServices.collectionRepo.save(deletedCollection);
          await Promise.all(affectedResources.map((resource) =>
            vaultServices.resourceRepo.save({ ...resource, collectionId: id, updatedAt: Date.now() })
          ));
          pushToast('success', 'Đã khôi phục collection và liên kết tài nguyên.');
        }
      });
    },
    [allResources, collections, pushToast]
  );

  const restoreBackup = useCallback(
    async (rawJson: string, mode: RestoreMode) => {
      const report = await vaultServices.backupService.restoreBackup(rawJson, mode);
      pushToast(
        'success',
        `Khôi phục thành công ${report.resourcesImported} tài nguyên và ${report.collectionsImported} collections.`
      );
      return report;
    },
    [pushToast]
  );

  return {
    ready,
    isOnline,
    allResources,
    filteredResources,
    collections,
    tags,
    filter,
    setFilter,
    toasts,
    pushToast,
    dismissToast,
    createResource,
    updateResource,
    deleteResource,
    toggleFavorite,
    togglePin,
    duplicateResource,
    setFavoriteMany,
    setTagsMany,
    createCollection,
    updateCollection,
    deleteCollection,
    restoreBackup
  };
}
