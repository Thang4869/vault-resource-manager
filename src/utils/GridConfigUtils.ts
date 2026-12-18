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
    const gap = config.density === 'spacious' ? 10 : config.density === 'balanced' ? 7 : config.density === 'micro' ? 5 : 4;
    const padding = config.density === 'spacious' ? 12 : config.density === 'balanced' ? 8 : config.density === 'micro' ? 6 : 4;
    const radius = config.density === 'spacious' ? 16 : config.density === 'balanced' ? 13 : config.density === 'micro' ? 11 : 9;
    const titleSize = dimensions >= 9 ? 9 : dimensions >= 7 ? 10 : dimensions >= 5 ? 11 : 13;
    const bodySize = dimensions >= 9 ? 8 : dimensions >= 7 ? 9 : dimensions >= 5 ? 10 : 12;

    return {
      '--grid-cols': config.columns,
      '--grid-rows': config.rows,
      '--grid-template-cols': `repeat(${config.columns}, minmax(0, 1fr))`,
      '--grid-gap': `${gap}px`,
      '--tile-pad': `${padding}px`,
      '--tile-radius': `${radius}px`,
      '--tile-title-size': `${titleSize}px`,
      '--tile-body-size': `${bodySize}px`,
      '--tile-h': `max(68px, calc((100dvh - var(--vault-header-height, 136px) - (${config.rows} - 1) * var(--grid-gap)) / ${config.rows}))`
    };
  }
}
