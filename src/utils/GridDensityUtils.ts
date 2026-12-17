export type GridDensity = 'spacious' | 'balanced' | 'micro' | 'ultra';

export interface GridSize {
  columns: number;
  rows: number;
}

export class GridDensityUtils {
  public static density({ columns, rows }: GridSize): GridDensity {
    const dimension = Math.max(columns, rows);
    if (dimension <= 4) return 'spacious';
    if (dimension <= 6) return 'balanced';
    if (dimension <= 8) return 'micro';
    return 'ultra';
  }

  public static normalize(size: GridSize): GridSize {
    return {
      columns: Math.min(10, Math.max(2, Math.round(size.columns))),
      rows: Math.min(10, Math.max(2, Math.round(size.rows)))
    };
  }
}
