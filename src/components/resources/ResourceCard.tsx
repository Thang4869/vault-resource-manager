import { Copy, CopyPlus, ExternalLink, Heart, MoreHorizontal, Pencil, Pin, Trash2 } from 'lucide-react';
import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Collection, VaultResource } from '../../domain/types';
import { ClipboardService } from '../../services/ClipboardService';
import { ColorUtils } from '../../utils/ColorUtils';

interface ResourceCardProps {
  resource: VaultResource; collection?: Collection;
  onToggleFavorite: (id: string) => void | Promise<unknown>; onTogglePin: (id: string) => void | Promise<unknown>;
  onEdit: (resource: VaultResource) => void; onDelete: (id: string) => void | Promise<void>;
  onTagClick: (tag: string) => void; onNotify: (msg: string, type?: 'success' | 'error') => void;
  onDuplicate?: (id: string) => void;
  selected?: boolean;
  onSelectionChange?: (id: string, selected: boolean) => void;
}

export function ResourceCard({
  resource,
  collection,
  onToggleFavorite,
  onTogglePin,
  onEdit,
  onDelete,
  onTagClick,
  onNotify,
  onDuplicate,
  selected = false,
  onSelectionChange
}: ResourceCardProps) {
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const [contextMenuPresent, setContextMenuPresent] = useState(false);
  const [contextMenuClosing, setContextMenuClosing] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState<{ x: number; y: number } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const contextMenuCloseTimeoutRef = useRef<number | null>(null);

  const closeContextMenu = useCallback((animate = true) => {
    if (contextMenuCloseTimeoutRef.current !== null) window.clearTimeout(contextMenuCloseTimeoutRef.current);
    if (!animate || (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)) {
      setContextMenuOpen(false);
      setContextMenuPresent(false);
      setContextMenuClosing(false);
      return;
    }
    setContextMenuClosing(true);
    contextMenuCloseTimeoutRef.current = window.setTimeout(() => {
      setContextMenuOpen(false);
      setContextMenuPresent(false);
      setContextMenuClosing(false);
      contextMenuCloseTimeoutRef.current = null;
    }, 140);
  }, []);

  const showContextMenu = (event: MouseEvent<HTMLElement>) => {
    if (contextMenuCloseTimeoutRef.current !== null) window.clearTimeout(contextMenuCloseTimeoutRef.current);
    const bounds = event.currentTarget.getBoundingClientRect();
    setContextMenuPosition({
      x: Math.max(8, Math.min(bounds.right - 160, window.innerWidth - 168)),
      y: Math.max(8, Math.min(bounds.bottom, window.innerHeight - 230))
    });
    setContextMenuOpen(true);
    setContextMenuPresent(true);
    setContextMenuClosing(false);
  };
  const [favoriteOverride, setFavoriteOverride] = useState<{ baseline: boolean; value: boolean } | null>(null);
  const [pinOverride, setPinOverride] = useState<{ baseline: boolean; value: boolean } | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const isFavorite = favoriteOverride?.baseline === resource.isFavorite ? favoriteOverride.value : resource.isFavorite;
  const isPinned = pinOverride?.baseline === resource.isPinned ? pinOverride.value : resource.isPinned;



  useEffect(() => {
    if (!contextMenuOpen) return;

    const getMenuItems = () => Array.from(
      contextMenuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []
    );
    getMenuItems()[0]?.focus();

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node &&
        !contextMenuRef.current?.contains(event.target)) {
        closeContextMenu(false);
      }
    };
    const handleMenuKeyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeContextMenu();
        window.requestAnimationFrame(() => menuTriggerRef.current?.focus());
        return;
      }

      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const items = getMenuItems();
      if (items.length === 0) return;
      event.preventDefault();
      const currentIndex = items.indexOf(document.activeElement as HTMLElement);
      const nextIndex = event.key === 'Home' ? 0
        : event.key === 'End' ? items.length - 1
        : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[nextIndex]?.focus();
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', handleMenuKeyboard);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', handleMenuKeyboard);
    };
  }, [contextMenuOpen, closeContextMenu]);

  useEffect(() => () => {
    if (contextMenuCloseTimeoutRef.current !== null) window.clearTimeout(contextMenuCloseTimeoutRef.current);
  }, []);

  const toggleFavorite = async () => {
    const next = !isFavorite;
    setFavoriteOverride({ baseline: resource.isFavorite, value: next });
    try {
      await onToggleFavorite(resource.id);
    } catch (error) {
      setFavoriteOverride(null);
      onNotify(error instanceof Error ? error.message : 'Không thể cập nhật yêu thích.', 'error');
    }
  };
  const togglePin = async () => {
    const next = !isPinned;
    setPinOverride({ baseline: resource.isPinned, value: next });
    try {
      await onTogglePin(resource.id);
    } catch (error) {
      setPinOverride(null);
      onNotify(error instanceof Error ? error.message : 'Không thể cập nhật ghim.', 'error');
    }
  };
  const deleteOptimistically = async () => {
    setIsRemoving(true);
    try {
      await onDelete(resource.id);
    } catch (error) {
      setIsRemoving(false);
      onNotify(error instanceof Error ? error.message : 'Không thể xóa tài nguyên.', 'error');
    }
  };

  const handleCopy = async (text: string, label: string) => {
    const ok = await ClipboardService.copyText(text);
    if (!ok) {
      onNotify(`Không thể sao chép ${label}.`, 'error');
      return;
    }
    onNotify(`Đã sao chép ${label}`);
  };

  const renderBody = () => {
    switch (resource.type) {
      case 'color': {
        const textColor = ColorUtils.getContrastTextColor(resource.hex);
        return <button type="button" onClick={() => handleCopy(resource.hex, resource.hex)}
          style={{ backgroundColor: resource.hex, color: textColor }}
          className="paper-button mt-1.5 flex min-h-0 w-full flex-1 flex-col items-center justify-center rounded-lg border border-[#5C4A34]/15 px-1">
          <span className="font-mono text-[11px] font-semibold tracking-wide">{resource.hex}</span>
          <span className="font-mono text-[9px] opacity-75">{resource.rgb}</span>
        </button>;
      }
      case 'link':
        return <div className="mt-1.5 flex min-h-0 flex-1 flex-col justify-between rounded-lg px-2 py-1.5" style={{ background: 'var(--vault-glass)' }}>
          <span className="truncate text-[10.5px] font-medium text-[var(--vault-accent)]">{resource.domain}</span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => handleCopy(resource.url, 'đường dẫn')}
              className="paper-button inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9.5px] text-[var(--vault-muted)] hover:bg-black/5">
              <Copy className="h-2.5 w-2.5" />Copy
            </button>
            <a href={resource.url} target="_blank" rel="noopener noreferrer"
              className="paper-button inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9.5px] text-[var(--vault-muted)] hover:bg-black/5">
              <ExternalLink className="h-2.5 w-2.5" />Mở
            </a>
          </div>
        </div>;
      case 'image':
        return <div className="mt-1.5 min-h-0 flex-1 overflow-hidden rounded-lg border border-[var(--vault-glass-border)]">
          <img src={resource.dataUrl} alt={resource.title} className="block h-full w-full object-cover" loading="lazy" />
        </div>;
      case 'text':
        return <div className="mt-1.5 flex min-h-0 flex-1 flex-col justify-between overflow-hidden">
          <p className="line-clamp-3 break-words text-[10.5px] leading-[1.38] text-[var(--vault-muted)]">{resource.content}</p>
          <button type="button" onClick={() => handleCopy(resource.content, 'văn bản')}
            className="paper-button mt-1 self-start text-[9.5px] font-medium text-[var(--vault-accent)] opacity-70 hover:opacity-100">Sao chép</button>
        </div>;
      case 'code':
        return <div className="relative mt-1.5 min-h-0 flex-1 overflow-hidden rounded-lg p-1.5" style={{ background: 'var(--code-bg, #29251f)' }}>
          <pre className="overflow-hidden whitespace-pre-wrap break-words font-mono text-[9.5px] leading-[1.32] text-[var(--code-ink, #eee4d4)]"><code>{resource.code}</code></pre>
          <button type="button" onClick={() => handleCopy(resource.code, 'đoạn mã')}
            className="paper-button absolute right-1 top-1 rounded px-1.5 py-0.5 font-mono text-[8.5px] text-white" style={{ background: 'rgba(255,255,255,.15)' }}>cp</button>
        </div>;
    }
  };

  return <>
    <article
    onContextMenu={(event) => {
      event.preventDefault();
      showContextMenu(event);
    }}
    data-resource-type={resource.type}
    className={`vault-resource-item vault-resource-item--${resource.type} paper-card group relative flex h-full min-h-0 flex-col overflow-hidden rounded-[14px] border p-2 sm:p-2.5 transition-[transform,opacity] ${isRemoving ? 'pointer-events-none scale-[.985] opacity-0' : ''} ${isPinned ? 'is-pinned' : ''}`}
    >
    <div className="vault-card-actions absolute bottom-1 right-1 top-auto z-10 flex items-center gap-0.5 rounded-lg border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-0.5 shadow-sm backdrop-blur-xl opacity-0 pointer-events-none transition-[opacity,transform] group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto">
      <button type="button" onClick={() => void togglePin()} className="paper-button rounded-full p-1.5" title={isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'} aria-label={isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'}>
        <Pin className={`h-3.5 w-3.5 ${isPinned ? 'fill-current' : ''}`} />
      </button>
      <button type="button" onClick={() => void toggleFavorite()} className="paper-button rounded-full p-1.5" title={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} aria-label={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}>
        <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
      </button>
      <button type="button" onClick={() => onEdit(resource)} className="paper-button rounded-full p-1.5" title="Chỉnh sửa" aria-label="Chỉnh sửa"><Pencil className="h-3.5 w-3.5" /></button>
      <button type="button" onClick={() => void deleteOptimistically()} className="paper-button rounded-full p-1.5" title="Xóa" aria-label="Xóa"><Trash2 className="h-3.5 w-3.5" /></button>
    </div>
    <button ref={menuTriggerRef} type="button" onClick={showContextMenu}
      aria-label="Thao tác" aria-haspopup="menu" aria-expanded={contextMenuOpen}
      className="vault-card-menu-trigger paper-button absolute right-1 top-1 z-20 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-ink)] shadow-sm"
      title="Thao tác"><MoreHorizontal className="h-4 w-4" /></button>
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-1.5 pr-7">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {onSelectionChange && <input type="checkbox" checked={selected}
            onChange={(event) => onSelectionChange(resource.id, event.currentTarget.checked)}
            aria-label={`${selected ? 'Bỏ chọn' : 'Chọn'} ${resource.title}`}
            className="vault-card-select h-3 w-3 shrink-0 rounded border-[#b9ad99] accent-[#76634b]" />}
          {collection && <span className="vault-collection-dot h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: collection.color }} title={collection.name} aria-label={collection.name} />}
          <h3 className="vault-card-title min-w-0 flex-1 truncate text-[11px] font-semibold leading-tight" title={resource.title}>{resource.title}</h3>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {isPinned && <Pin className="h-2.5 w-2.5 text-[#8C724D] dark:text-[#CEB388]" aria-label="Đã ghim" />}
          {isFavorite && <Heart className="h-2.5 w-2.5 fill-current text-[#8F6558] dark:text-[#CCA295]" aria-label="Yêu thích" />}
        </div>
      </div>
      <div className={`vault-card-body vault-card-body--${resource.type} min-w-0 flex-1 overflow-hidden`}>{renderBody()}</div>
      {resource.tags.length > 0 && <div className="vault-card-tags mt-1 flex min-w-0 flex-wrap gap-1">
        {resource.tags.slice(0, 3).map((tag) => <button key={tag} type="button" onClick={() => onTagClick(tag)}
          className="paper-button max-w-full truncate rounded-md bg-white/40 px-1.5 py-0.5 text-[9px] opacity-70 hover:bg-white/70 hover:opacity-100">#{tag}</button>)}
        {resource.tags.length > 3 && <span className="px-1 py-0.5 text-[9px] opacity-55">+{resource.tags.length - 3}</span>}
      </div>}
    </div>
    </article>
    {contextMenuPresent && contextMenuPosition && createPortal(
      <div ref={contextMenuRef} className={`glass-panel fixed z-[100] w-40 rounded-xl p-1.5 shadow-xl ${contextMenuClosing ? "vault-resource-menu--exiting" : ""}`}
        style={{ left: contextMenuPosition.x, top: contextMenuPosition.y }}
        role="menu" aria-label={`Thao tác cho ${resource.title}`}>
        {onDuplicate && <button type="button" role="menuitem" onClick={() => { onDuplicate(resource.id); closeContextMenu(); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs"><CopyPlus className="h-3.5 w-3.5" />Nhân đôi</button>}
        <button type="button" role="menuitem" onClick={() => { void toggleFavorite(); closeContextMenu(); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs"><Heart className="h-3.5 w-3.5" />{isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}</button>
        <button type="button" role="menuitem" onClick={() => { void togglePin(); closeContextMenu(); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs"><Pin className="h-3.5 w-3.5" />{isPinned ? 'Bỏ ghim' : 'Ghim'}</button>
        <button type="button" role="menuitem" onClick={() => { onEdit(resource); closeContextMenu(); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs"><Pencil className="h-3.5 w-3.5" />Chỉnh sửa</button>
        <button type="button" role="menuitem" onClick={() => { void deleteOptimistically(); closeContextMenu(); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs"><Trash2 className="h-3.5 w-3.5" />Xóa</button>
      </div>,
      document.body
    )}
  </>;
}
