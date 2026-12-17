import { Check, Code2, Copy, CopyPlus, ExternalLink, FileText, Heart, Image as ImageIcon, Link2, MoreVertical, Palette, Pencil, Pin, Trash2 } from 'lucide-react';
import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Collection, VaultResource } from '../../domain/types';
import { ClipboardService } from '../../services/ClipboardService';
import { ColorUtils } from '../../utils/ColorUtils';
import { getPaperTone } from '../../constants/paperTones';

interface ResourceCardProps {
  resource: VaultResource; collection?: Collection;
  onToggleFavorite: (id: string) => void | Promise<unknown>; onTogglePin: (id: string) => void | Promise<unknown>;
  onEdit: (resource: VaultResource) => void; onDelete: (id: string) => void | Promise<void>;
  onTagClick: (tag: string) => void; onNotify: (msg: string, type?: 'success' | 'error') => void;
  onDuplicate?: (id: string) => void;
  selected?: boolean;
  onSelectionChange?: (id: string, selected: boolean) => void;
}

const TYPE_META = {
  link: { label: 'Liên kết', icon: Link2, color: 'var(--vault-card-link)' },
  image: { label: 'Hình ảnh', icon: ImageIcon, color: 'var(--vault-card-image)' },
  color: { label: 'Màu sắc', icon: Palette, color: 'var(--vault-card-color)' },
  text: { label: 'Ghi chú', icon: FileText, color: 'var(--vault-card-text)' },
  code: { label: 'Đoạn mã', icon: Code2, color: 'var(--vault-card-code)' }
};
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
  const [copied, setCopied] = useState(false);
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const [contextMenuPresent, setContextMenuPresent] = useState(false);
  const [contextMenuClosing, setContextMenuClosing] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState<{ x: number; y: number } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const contextMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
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
  const tone = getPaperTone(resource.paperTone);
  const typeMeta = TYPE_META[resource.type];
  const TypeIcon = typeMeta.icon;



  useEffect(() => {
    if (!contextMenuOpen) return;

    const getMenuItems = () => Array.from(
      contextMenuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []
    );
    getMenuItems()[0]?.focus();

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node &&
        !contextMenuRef.current?.contains(event.target) &&
        !contextMenuTriggerRef.current?.contains(event.target)) {
        closeContextMenu(false);
      }
    };
    const handleMenuKeyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeContextMenu();
        contextMenuTriggerRef.current?.focus();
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
    setCopied(true);
    onNotify(`Đã sao chép ${label}`);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const renderBody = () => {
    switch (resource.type) {
      case 'link':
        return <div className="mt-4 flex min-w-0 items-center justify-between gap-3 rounded-xl border border-black/5 bg-white/35 p-3">
          <div className="min-w-0"><p className="truncate text-xs font-semibold">{resource.domain}</p><p className="mt-0.5 truncate text-[11px] opacity-65">{resource.url}</p></div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => handleCopy(resource.url, 'đường dẫn')} className="paper-button rounded-lg p-2 opacity-65 hover:bg-white/60 hover:opacity-100" title="Sao chép URL" aria-label="Sao chép URL">{copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}</button>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="paper-button rounded-lg p-2 opacity-65 hover:bg-white/60 hover:opacity-100" title="Mở liên kết" aria-label="Mở liên kết"><ExternalLink className="h-4 w-4" /></a>
          </div>
        </div>;
      case 'image':
        return <div className="mt-4 overflow-hidden rounded-xl border border-black/5 bg-white/35"><img src={resource.dataUrl} alt={resource.title} className="h-44 w-full object-cover" loading="lazy" /></div>;
      case 'color': {
        const textColor = ColorUtils.getContrastTextColor(resource.hex);
        return <div className="mt-4 space-y-2">
          <button type="button" onClick={() => handleCopy(resource.hex, resource.hex)} style={{ backgroundColor: resource.hex, color: textColor }} className="paper-button flex h-24 w-full flex-col items-center justify-center rounded-xl shadow-inner" title="Nhấn để sao chép HEX">
            <span className="font-mono text-base font-semibold tracking-wider">{resource.hex}</span><span className="mt-1 text-[11px] opacity-75">Chạm để sao chép màu</span>
          </button>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button type="button" onClick={() => handleCopy(resource.rgb, 'RGB')} className="rounded-lg bg-white/40 px-2.5 py-2 font-mono opacity-75 hover:opacity-100">{resource.rgb}</button>
            <button type="button" onClick={() => handleCopy(resource.hsl, 'HSL')} className="rounded-lg bg-white/40 px-2.5 py-2 font-mono opacity-75 hover:opacity-100">{resource.hsl}</button>
          </div>
        </div>;
      }
      case 'text':
        return <div className="mt-4 rounded-xl border border-black/5 bg-white/35 p-3.5">
          <p className="line-clamp-5 whitespace-pre-line text-[13px] leading-6">{resource.content}</p>
          <div className="mt-2 flex justify-end"><button type="button" onClick={() => handleCopy(resource.content, 'văn bản')} className="paper-button inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] opacity-65 hover:bg-white/60 hover:opacity-100"><Copy className="h-3 w-3" /> Sao chép</button></div>
        </div>;
      case 'code':
        return <div className="mt-4 rounded-xl border border-black/10 bg-[#f4f0e8] p-3">
          <pre className="max-h-32 overflow-x-auto whitespace-pre-wrap break-words text-[11px] leading-5 text-[#514b42]"><code>{resource.code}</code></pre>
          <button type="button" onClick={() => handleCopy(resource.code, 'đoạn mã')} className="paper-button mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white/65 px-2.5 py-1.5 text-[11px] text-[#655b4d] hover:bg-white">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} Sao chép mã</button>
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
    className={`vault-resource-item vault-resource-item--${resource.type} paper-card group relative flex min-h-[250px] flex-col overflow-visible rounded-[20px] border p-4 sm:p-5 transition-[transform,opacity] ${isRemoving ? 'pointer-events-none scale-[.985] opacity-0' : ''} ${isPinned ? 'ring-2 ring-[#b99d6d]/35' : ''}`}
    style={{ backgroundColor: tone.color, borderColor: tone.border }}>
    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-black/[0.035]" />
    <div className="vault-card-actions absolute right-3 top-12 z-10 flex items-center gap-1 rounded-full border border-[var(--vault-line)] bg-[var(--vault-glass)] p-1 shadow-sm backdrop-blur-xl">
      <button type="button" onClick={() => void togglePin()} className="paper-button rounded-full p-1.5" title={isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'} aria-label={isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'}>
        <Pin className={`h-3.5 w-3.5 ${isPinned ? 'fill-current' : ''}`} />
      </button>
      <button type="button" onClick={() => void toggleFavorite()} className="paper-button rounded-full p-1.5" title={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} aria-label={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}>
        <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
      </button>
      {onDuplicate && <button type="button" onClick={() => onDuplicate(resource.id)} className="paper-button rounded-full p-1.5" title="Nhân đôi" aria-label="Nhân đôi"><CopyPlus className="h-3.5 w-3.5" /></button>}
      <button type="button" onClick={() => onEdit(resource)} className="paper-button rounded-full p-1.5" title="Chỉnh sửa" aria-label="Chỉnh sửa"><Pencil className="h-3.5 w-3.5" /></button>
      <button type="button" onClick={() => void deleteOptimistically()} className="paper-button rounded-full p-1.5" title="Xóa" aria-label="Xóa"><Trash2 className="h-3.5 w-3.5" /></button>
    </div>
    <div className="relative">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {onSelectionChange && (
            <input
              type="checkbox"
              checked={selected}
              onChange={(event) => onSelectionChange(resource.id, event.currentTarget.checked)}
              aria-label={`${selected ? 'Bỏ chọn' : 'Chọn'} ${resource.title}`}
              className="h-4 w-4 shrink-0 rounded border-[#b9ad99] accent-[#76634b]"
            />
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/45 px-2.5 py-1 text-[10px] font-semibold tracking-wide" style={{ color: typeMeta.color }}><TypeIcon className="h-3 w-3" />{resource.type === 'code' ? resource.language : typeMeta.label}</span>
          {collection && <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/40 px-2.5 py-1 text-[10px] opacity-80"><span className="vault-collection-dot h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: collection.color }} /><span className="truncate">{collection.name}</span></span>}
        </div>
        <button ref={contextMenuTriggerRef} type="button" onClick={(event) => {
          if (contextMenuOpen && !contextMenuClosing) closeContextMenu();
          else showContextMenu(event);
        }}
          className="paper-button rounded-lg p-2 opacity-70 hover:bg-white/55" title="Thao tác" aria-label="Thao tác" aria-haspopup="menu" aria-expanded={contextMenuOpen && !contextMenuClosing}>
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>
      <h3 className="vault-card-title mt-3 min-w-0 break-words font-serif text-[17px] font-semibold leading-snug tracking-tight">{resource.title}</h3>
      {resource.description && <p className="vault-card-description mt-1.5 line-clamp-2 text-xs leading-5 opacity-70">{resource.description}</p>}
      <div className={`vault-card-body vault-card-body--${resource.type} min-w-0 overflow-hidden`}>{renderBody()}</div>
      {resource.tags.length > 0 && <div className="vault-card-tags mt-3 flex min-w-0 flex-wrap gap-1.5">
        {resource.tags.slice(0, 3).map((tag) => <button key={tag} type="button" onClick={() => onTagClick(tag)} className="paper-button max-w-full truncate rounded-md bg-white/40 px-2 py-1 text-[10px] opacity-75 hover:bg-white/70 hover:opacity-100">#{tag}</button>)}
        {resource.tags.length > 3 && <span className="px-1 py-1 text-[10px] opacity-55">+{resource.tags.length - 3}</span>}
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
