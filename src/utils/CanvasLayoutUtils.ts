export interface CanvasPosition {
  x: number;
  y: number;
}

export class CanvasLayoutUtils {
  private static readonly GRID_SIZE = 16;
  private static readonly ITEM_WIDTH = 296;
  private static readonly ITEM_HEIGHT = 460;
  private static readonly ROW_STEP = 480;

  static getDefaultPosition(index: number): CanvasPosition {
    const safeIndex = Math.max(0, index);
    return {
      x: 16 + (safeIndex % 3) * 315,
      y: 16 + Math.floor(safeIndex / 3) * this.ROW_STEP
    };
  }

  static findAvailablePosition(
    requested: CanvasPosition,
    occupied: CanvasPosition[],
    maxX: number
  ): CanvasPosition {
    const snap = (value: number) => Math.round(value / this.GRID_SIZE) * this.GRID_SIZE;
    const candidate = {
      x: Math.max(0, Math.min(snap(requested.x), Math.max(0, maxX))),
      y: Math.max(0, snap(requested.y))
    };
    const overlaps = () => occupied.some((other) =>
      candidate.x < other.x + this.ITEM_WIDTH &&
      candidate.x + this.ITEM_WIDTH > other.x &&
      candidate.y < other.y + this.ITEM_HEIGHT &&
      candidate.y + this.ITEM_HEIGHT > other.y
    );

    let attempts = 0;
    while (overlaps() && attempts <= occupied.length * 2) {
      candidate.y += this.ROW_STEP;
      attempts += 1;
    }
    return candidate;
  }
}
