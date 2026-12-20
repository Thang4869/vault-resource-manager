import React from 'react';
import { Undo2 } from 'lucide-react';

export default function Toast({ toast, undoStack, onUndo }) {
  if (!toast) return null;

  return (
    <div
      className="vault-toast-enter fixed bottom-14 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-lg backdrop-blur-2xl"
      role="status"
      aria-live="polite"
      style={{ background: 'var(--glass-strong)', borderColor: 'var(--border-strong)' }}
    >
      <span>{toast.message}</span>
      {toast.allowUndo && undoStack && (
        <button
          type="button"
          onClick={onUndo}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
          style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          <Undo2 className="h-3 w-3" />
          Hoàn tác
        </button>
      )}
    </div>
  );
}
