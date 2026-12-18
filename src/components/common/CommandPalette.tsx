import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { VaultResource } from '../../domain/types';
import { ModalShell } from './ModalShell';
import { useModalCloseTransition } from '../../hooks/useModalCloseTransition';

interface CommandPaletteProps {
  open: boolean;
  resources: VaultResource[];
  onClose: () => void;
  onCopyResource?: (resource: VaultResource) => void | Promise<void>;
  actions?: Array<{ id: string; label: string; hint?: string; run: () => void }>;
}

export function CommandPalette({
  open,
  resources,
  onClose,
  onCopyResource = () => undefined,
  actions = []
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isClosing, requestClose } = useModalCloseTransition(onClose);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const copyResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return resources.filter((resource) => resource.title.toLowerCase().includes(normalized)).slice(0, 4);
  }, [query, resources]);

  const actionResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return actions.filter((action) => !normalized || `${action.label} ${action.hint ?? ''}`.toLowerCase().includes(normalized));
  }, [actions, query]);
  const itemCount = actionResults.length + copyResults.length;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => itemCount === 0 ? 0 : (current + 1) % itemCount);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => itemCount === 0 ? 0 : (current - 1 + itemCount) % itemCount);
    } else if (event.key === 'Enter' && itemCount > 0) {
      event.preventDefault();
      if (activeIndex < actionResults.length) {
        actionResults[activeIndex].run();
      } else {
        void onCopyResource(copyResults[activeIndex - actionResults.length]);
      }
      requestClose();
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={requestClose}
      closing={isClosing}
      titleId="command-palette-title"
      panelClassName="w-full max-w-xl overflow-hidden rounded-t-[24px] border border-[#dcd3c3] bg-[#fffdf8]/95 shadow-2xl backdrop-blur-xl md:mb-[20vh] md:rounded-[24px]"
    >
      <h2 id="command-palette-title" className="sr-only">Tìm kiếm toàn ứng dụng</h2>
      <div className="flex items-center gap-3 border-b border-[#eee8dd] px-4 py-3">
        <Search className="h-5 w-5 text-[#918675]" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          aria-label="Tìm hành động hoặc tiêu đề tài nguyên"
          placeholder="Tìm hành động hoặc tài nguyên..."
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
        />
        <button type="button" onClick={requestClose} aria-label="Đóng tìm kiếm"
          className="rounded-lg p-2 text-[#918675] hover:bg-[#f1ece3]">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="max-h-[58vh] overflow-y-auto p-2">
        {actionResults.map((action, index) => (
          <button key={action.id} type="button" onClick={() => { action.run(); requestClose(); }}
            className={`w-full rounded-xl px-3 py-2.5 text-left text-sm ${activeIndex === index ? 'bg-[#eee7da] text-[#594a36]' : 'text-[#756b5d] hover:bg-[#f5f1e8]'}`}>
            <span className="block truncate">{action.label}</span>
            {action.hint && <span className="block truncate text-[11px] opacity-60">{action.hint}</span>}
          </button>
        ))}
        {copyResults.map((resource, index) => {
          const absoluteIndex = actionResults.length + index;
          return <button key={resource.id} type="button"
            onClick={() => { void onCopyResource(resource); requestClose(); }}
            className={activeIndex === absoluteIndex
              ? 'w-full rounded-xl bg-[var(--vault-accent-soft)] px-3 py-2.5 text-left text-[var(--vault-ink)]'
              : 'w-full rounded-xl px-3 py-2.5 text-left text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}>
            <span className="block truncate text-sm font-medium">Copy: {resource.title}</span>
            <span className="mt-0.5 block truncate text-[11px] opacity-65">Sao chép nội dung chính của tài nguyên</span>
          </button>;
        })}
        {itemCount === 0 && <p className="px-3 py-8 text-center text-sm text-[#918675]">Không tìm thấy kết quả.</p>}
      </div>
    </ModalShell>
  );
}
