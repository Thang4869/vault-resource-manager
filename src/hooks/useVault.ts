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

  const pushToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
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
    () => vaultServices.resourceService.filterAndSort(allResources, filter),
    [allResources, filter]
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
      await vaultServices.resourceService.remove(id);
      pushToast('info', 'Đã xóa tài nguyên.');
    },
    [pushToast]
  );

  const toggleFavorite = useCallback(async (id: string) => {
    await vaultServices.resourceService.toggleFavorite(id);
  }, []);

  const togglePin = useCallback(async (id: string) => {
    await vaultServices.resourceService.togglePin(id);
  }, []);

  const createCollection = useCallback(
    async (name: string, icon: string, color: string, description?: string) => {
      const col = await vaultServices.collectionService.create(name, icon, color, description);
      pushToast('success', `Đã tạo collection "${col.name}".`);
      return col;
    },
    [pushToast]
  );

  const deleteCollection = useCallback(
    async (id: string) => {
      await vaultServices.collectionService.remove(id);
      setFilter((prev) => (prev.collectionId === id ? { ...prev, collectionId: 'all' } : prev));
      pushToast('info', 'Đã xóa collection (tài nguyên bên trong vẫn được giữ lại).');
    },
    [pushToast]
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
    createCollection,
    deleteCollection,
    restoreBackup
  };
}
