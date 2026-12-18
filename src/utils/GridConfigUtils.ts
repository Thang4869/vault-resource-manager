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
    const gap = dimensions >= 8 ? 8 : dimensions >= 5 ? 10 : 14;
    const padding = dimensions >= 8 ? 8 : dimensions >= 5 ? 10 : 14;
    const radius = dimensions >= 8 ? 14 : 16;
    const titleSize = dimensions >= 9 ? 12 : dimensions >= 7 ? 13 : dimensions >= 5 ? 14 : 16;
    const bodySize = dimensions >= 7 ? 12 : 13;

    return {
      '--grid-cols': config.columns,
      '--grid-rows': config.rows,
      '--grid-template-cols': `repeat(${config.columns}, minmax(0, 1fr))`,
      '--grid-gap': `${gap}px`,
      '--tile-pad': `${padding}px`,
      '--tile-radius': `${radius}px`,
      '--tile-title-size': `${titleSize}px`,
      '--tile-body-size': `${bodySize}px`,
      '--tile-h': `max(88px, calc((100dvh - var(--vault-header-height, 184px) - (${config.rows} - 1) * var(--grid-gap)) / ${config.rows}))`
    };
  }
}
