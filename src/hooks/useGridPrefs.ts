import { useCallback } from 'react';
import { GridConfigUtils } from '../utils/GridConfigUtils';
import { GridSize } from '../utils/GridDensityUtils';

const PRESETS: Record<string, GridSize> = {
  '3x3': { columns: 3, rows: 3 },
  '5x5': { columns: 5, rows: 5 },
  '7x7': { columns: 7, rows: 7 },
  '9x9': { columns: 9, rows: 9 }
};

export function useGridPrefs(initialSize: GridSize, onSave: (size: GridSize) => Promise<void>) {
  const size = GridConfigUtils.normalize(initialSize);
  const density = GridConfigUtils.density(size);

  const saveSize = useCallback(async (next: GridSize) => {
    const normalized = GridConfigUtils.normalize(next);
    await onSave(normalized);
  }, [onSave]);

  const setPreset = useCallback(
    (preset: keyof typeof PRESETS) => saveSize(PRESETS[preset]),
    [saveSize]
  );

  return { size, density, saveSize, setPreset };
}
