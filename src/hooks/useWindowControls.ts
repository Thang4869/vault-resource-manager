import { useCallback, useEffect, useState } from 'react';

declare global {
  interface Window {
    __TAURI_INTERNALS__?: unknown;
  }
}

export type WindowMode = 'flyout' | 'expanded';

export function useWindowControls() {
  const isDesktop = typeof window !== 'undefined' && Boolean(window.__TAURI_INTERNALS__);
  const [isPinnedWindow, setIsPinnedWindow] = useState(false);
  const [mode, setMode] = useState<WindowMode>('flyout');

  useEffect(() => {
    document.documentElement.dataset.desktop = isDesktop ? 'true' : 'false';
  }, [isDesktop]);

  const setPinned = useCallback(async (pinned: boolean) => {
    if (!window.__TAURI_INTERNALS__) return;
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('set_pinned_window', { pinned });
    setIsPinnedWindow(pinned);
  }, []);

  const setWindowMode = useCallback(async (nextMode: WindowMode) => {
    if (!window.__TAURI_INTERNALS__) return;
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('set_window_mode', { mode: nextMode });
    setMode(nextMode);
  }, []);

  const hideWindow = useCallback(async () => {
    if (!window.__TAURI_INTERNALS__) return;
    const { getCurrentWindow } = await import('@tauri-apps/api/window');
    await getCurrentWindow().hide();
  }, []);

  return { isDesktop, isPinnedWindow, mode, setPinned, setWindowMode, hideWindow };
}
