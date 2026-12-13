import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-5 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur-md transition-all ${
            t.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-950/90 text-emerald-100'
              : t.type === 'error'
              ? 'border-rose-500/30 bg-rose-950/90 text-rose-100'
              : 'border-indigo-500/30 bg-slate-900/95 text-slate-100'
          }`}
        >
          {t.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
          {t.type === 'error' && <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />}
          {t.type === 'info' && <Info className="h-4 w-4 shrink-0 text-indigo-400" />}
          <span className="flex-1 leading-snug">{t.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            className="text-slate-400 hover:text-white transition"
            aria-label="Đóng thông báo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
