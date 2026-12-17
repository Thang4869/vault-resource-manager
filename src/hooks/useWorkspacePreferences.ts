import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { WorkspaceDensity, WorkspacePreferences, ResourceViewMode } from '../domain/types';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';

const DEFAULT_PREFERENCES: WorkspacePreferences = {
  key: 'workspace',
  density: 'comfortable',
  viewMode: 'cards'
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
    async (patch: Partial<Pick<WorkspacePreferences, 'density' | 'viewMode'>>) => {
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

  return { preferences, setDensity, setViewMode };
}
