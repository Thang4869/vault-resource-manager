import { useEffect } from 'react';
import { getCurrentWindow, LogicalPosition, LogicalSize } from '@tauri-apps/api/window';

declare global {
  interface Window {
    __TAURI_INTERNALS__?: unknown;
  }
}

const SIZE_KEY = 'vault_window_size';
const POSITION_KEY = 'vault_window_position';

export function useDesktopWindow(): void {
  useEffect(() => {
    if (!window.__TAURI_INTERNALS__) return;

    let disposed = false;
    let unlistenResized: (() => void) | undefined;
    let unlistenMoved: (() => void) | undefined;
    const appWindow = getCurrentWindow();

    const restoreWindow = async () => {
      try {
        const storedSize = localStorage.getItem(SIZE_KEY);
        if (storedSize) {
          const size = JSON.parse(storedSize) as { width: number; height: number };
          if (size.width >= 720 && size.height >= 560) {
            await appWindow.setSize(new LogicalSize(size.width, size.height));
          }
        }
        const storedPosition = localStorage.getItem(POSITION_KEY);
        if (storedPosition) {
          const position = JSON.parse(storedPosition) as { x: number; y: number };
          await appWindow.setPosition(new LogicalPosition(position.x, position.y));
        }
      } catch {
        localStorage.removeItem(SIZE_KEY);
        localStorage.removeItem(POSITION_KEY);
      }
    };

    void restoreWindow();

    void appWindow.onResized((event) => {
      if (disposed) return;
      const size = event.payload;
      localStorage.setItem(SIZE_KEY, JSON.stringify({
        width: size.width,
        height: size.height
      }));
    }).then((unlisten) => {
      unlistenResized = unlisten;
    });

    void appWindow.onMoved((event) => {
      if (disposed) return;
      const position = event.payload;
      localStorage.setItem(POSITION_KEY, JSON.stringify({
        x: position.x,
        y: position.y
      }));
    }).then((unlisten) => {
      unlistenMoved = unlisten;
    });

    return () => {
      disposed = true;
      unlistenResized?.();
      unlistenMoved?.();
    };
  }, []);
}
