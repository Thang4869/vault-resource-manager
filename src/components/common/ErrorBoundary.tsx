import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false, message: '' };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Đã xảy ra lỗi không mong muốn.' };
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--vault-paper)] p-6 text-[var(--vault-ink)]">
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--vault-accent-soft)] text-[var(--vault-accent)]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold text-[var(--vault-ink)]">Đã xảy ra sự cố giao diện</h2>
            <p className="mt-2 text-sm text-[var(--vault-muted)]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="paper-button mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--vault-accent)] px-4 py-2.5 text-sm font-medium text-white transition"
            >
              <RotateCcw className="h-4 w-4" />
              Tải lại VAULT
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
