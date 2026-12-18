import { useCallback, useEffect, useRef } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ThemeMode, WorkspaceDensity, WorkspacePreferences, ResourceViewMode } from '../domain/types';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';
import { GridConfigUtils } from '../utils/GridConfigUtils';
import { GridSize } from '../utils/GridDensityUtils';

export interface ResolvedWorkspacePreferences extends WorkspacePreferences {
  theme: ThemeMode;
  sidebarCollapsed: boolean;
  gridCols: number;
  gridRows: number;
}

const LEGACY_GRID_STORAGE_KEY = 'vault_grid_preferences';

const DEFAULT_PREFERENCES: ResolvedWorkspacePreferences = {
  key: 'workspace',
  theme: 'light',
  sidebarCollapsed: true,
  gridCols: 5,
  gridRows: 5,
  density: 'comfortable',
  viewMode: 'cards',
  arrangeMode: false,
  resourceOrder: [],
  canvasPositions: {},
  collectionLayouts: {}
};

function readLegacyGridSize(): GridSize | null {
  try {
    const raw = localStorage.getItem(LEGACY_GRID_STORAGE_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null || !('columns' in value) || !('rows' in value)) return null;
    if (typeof value.columns !== 'number' || typeof value.rows !== 'number') return null;
    return GridConfigUtils.normalize({ columns: value.columns, rows: value.rows });
  } catch (error) {
    console.warn('Unable to read legacy grid preferences:', error);
    return null;
  }
}

export function useWorkspacePreferences() {
  const migrationStarted = useRef(false);
  const stored = useLiveQuery(
    () => defaultVaultDb.preferences.get('workspace'),
    [],
    undefined
  );

  const preferences: ResolvedWorkspacePreferences = stored
    ? {
        ...DEFAULT_PREFERENCES,
        ...stored,
        gridCols: GridConfigUtils.normalize({
          columns: stored.gridCols ?? DEFAULT_PREFERENCES.gridCols,
          rows: stored.gridRows ?? DEFAULT_PREFERENCES.gridRows
        }).columns,
        gridRows: GridConfigUtils.normalize({
          columns: stored.gridCols ?? DEFAULT_PREFERENCES.gridCols,
          rows: stored.gridRows ?? DEFAULT_PREFERENCES.gridRows
        }).rows
      }
    : DEFAULT_PREFERENCES;

  useEffect(() => {
    if (migrationStarted.current) return;
    migrationStarted.current = true;

    void (async () => {
      const legacyGridSize = readLegacyGridSize();
      if (!legacyGridSize) return;

      const current = await defaultVaultDb.preferences.get('workspace');
      if (current?.gridCols !== undefined && current.gridRows !== undefined) return;

      await defaultVaultDb.preferences.put({
        ...DEFAULT_PREFERENCES,
        ...current,
        gridCols: current?.gridCols ?? legacyGridSize.columns,
        gridRows: current?.gridRows ?? legacyGridSize.rows
      });
      localStorage.removeItem(LEGACY_GRID_STORAGE_KEY);
    })().catch((error: unknown) => {
      console.error('Unable to migrate legacy grid preferences:', error);
    });
  }, []);

  const updatePreferences = useCallback(
    async (patch: Partial<Omit<WorkspacePreferences, 'key'>>) => {
      const current = await defaultVaultDb.preferences.get('workspace');
      await defaultVaultDb.preferences.put({
        ...DEFAULT_PREFERENCES,
        ...current,
        ...patch
      });
    },
    []
  );

  const setDensity = useCallback(
    (density: WorkspaceDensity) => updatePreferences({ density }),
    [updatePreferences]
  );

  const setViewMode = useCallback(
    (viewMode: ResourceViewMode) => updatePreferences({ viewMode }),
    [updatePreferences]
  );

  const setResourceOrder = useCallback(
    (resourceOrder: string[]) => updatePreferences({ resourceOrder }),
    [updatePreferences]
  );
  const setCanvasPosition = useCallback(
    async (resourceId: string, position: { x: number; y: number }) => {
      const current = await defaultVaultDb.preferences.get('workspace');
      await updatePreferences({ canvasPositions: { ...(current?.canvasPositions ?? {}), [resourceId]: position } });
    },
    [updatePreferences]
  );
  const setCanvasPositions = useCallback(
    (canvasPositions: WorkspacePreferences['canvasPositions']) => updatePreferences({ canvasPositions }),
    [updatePreferences]
  );
  const setArrangeMode = useCallback(
    (arrangeMode: boolean) => updatePreferences({ arrangeMode }),
    [updatePreferences]
  );
  const setTheme = useCallback(
    (theme: ThemeMode) => updatePreferences({ theme }),
    [updatePreferences]
  );
  const setSidebarCollapsed = useCallback(
    (sidebarCollapsed: boolean) => updatePreferences({ sidebarCollapsed }),
    [updatePreferences]
  );
  const setGridSize = useCallback(
    (size: GridSize) => {
      const normalized = GridConfigUtils.normalize(size);
      return updatePreferences({ gridCols: normalized.columns, gridRows: normalized.rows });
    },
    [updatePreferences]
  );
  const setCollectionLayout = useCallback(
    (collectionId: string, layout: { density: WorkspaceDensity; viewMode: ResourceViewMode }) => {
      return updatePreferences({
        collectionLayouts: {
          ...(preferences.collectionLayouts ?? {}),
          [collectionId]: layout
        }
      });
    },
    [preferences.collectionLayouts, updatePreferences]
  );
  return {
    preferences,
    setDensity,
    setViewMode,
    setResourceOrder,
    setCanvasPosition,
    setCanvasPositions,
    setArrangeMode,
    setCollectionLayout,
    setTheme,
    setSidebarCollapsed,
    setGridSize
  };
}
