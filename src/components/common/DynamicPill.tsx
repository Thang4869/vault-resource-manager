interface DynamicPillProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void | Promise<void>;
}

export function DynamicPill({ message, actionLabel, onAction }: DynamicPillProps) {
  if (!message) return null;
  return <div role="status" aria-live="polite" className="glass-panel vault-pill-enter fixed left-1/2 top-3 z-[60] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2 text-xs shadow-lg safe-pt">
    <span className="max-w-[65vw] truncate">{message}</span>
    {actionLabel && onAction && <button type="button" onClick={() => void onAction()} className="shrink-0 font-semibold underline underline-offset-2">{actionLabel}</button>}
  </div>;
}
