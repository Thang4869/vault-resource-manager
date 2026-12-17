import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ThemeMode, WorkspaceDensity, WorkspacePreferences, ResourceViewMode } from '../domain/types';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';

const DEFAULT_PREFERENCES: WorkspacePreferences = {
  key: 'workspace',
  theme: 'light',
  density: 'comfortable',
  viewMode: 'cards',
  arrangeMode: false,
  resourceOrder: [],
  canvasPositions: {},
  collectionLayouts: {}
};

export function useWorkspacePreferences() {
  const stored = useLiveQuery(
    () => defaultVaultDb.preferences.get('workspace'),
    [],
    undefined
  );

  const preferences: WorkspacePreferences = stored
    ? { ...DEFAULT_PREFERENCES, ...stored }
    : DEFAULT_PREFERENCES;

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
  return { preferences, setDensity, setViewMode, setResourceOrder, setCanvasPosition, setCanvasPositions, setArrangeMode, setCollectionLayout, setTheme };
}
