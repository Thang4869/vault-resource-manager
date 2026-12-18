import { AppWindow, BatteryFull, ChevronUp, Volume2, Wifi } from 'lucide-react';
import { createPortal } from 'react-dom';

interface FlyoutSimulationProps {
  enabled: boolean;
  visible: boolean;
  onToggleVisibility: () => void;
  onExpand: () => void;
}

export function FlyoutSimulation({ enabled, visible, onToggleVisibility, onExpand }: FlyoutSimulationProps) {
  if (!enabled) return null;

  return createPortal(
    <>
      {visible && (
        <button
          type="button"
          className="vault-flyout-backdrop fixed inset-0 z-40"
          onClick={onToggleVisibility}
          aria-label="Ẩn Flyout mô phỏng"
        />
      )}
      {!visible && (
        <div className="vault-flyout-hint fixed inset-x-4 bottom-20 z-40 flex flex-col items-center gap-2 text-center">
          <p>Flyout Simulation · VAULT đang ẩn</p>
          <button type="button" className="paper-button rounded-full px-3 py-1.5" onClick={onExpand}>
            Mở Workspace
          </button>
        </div>
      )}
      <div className="vault-simulation-taskbar fixed inset-x-0 bottom-0 z-[80] flex h-11 items-center gap-2 px-3">
        <button type="button" className="vault-taskbar-icon" aria-label="Hiện hoặc ẩn VAULT" onClick={onToggleVisibility}>
          <AppWindow className="h-4 w-4" />
        </button>
        <button type="button" className="vault-taskbar-app" aria-pressed={visible} onClick={onToggleVisibility}>
          VAULT
        </button>
        <div className="ml-auto flex items-center gap-2 pr-1 text-[10px]" aria-label="Khay hệ thống mô phỏng">
          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          <Wifi className="h-3.5 w-3.5" />
          <Volume2 className="h-3.5 w-3.5" />
          <BatteryFull className="h-4 w-4" />
          <span className="ml-1 leading-tight">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </>,
    document.body
  );
}
