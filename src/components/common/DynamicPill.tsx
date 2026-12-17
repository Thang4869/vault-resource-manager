import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface DynamicPillProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void | Promise<void>;
  onDismiss?: () => void;
}

const EXIT_DURATION_MS = 160;

export function DynamicPill({ message, actionLabel, onAction, onDismiss }: DynamicPillProps) {
  const [displayedMessage, setDisplayedMessage] = useState(message);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (message) {
      setDisplayedMessage(message);
      setIsExiting(false);
      return;
    }
    if (!displayedMessage) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedMessage('');
      setIsExiting(false);
      return;
    }

    setIsExiting(true);
    const timeoutId = window.setTimeout(() => {
      setDisplayedMessage('');
      setIsExiting(false);
    }, EXIT_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [message, displayedMessage]);

  if (!displayedMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`glass-panel vault-dynamic-pill fixed left-1/2 top-3 z-[60] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2 text-xs shadow-lg safe-pt ${isExiting ? 'vault-pill-exit' : 'vault-pill-enter'}`}
    >
      <span className="max-w-[65vw] truncate">{displayedMessage}</span>
      {!isExiting && actionLabel && onAction && (
        <button type="button" onClick={() => void onAction()} className="shrink-0 font-semibold underline underline-offset-2">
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
