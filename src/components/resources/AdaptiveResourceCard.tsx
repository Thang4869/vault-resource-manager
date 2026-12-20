import { Copy, CopyPlus, ExternalLink, Heart, MoreHorizontal, Pencil, Pin, Trash2 } from 'lucide-react';
import { MouseEvent, useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { getPaperTone } from '../../constants/paperTones';
import { Collection, VaultResource } from '../../domain/types';
import { ClipboardService } from '../../services/ClipboardService';
import { ColorUtils } from '../../utils/ColorUtils';
import type { CardLayoutRule } from '../../constants/cardLayoutRules';
import type { CardSizing } from '../../utils/cardSizing';

interface AdaptiveResourceCardProps {
  resource: VaultResource; collection?: Collection; rule: CardLayoutRule; sizing?: CardSizing;
  onToggleFavorite: (id: string) => void | Promise<unknown>; onTogglePin: (id: string) => void | Promise<unknown>;
  onEdit: (resource: VaultResource) => void; onDelete: (id: string) => void | Promise<void>;
  onTagClick: (tag: string) => void; onNotify: (msg: string, type?: 'success' | 'error') => void;
  onDuplicate?: (id: string) => void;
  selected?: boolean;
  onSelectionChange?: (id: string, selected: boolean) => void;
}

const formatBytes = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export function AdaptiveResourceCard({
  resource,
  collection,
  rule,
  sizing,
  onToggleFavorite,
  onTogglePin,
  onEdit,
  onDelete,
  onTagClick,
  onNotify,
  onDuplicate,
  selected = false,
  onSelectionChange
}: AdaptiveResourceCardProps) {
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
  const paperTone = getPaperTone(resource.paperTone);
  const paperStyle = {
    '--resource-paper': paperTone.color,
    '--resource-ink': paperTone.ink,
    '--resource-border': paperTone.border
  } as CSSProperties;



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
        const colorMode=rule?.colorMode??'full';
        return <button type="button" onClick={()=>rule?.tier==='micro'?onEdit(resource):handleCopy(resource.hex,resource.hex)}
          style={{backgroundColor:resource.hex,color:textColor}} aria-label={rule?.tier==='micro'?`Mở chi tiết màu ${resource.hex}`:`Sao chép màu ${resource.hex}`} title={resource.hex}
          className={`vault-card-color vault-card-color--${colorMode} paper-button flex w-full items-center justify-center text-center`}>
          {colorMode==='full'&&<><span className="font-mono text-sm font-semibold tracking-wide">{resource.hex}</span><span className="mt-1 font-mono text-xs opacity-85">{resource.rgb}</span><span className="mt-0.5 font-mono text-xs opacity-75">{resource.hsl}</span></>}
          {colorMode==='swatch-hex'&&<span className="font-mono text-xs font-semibold tracking-wide">{resource.hex}</span>}
          {colorMode==='swatch-title'&&<span className="vault-card-color-label text-[10px] font-semibold">{resource.title}</span>}
        </button>;
      }
      case 'link':
        return <div className="vault-card-link rounded-xl border border-[var(--vault-line)] p-3">
          <span className="vault-card-domain block min-w-0 break-words text-sm font-semibold text-[var(--vault-accent)]">{resource.domain}</span>
          <a href={resource.url} target="_blank" rel="noopener noreferrer"
            className="vault-card-url mt-1 block break-all text-xs leading-relaxed text-[var(--vault-muted)]">{resource.url}</a>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => handleCopy(resource.url, 'đường dẫn')}
              className="paper-button inline-flex items-center gap-1.5 rounded-lg border border-[var(--vault-line)] px-2.5 py-1.5 text-xs font-medium text-[var(--vault-ink)] hover:bg-[var(--vault-accent-soft)]">
              <Copy className="h-3.5 w-3.5" />Sao chép
            </button>
            <a href={resource.url} target="_blank" rel="noopener noreferrer"
              className="paper-button inline-flex items-center gap-1.5 rounded-lg border border-[var(--vault-line)] px-2.5 py-1.5 text-xs font-medium text-[var(--vault-ink)] hover:bg-[var(--vault-accent-soft)]">
              <ExternalLink className="h-3.5 w-3.5" />Mở liên kết
            </a>
          </div>
        </div>;
      case 'image':
        return <figure className="vault-card-image overflow-hidden rounded-xl border border-[var(--vault-line)]">
          <div className="vault-card-image-frame overflow-hidden bg-[var(--vault-glass)]" style={{ aspectRatio: rule.imageAspect }}>
            <img src={resource.dataUrl} alt={resource.title} className="block h-full w-full object-cover" loading="lazy" />
          </div>
          <figcaption className="flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--vault-line)] px-3 py-2 text-xs text-[var(--vault-muted)]">
            <span>{resource.mimeType}</span>
            {resource.width && resource.height && <span>{resource.width} × {resource.height} px</span>}
            <span>{formatBytes(resource.sizeBytes)}</span>
          </figcaption>
        </figure>;
      case 'text':
        return <div className="vault-card-text">
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--vault-ink)]">{resource.content}</p>
          <button type="button" onClick={() => handleCopy(resource.content, 'văn bản')}
            className="paper-button mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--vault-line)] px-2.5 py-1.5 text-xs font-medium text-[var(--vault-accent)] hover:bg-[var(--vault-accent-soft)]">
            <Copy className="h-3.5 w-3.5" />Sao chép nội dung
          </button>
        </div>;
      case 'code':
        return <div className="vault-card-code rounded-xl border border-[var(--vault-line)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#29251f] px-3 py-2">
            <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-xs text-[#eee4d4]">{resource.language}</span>
            <button type="button" onClick={() => handleCopy(resource.code, 'đoạn mã')}
              className="paper-button inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/20">
              <Copy className="h-3.5 w-3.5" />Sao chép code
            </button>
          </div>
          <pre className="whitespace-pre-wrap break-words px-3 py-3 font-mono text-xs leading-relaxed text-[#eee4d4]"><code>{resource.code}</code></pre>
        </div>;
    }
  };

  if (sizing?.asCompactPill) {
    const pillDetail = resource.type === 'color' ? resource.hex : resource.type === 'link' ? resource.url : resource.type === 'text' ? resource.content : resource.title;
    return <article data-resource-id={resource.id} data-resource-type={resource.type} data-card-tier={rule.tier}
      data-card-size="xs" data-color-mode={rule.colorMode} title={resource.title}
      className={`vault-resource-item vault-resource-item--${resource.type} vault-resource-item--pill h-fit w-fit max-w-[260px] overflow-hidden`}>
      <h3 className="sr-only"><button type="button" onClick={() => onEdit(resource)}>{resource.title}</button></h3>
      <div className={`vault-resource-pill-wrap inline-flex h-8 max-w-[260px] items-center gap-1 rounded-full border px-2 ${selected ? 'is-selected' : ''}`}>
        {onSelectionChange && <input type="checkbox" checked={selected} aria-label={`Chọn ${resource.title}`}
          onChange={(event) => onSelectionChange(resource.id, event.currentTarget.checked)}
          className="h-3.5 w-3.5 shrink-0 accent-[#76634b]" />}
        <button type="button" title={`${resource.title} — ${pillDetail}`} onClick={() => onEdit(resource)}
          className="vault-card-title-open vault-resource-pill paper-button inline-flex h-full min-w-0 max-w-[240px] items-center gap-2 overflow-hidden rounded-full border-0 px-1 text-xs font-medium">
          {resource.type === 'color' && <span className="h-3 w-3 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: resource.hex }} />}
          <span className="truncate">{resource.title}</span>
        </button>
      </div>
    </article>;
  }

  return <>
    <article
    onContextMenu={(event) => {
      event.preventDefault();
      showContextMenu(event);
    }}
    data-resource-type={resource.type}
    data-resource-id={resource.id}
    data-card-tier={rule?.tier}
    data-color-mode={rule?.colorMode}
    data-image-aspect={rule?.imageAspect}
    data-action-buttons={rule?.showActionButtons}
    style={paperStyle}
    data-card-size={sizing?.size ?? 'md'}
    title={resource.title}
    className={`vault-resource-item vault-resource-item--${resource.type} paper-card group relative flex h-fit w-full overflow-hidden flex-col rounded-2xl border p-[var(--tile-pad,12px)] transition-[transform,opacity] ${rule.tier === 'micro' && resource.type === 'color' ? 'vault-resource-item--swatch-only' : ''} ${isRemoving ? 'pointer-events-none scale-[.985] opacity-0' : ''} ${isPinned ? 'is-pinned' : ''}`}
    >
    {rule?.showActionButtons !== 'none' && <div className="vault-card-action-pill absolute right-1.5 top-1.5 z-20 inline-flex items-center gap-0.5 rounded-full border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-0.5 shadow-sm">
      <button type="button" title="Sao chép" aria-label="Sao chép" onClick={() => void handleCopy(resource.type === 'color' ? resource.hex : resource.type === 'link' ? resource.url : resource.type === 'text' ? resource.content : resource.type === 'code' ? resource.code : resource.dataUrl, 'nội dung')}
        className="paper-button inline-flex h-5 w-5 items-center justify-center rounded-full"><Copy className="h-3 w-3" /></button>
      <button type="button" title={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} aria-label={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} onClick={() => void toggleFavorite()}
        className="paper-button inline-flex h-5 w-5 items-center justify-center rounded-full"><Heart className={isFavorite ? 'h-3 w-3 fill-current' : 'h-3 w-3'} /></button>
      <button type="button" title={isPinned ? 'Bỏ ghim' : 'Ghim'} aria-label={isPinned ? 'Bỏ ghim' : 'Ghim'} onClick={() => void togglePin()}
        className="paper-button inline-flex h-5 w-5 items-center justify-center rounded-full"><Pin className={isPinned ? 'h-3 w-3 fill-current' : 'h-3 w-3'} /></button>
      <button ref={menuTriggerRef} type="button" onClick={showContextMenu} aria-label="Thêm thao tác" aria-haspopup="menu" aria-expanded={contextMenuOpen}
        className="vault-card-menu-trigger paper-button inline-flex h-5 w-5 items-center justify-center rounded-full" title="Thêm thao tác"><MoreHorizontal className="h-3 w-3" /></button>
    </div>}
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="vault-card-heading flex shrink-0 items-start pr-7">
        <h3 className="vault-card-title min-w-0 flex-1 text-[length:var(--tile-title-size,14px)] font-semibold leading-snug">
          <button type="button" onClick={() => onEdit(resource)} title={resource.title}
            className="vault-card-title-open w-full text-left font-sans tracking-normal">{resource.title}</button>
        </h3>
      </div>
      {((rule?.showCollection !== false && collection) || onSelectionChange) && <div className="vault-card-meta mt-2 flex min-w-0 items-center gap-2">
        {onSelectionChange && <label className="vault-card-select-control inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center">
          <input type="checkbox" checked={selected}
            onChange={(event) => onSelectionChange(resource.id, event.currentTarget.checked)}
            aria-label={`${selected ? 'Bỏ chọn' : 'Chọn'} ${resource.title}`}
            className="vault-card-select h-4 w-4 rounded border-[#b9ad99] accent-[#76634b]" />
        </label>}
        {rule?.showCollection !== false && collection && <>
          <span className="vault-collection-dot h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: collection.color }} title={collection.name} aria-label={collection.name} />
          <span className="vault-card-collection min-w-0 flex-1 break-words text-xs text-[var(--vault-muted)]">{collection.name}</span>
        </>}
      </div>}
      {(isPinned || isFavorite) && rule?.showInlineMetaIcons !== false && <div className="vault-card-status mt-1 flex items-center justify-end gap-1.5">
        {isPinned && <Pin className="h-3.5 w-3.5 text-[#8C724D] dark:text-[#CEB388]" aria-label="Đã ghim" />}
        {isFavorite && <Heart className="h-3.5 w-3.5 fill-current text-[#8F6558] dark:text-[#CCA295]" aria-label="Yêu thích" />}
      </div>}
      <div className={rule.tier === "micro" && resource.type === "image" ? "vault-card-image-scroll" : "vault-card-scroll mt-1 min-h-0 flex-1"}>
        {rule?.showDescription !== false && resource.description && <p className="vault-card-description mb-2 break-words text-xs leading-relaxed text-[var(--vault-muted)]">{resource.description}</p>}
        <div className={`vault-card-body vault-card-body--${resource.type} min-w-0`}>{renderBody()}</div>
        {rule?.showTags !== false && resource.tags.length > 0 && <div className="vault-card-tags mt-2 flex min-w-0 flex-wrap gap-1.5 border-t border-[var(--vault-line)] pt-2">
          {resource.tags.slice(0, rule?.maxTags ?? resource.tags.length).map((tag) => <button key={tag} type="button" onClick={() => onTagClick(tag)}
            className="paper-button max-w-full break-words rounded-full border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] px-2.5 py-1 text-xs text-[var(--vault-muted)] hover:text-[var(--vault-ink)]">#{tag}</button>)}
        </div>}
      </div>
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
