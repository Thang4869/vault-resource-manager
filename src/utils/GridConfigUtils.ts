import { GridDensity, GridDensityUtils, GridSize } from './GridDensityUtils';

export interface GridConfig extends GridSize {
  density: GridDensity;
}

export class GridConfigUtils {
  public static normalize(size: GridSize): GridSize {
    return GridDensityUtils.normalize(size);
  }

  public static density(size: GridSize): GridDensity {
    return GridDensityUtils.density(this.normalize(size));
  }

  public static getConfig(size: GridSize): GridConfig {
    const normalized = this.normalize(size);
    return { ...normalized, density: this.density(normalized) };
  }

  public static cssVariables(size: GridSize): Record<string, string | number> {
    const config = this.getConfig(size);
    const dimensions = Math.max(config.columns, config.rows);
    const gap = dimensions >= 7 ? 4 : dimensions >= 5 ? 6 : 8;
    const padding = dimensions >= 7 ? 4 : dimensions >= 5 ? 6 : 8;
    const radius = dimensions >= 7 ? 8 : 12;
    const titleSize = dimensions >= 9 ? 8 : dimensions >= 7 ? 9 : dimensions >= 5 ? 10 : 12;
    const bodySize = dimensions >= 7 ? 8 : dimensions >= 5 ? 9 : 11;

    return {
      '--grid-cols': config.columns,
      '--grid-rows': config.rows,
      '--grid-gap': `${gap}px`,
      '--tile-pad': `${padding}px`,
      '--tile-radius': `${radius}px`,
      '--tile-title-size': `${titleSize}px`,
      '--tile-body-size': `${bodySize}px`
    };
  }
}
