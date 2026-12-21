import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Xác nhận',
  onCancel,
  onConfirm,
}) {
  const cancelButtonRef = useRef(null);
  const confirmButtonRef = useRef(null);
  const onCancelRef = useRef(onCancel);
  onCancelRef.current = onCancel;

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    cancelButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCancelRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const first = cancelButtonRef.current;
      const last = confirmButtonRef.current;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCancel();
          }}
        >
          <motion.section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="vault-confirm-title"
            aria-describedby="vault-confirm-description"
            className="vault-glass-surface-strong w-full max-w-sm rounded-2xl border p-4 shadow-2xl"
            style={{
              background: 'var(--glass-strong)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
              boxShadow: 'var(--shadow), inset 0 1px 0 var(--rim)',
            }}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ color: '#A65D4D', background: 'rgba(166,93,77,0.12)' }}>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="vault-confirm-title" className="text-sm font-bold">{title}</h2>
                <p id="vault-confirm-description" className="mt-1 text-xs leading-5" style={{ color: 'var(--ink-2)' }}>{description}</p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                ref={cancelButtonRef}
                type="button"
                onClick={onCancel}
                className="h-9 rounded-xl border px-3 text-xs font-medium transition hover:bg-black/5"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                Hủy
              </button>
              <button
                ref={confirmButtonRef}
                type="button"
                onClick={onConfirm}
                className="h-9 rounded-xl px-3 text-xs font-semibold transition active:scale-95"
                style={{ background: '#A65D4D', color: '#FFF9F3' }}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
