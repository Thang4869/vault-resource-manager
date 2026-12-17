import { useCallback, useEffect, useState } from 'react';
import { GridDensityUtils, GridSize } from '../utils/GridDensityUtils';

const STORAGE_KEY = 'vault_grid_preferences';
const DEFAULT_SIZE: GridSize = { columns: 5, rows: 5 };
const PRESETS: Record<string, GridSize> = {
  '3x3': { columns: 3, rows: 3 },
  '5x5': { columns: 5, rows: 5 },
  '7x7': { columns: 7, rows: 7 },
  '9x9': { columns: 9, rows: 9 }
};

function readSize(): GridSize {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SIZE;
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null || !('columns' in value) || !('rows' in value)) {
      return DEFAULT_SIZE;
    }
    const size = value as GridSize;
    if (typeof size.columns !== 'number' || typeof size.rows !== 'number') return DEFAULT_SIZE;
    return GridDensityUtils.normalize(size);
  } catch {
    return DEFAULT_SIZE;
  }
}

export function useGridPrefs() {
  const [size, setSize] = useState<GridSize>(readSize);
  const density = GridDensityUtils.density(size);

  const saveSize = useCallback((next: GridSize) => {
    const normalized = GridDensityUtils.normalize(next);
    setSize(normalized);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch (error) {
      console.error('Unable to persist grid preferences:', error);
    }
  }, []);

  const setPreset = useCallback((preset: keyof typeof PRESETS) => saveSize(PRESETS[preset]), [saveSize]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setSize(readSize());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return { size, density, saveSize, setPreset };
}
