import { useCallback, useEffect, useState } from 'react';

declare global {
  interface Window {
    __TAURI__?: unknown;
    __TAURI_INTERNALS__?: unknown;
  }
}

export type WindowMode = 'flyout' | 'expanded';

export function useWindowControls() {
  const isDesktop = typeof window !== 'undefined' &&
    Boolean(window.__TAURI__ || window.__TAURI_INTERNALS__);
  const isBrowserSimulation = !isDesktop;
  const [isPinnedWindow, setIsPinnedWindow] = useState(false);
  const [mode, setMode] = useState<WindowMode>(() => isDesktop ? 'flyout' : 'expanded');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.desktop = isDesktop ? 'true' : 'false';
    document.documentElement.dataset.windowMode = mode;
  }, [isDesktop, mode]);

  const setPinned = useCallback(async (pinned: boolean) => {
    if (!isDesktop) {
      setIsPinnedWindow(pinned);
      return;
    }
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('set_pinned_window', { pinned });
    setIsPinnedWindow(pinned);
  }, [isDesktop]);

  const setWindowMode = useCallback(async (nextMode: WindowMode) => {
    if (isDesktop) {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('set_window_mode', { mode: nextMode });
    }
    setMode(nextMode);
    setIsVisible(true);
  }, [isDesktop]);

  const hideWindow = useCallback(async () => {
    if (!isDesktop) {
      setMode('flyout');
      setIsVisible(false);
      return;
    }
    const { getCurrentWindow } = await import('@tauri-apps/api/window');
    await getCurrentWindow().hide();
  }, [isDesktop]);

  const setSimulationVisible = useCallback((visible: boolean) => {
    if (!isDesktop) setIsVisible(visible);
  }, [isDesktop]);

  return {
    isDesktop,
    isBrowserSimulation,
    isPinnedWindow,
    mode,
    isVisible,
    setPinned,
    setWindowMode,
    hideWindow,
    setSimulationVisible
  };
}
