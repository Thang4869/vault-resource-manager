import { X } from 'lucide-react';

interface DynamicPillProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  actionLabel?: string;
  onAction?: () => void | Promise<void>;
  onDismiss?: () => void;
  isExiting?: boolean;
}

export function DynamicPill({ message, type = 'success', actionLabel, onAction, onDismiss, isExiting = false }: DynamicPillProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`glass-panel vault-dynamic-pill fixed left-1/2 top-3 z-[60] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2 text-xs shadow-lg safe-pt ${isExiting ? 'vault-pill-exit' : 'vault-pill-enter'}`}
    >
      <span className={`vault-dynamic-dot vault-dynamic-dot--${type} h-2 w-2 shrink-0 rounded-full`} aria-hidden="true" />
      <span className="max-w-[65vw] truncate">{message}</span>
      {!isExiting && actionLabel && onAction && (
        <button type="button" onClick={() => void onAction()} className="paper-button shrink-0 rounded-full bg-[var(--vault-accent)] px-2.5 py-1 text-[11px] font-semibold text-white">
          {actionLabel}
        </button>
      )}
      {!isExiting && onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Đóng thông báo" className="paper-button shrink-0 rounded-full p-1 opacity-65 hover:bg-black/5 hover:opacity-100">
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
