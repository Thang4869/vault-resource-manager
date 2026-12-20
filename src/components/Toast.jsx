import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Info,
  Pencil,
  Trash2,
  Undo2,
} from 'lucide-react';

const TOAST_VARIANTS = {
  success: { Icon: CheckCircle2, accent: '#6F8A68' },
  delete: { Icon: Trash2, accent: '#A65D4D' },
  update: { Icon: Pencil, accent: '#8A765B' },
  copy: { Icon: Copy, accent: '#71869A' },
  info: { Icon: Info, accent: '#71869A' },
  error: { Icon: AlertCircle, accent: '#B45B50' },
};

function ToastItem({ toast, onDismiss, onUndo, motionEnabled }) {
  const [remaining, setRemaining] = useState(toast.duration);
  const [exiting, setExiting] = useState(false);
  const motionEnabledRef = useRef(motionEnabled);
  const variant = TOAST_VARIANTS[toast.type] ?? TOAST_VARIANTS.info;
  const { Icon } = variant;

  useEffect(() => {
    motionEnabledRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    const startedAt = Date.now();
    let exitTimeout;

    const interval = window.setInterval(() => {
      const nextRemaining = Math.max(0, toast.duration - (Date.now() - startedAt));
      setRemaining(nextRemaining);

      if (nextRemaining === 0) {
        window.clearInterval(interval);
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
        if (!motionEnabledRef.current || prefersReducedMotion) {
          onDismiss(toast.id);
          return;
        }
        setExiting(true);
        exitTimeout = window.setTimeout(() => onDismiss(toast.id), 220);
      }
    }, 200);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(exitTimeout);
    };
  }, [toast.id, toast.duration, onDismiss]);

  return (
    <div
      className={`vault-toast-item ${exiting ? 'is-exiting' : ''} relative flex items-start gap-3 overflow-hidden rounded-2xl border p-3 shadow-lg backdrop-blur-2xl`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      style={{
        background: 'var(--glass-strong)',
        borderColor: 'var(--border-strong)',
        borderLeft: `3px solid ${variant.accent}`,
        '--toast-duration': `${toast.duration}ms`,
      }}
    >
      <span
        className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg"
        style={{ color: variant.accent, background: `${variant.accent}18` }}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold leading-5">{toast.message}</p>
        {(toast.undoItem || toast.undoItems?.length > 0) && (
          <button
            type="button"
            onClick={() => onUndo(toast.id)}
            className="mt-1 inline-flex items-center gap-1 rounded-md text-[11px] font-semibold underline-offset-2 hover:underline"
            style={{ color: 'var(--accent)' }}
            aria-label={`Hoàn tác: ${toast.message}`}
          >
            <Undo2 className="h-3 w-3" aria-hidden="true" />
            Hoàn tác
          </button>
        )}
      </div>

      <span
        className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] tabular-nums"
        style={{ color: 'var(--ink-2)', background: 'var(--card)' }}
        aria-hidden="true"
      >
        {Math.ceil(remaining / 1000)}s
      </span>

      <div
        className="vault-toast-progress absolute bottom-0 left-0 h-0.5 w-full"
        style={{ background: variant.accent }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function Toast({ toasts, onDismiss, onUndo, motionEnabled = true }) {
  if (!toasts.length) return null;

  return (
    <div
      className={`fixed bottom-14 right-4 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col-reverse gap-2 ${motionEnabled ? 'vault-motion-toast' : ''}`}
      role="region"
      aria-label="Thông báo"
    >
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
          onUndo={onUndo}
          motionEnabled={motionEnabled}
        />
      ))}
    </div>
  );
}
