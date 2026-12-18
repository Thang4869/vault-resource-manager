import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../../shared/types/toast';

export type { ToastMessage } from '../../shared/types/toast';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const TOAST_STYLES = {
  success: { container: 'border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-ink)]', icon: 'text-[var(--vault-accent)]' },
  error: { container: 'border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-ink)]', icon: 'text-[var(--vault-accent)]' },
  info: { container: 'border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-ink)]', icon: 'text-[var(--vault-accent)]' }
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div aria-live="polite" aria-relevant="additions" className="fixed bottom-24 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 md:bottom-5">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];
        const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;
        return (
          <div key={toast.id} role={toast.type === 'error' ? 'alert' : 'status'}
            className={`vault-toast flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg backdrop-blur-md ${style.container}`}>
            <Icon className={`h-4 w-4 shrink-0 ${style.icon}`} />
            <span className="min-w-0 flex-1 leading-snug">{toast.message}</span>
            {toast.actionLabel && toast.onAction && (
              <button type="button" onClick={() => void toast.onAction?.()}
                className="paper-button shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold underline underline-offset-2 hover:bg-black/5">
                {toast.actionLabel}
              </button>
            )}
            <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Đóng thông báo"
              className="paper-button rounded-lg p-1 opacity-60 hover:bg-black/5 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
