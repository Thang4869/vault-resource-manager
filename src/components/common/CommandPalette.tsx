import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Collection, VaultResource } from '../../domain/types';
import { ModalShell } from './ModalShell';
import { useModalCloseTransition } from '../../hooks/useModalCloseTransition';

interface CommandPaletteProps {
  open: boolean;
  resources: VaultResource[];
  collections: Collection[];
  onClose: () => void;
  onOpenResource: (resource: VaultResource) => void;
  onFilterCollection: (collectionId: string) => void;
  actions?: Array<{ id: string; label: string; hint?: string; run: () => void }>;
}

export function CommandPalette({
  open,
  resources,
  collections,
  onClose,
  onOpenResource,
  onFilterCollection,
  actions = []
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isClosing, requestClose } = useModalCloseTransition(onClose);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return resources.slice(0, 8);
    return resources.filter((resource) =>
      [resource.title, resource.description ?? '', ...resource.tags].join(' ').toLowerCase().includes(normalized)
    ).slice(0, 8);
  }, [query, resources]);

  const collectionResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return collections.filter((collection) => collection.name.toLowerCase().includes(normalized)).slice(0, 4);
  }, [collections, query]);

  const actionResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return actions.filter((action) => !normalized || `${action.label} ${action.hint ?? ''}`.toLowerCase().includes(normalized));
  }, [actions, query]);
  const itemCount = results.length + collectionResults.length + actionResults.length;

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
      } else if (activeIndex < actionResults.length + collectionResults.length) {
        const collection = collectionResults[activeIndex - actionResults.length];
        onFilterCollection(collection.id);
      } else {
        onOpenResource(results[activeIndex - actionResults.length - collectionResults.length]);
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
          aria-label="Tìm tài nguyên hoặc bộ sưu tập"
          placeholder="Tìm tài nguyên, bộ sưu tập..."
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
        {collectionResults.map((collection, index) => (
          <button key={collection.id} type="button"
            onClick={() => { onFilterCollection(collection.id); requestClose(); }}
            className={`w-full rounded-xl px-3 py-2.5 text-left text-sm ${activeIndex === actionResults.length + index ? 'bg-[#eee7da] text-[#594a36]' : 'text-[#756b5d] hover:bg-[#f5f1e8]'}`}>
            Bộ sưu tập · {collection.name}
          </button>
        ))}
        {results.map((resource, index) => {
          const absoluteIndex = actionResults.length + collectionResults.length + index;
          return (
            <button key={resource.id} type="button"
              onClick={() => { onOpenResource(resource); requestClose(); }}
              className={`w-full rounded-xl px-3 py-2.5 text-left ${activeIndex === absoluteIndex ? 'bg-[#eee7da] text-[#594a36]' : 'text-[#756b5d] hover:bg-[#f5f1e8]'}`}>
              <span className="block truncate text-sm font-medium">{resource.title}</span>
              <span className="mt-0.5 block truncate text-[11px] opacity-65">{resource.type} · {resource.tags.slice(0, 3).join(', ')}</span>
            </button>
          );
        })}
        {itemCount === 0 && <p className="px-3 py-8 text-center text-sm text-[#918675]">Không tìm thấy kết quả.</p>}
      </div>
    </ModalShell>
  );
}
