import { CSSProperties, useEffect, useRef, useState } from 'react';
import { ChevronRight, Moon, Plus, Search, SlidersHorizontal, Sun, Tag as TagIcon, X } from 'lucide-react';
import { Collection, ResourceViewMode, SortOption, VaultResource } from './domain/types';
import { useWorkspacePreferences } from './hooks/useWorkspacePreferences';
import { CanvasLayoutUtils } from './utils/CanvasLayoutUtils';
import { useVault } from './hooks/useVault';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { DynamicPill } from './components/common/DynamicPill';
import { GridPopover } from './components/common/GridPopover';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ResourceCard } from './components/resources/ResourceCard';
import { ResourceModal } from './components/resources/ResourceModal';
import { CollectionModal } from './components/collections/CollectionModal';
import { BackupModal } from './components/settings/BackupModal';
import { CommandPalette } from './components/common/CommandPalette';
import { useGridPrefs } from './hooks/useGridPrefs';
import { useWindowControls } from './hooks/useWindowControls';
import { ClipboardSmartParser } from './utils/ClipboardSmartParser';

function VaultAppContent() {
  const windowControls = useWindowControls();
  const gridPrefs = useGridPrefs();
  const {
    ready, isOnline, allResources, filteredResources, collections, filter, setFilter,
    toasts, pushToast, dismissToast, createResource, updateResource, deleteResource,
    toggleFavorite, togglePin, duplicateResource, setFavoriteMany, setTagsMany,
    createCollection, updateCollection, deleteCollection, restoreBackup
  } = useVault();

  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<VaultResource | null>(null);
  const [collectionModalOpen, setCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedResourceIds, setSelectedResourceIds] = useState<Set<string>>(new Set());
  const [bulkCollectionId, setBulkCollectionId] = useState('');
  const [bulkTagInput, setBulkTagInput] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [quickCapture, setQuickCapture] = useState('');
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const { preferences, setDensity, setViewMode, setResourceOrder, setCanvasPosition, setCanvasPositions, setArrangeMode, setCollectionLayout, setTheme } = useWorkspacePreferences();
  const [draggedResourceId, setDraggedResourceId] = useState<string | null>(null);
  const [canvasPointerDrag, setCanvasPointerDrag] = useState<{ resourceId: string; pointerId: number; startX: number; startY: number; originX: number; originY: number; x: number; y: number } | null>(null);
  const [previousLayout, setPreviousLayout] = useState<{ order: string[]; positions: Record<string, { x: number; y: number }> } | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const collectionMap = new Map(collections.map((collection) => [collection.id, collection]));
  const layoutKey = filter.collectionId && filter.collectionId !== 'all'
    ? filter.collectionId
    : 'global';
  const collectionLayout = preferences.collectionLayouts?.[layoutKey];
  const effectiveDensity = collectionLayout?.density ?? preferences.density;
  const effectiveViewMode = collectionLayout?.viewMode ?? preferences.viewMode;
  const updateViewMode = (viewMode: typeof effectiveViewMode) => {
    if (layoutKey === 'global') {
      void setViewMode(viewMode);
    } else {
      void setCollectionLayout(layoutKey, { density: effectiveDensity, viewMode });
    }
  };
  const updateDensity = (density: typeof effectiveDensity) => {
    if (layoutKey === 'global') {
      void setDensity(density);
    } else {
      void setCollectionLayout(layoutKey, { density, viewMode: effectiveViewMode });
    }
  };
  useEffect(() => {
    const handleCommandShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen(true);
      } else if ((event.ctrlKey || event.metaKey) && event.key === '\\') {
        event.preventDefault();
        setSidebarCollapsed((collapsed) => !collapsed);
      }
    };
    window.addEventListener('keydown', handleCommandShortcut);
    return () => window.removeEventListener('keydown', handleCommandShortcut);
  }, []);
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      )) return;
      const clipboardData = event.clipboardData;
      const image = Array.from(clipboardData?.files ?? []).find((file) => file.type.startsWith('image/')) ??
        Array.from(clipboardData?.items ?? [])
          .map((item) => item.type.startsWith('image/') ? item.getAsFile() : null)
          .find((file): file is File => file !== null);
      if (image) {
        event.preventDefault();
        if (image.size > 5 * 1024 * 1024) {
          pushToast('error', 'Ảnh tối đa 5 MB.');
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result !== 'string') return;
          void createResource({
            type: 'image',
            title: image.name.replace(/\.[^.]+$/, '') || 'Ảnh từ clipboard',
            dataUrl: reader.result,
            mimeType: image.type,
            sizeBytes: image.size
          }).catch((error: unknown) => pushToast('error', error instanceof Error ? error.message : 'Không thể lưu ảnh clipboard.'));
        };
        reader.onerror = () => pushToast('error', 'Không thể đọc ảnh clipboard.');
        reader.readAsDataURL(image);
        return;
      }
      const text = event.clipboardData?.getData('text/plain') ?? '';
      const input = ClipboardSmartParser.parse(text);
      if (!input) return;
      event.preventDefault();
      void createResource(input).catch((error: unknown) =>
        pushToast('error', error instanceof Error ? error.message : 'Không thể lưu nội dung clipboard.')
      );
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [createResource, pushToast]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const effectiveTheme = preferences.theme === 'system'
    ? (systemDark ? 'dark' : 'light')
    : preferences.theme;
  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme;
  }, [effectiveTheme]);
  const viewOptions: Array<{ id: ResourceViewMode; label: string }> = [
    { id: 'list', label: 'List' }, { id: 'compact-list', label: 'Compact' },
    { id: 'grid', label: 'Grid' }, { id: 'cards', label: 'Cards' },
    { id: 'masonry', label: 'Masonry' }, { id: 'gallery', label: 'Gallery' }, { id: 'tiles', label: 'Tiles' },
    { id: 'table', label: 'Table' }, { id: 'strip', label: 'Strip' }, { id: 'board', label: 'Board' }
  ];
  const viewClasses: Record<ResourceViewMode, string> = {
    list: 'grid grid-cols-1 gap-3', 'compact-list': 'grid grid-cols-1 gap-1.5',
    grid: 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3',
    cards: 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3',
    masonry: 'vault-masonry columns-1 gap-4 sm:columns-2 xl:columns-3',
    gallery: 'grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5',
    tiles: 'grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5',
    table: 'vault-table-view',
    strip: 'vault-strip-view flex gap-3 overflow-x-auto pb-2',
    board: 'vault-board relative min-h-[720px] min-w-[980px]'
  };
  const resourceOrderIndex = new Map(preferences.resourceOrder.map((id, index) => [id, index]));
  const orderedResources = [...filteredResources].sort((left, right) =>
    (resourceOrderIndex.get(left.id) ?? Number.MAX_SAFE_INTEGER) - (resourceOrderIndex.get(right.id) ?? Number.MAX_SAFE_INTEGER)
  );
  const moveResource = (resourceId: string, targetId: string) => {
    if (resourceId === targetId) return;
    const nextOrder = orderedResources.map((resource) => resource.id);
    const from = nextOrder.indexOf(resourceId);
    const to = nextOrder.indexOf(targetId);
    if (from < 0 || to < 0) return;
    setPreviousLayout({ order: preferences.resourceOrder, positions: preferences.canvasPositions });
    nextOrder.splice(to, 0, nextOrder.splice(from, 1)[0]);
    void setResourceOrder(nextOrder);
  };
  const getDefaultCanvasPosition = (resourceId: string) => {
    const index = allResources.findIndex((resource) => resource.id === resourceId);
    return CanvasLayoutUtils.getDefaultPosition(index);
  };

  const moveCanvasItem = (resourceId: string, x: number, y: number) => {
    setPreviousLayout({ order: preferences.resourceOrder, positions: preferences.canvasPositions });
    const maxX = boardRef.current ? Math.max(0, boardRef.current.clientWidth - 300) : Math.max(0, x);
    const occupied = allResources
      .filter((resource) => resource.id !== resourceId)
      .map((resource) => preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id));
    const position = CanvasLayoutUtils.findAvailablePosition({ x, y }, occupied, maxX);
    void setCanvasPosition(resourceId, position);
  };

  const canvasHeight = Math.max(720, ...orderedResources.map((resource) =>
    (preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id )).y + 480
  ));
  const undoLayout = () => {
    if (!previousLayout) return;
    void setResourceOrder(previousLayout.order);
    void setCanvasPositions(previousLayout.positions);
    setPreviousLayout(null);
  };

  const openNewResource = () => { setEditingResource(null); setResourceModalOpen(true); };
  const captureText = async (text: string) => {
    const input = ClipboardSmartParser.parse(text);
    if (!input) return;
    await createResource(input);
  };
  const runWindowAction = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      pushToast('error', error instanceof Error ? error.message : 'Không thể điều khiển cửa sổ.');
    }
  };
  useEffect(() => {
    if (!windowControls.isDesktop && !windowControls.isBrowserSimulation) return;
    const toggleFlyout = (event: KeyboardEvent) => {
      if (!event.altKey || event.key.toLowerCase() !== 'v') return;
      event.preventDefault();
      void windowControls.setWindowMode(windowControls.mode === 'flyout' ? 'expanded' : 'flyout')
        .catch((error: unknown) => pushToast('error', error instanceof Error ? error.message : 'Không thể chuyển chế độ cửa sổ.'));
    };
    window.addEventListener('keydown', toggleFlyout);
    return () => window.removeEventListener('keydown', toggleFlyout);
  }, [windowControls.isDesktop, windowControls.isBrowserSimulation, windowControls.mode, windowControls.setWindowMode, pushToast]);
  const latestToast = toasts[toasts.length - 1];
  const commandActions = [
    { id: 'create', label: 'Tạo tài nguyên mới', hint: 'Mở biểu mẫu tạo ghi chú', run: openNewResource },
    { id: 'theme', label: `Chuyển sang giao diện ${effectiveTheme === 'dark' ? 'sáng' : 'tối'}`, hint: 'Light Paper / Dark Paper', run: () => void setTheme(effectiveTheme === 'dark' ? 'light' : 'dark') },
    { id: 'sidebar', label: `${sidebarCollapsed ? 'Hiện' : 'Ẩn'} thanh bên`, hint: 'Ctrl + \\', run: () => setSidebarCollapsed((value) => !value) },
    ...viewOptions.map((option) => ({
      id: `view-${option.id}`,
      label: `Chuyển sang chế độ xem · ${option.label}`,
      hint: 'Đổi bố cục workspace',
      run: () => updateViewMode(option.id)
    })),
    ...(['3x3', '5x5', '7x7', '9x9'] as const).map((preset) => ({
      id: `grid-${preset}`, label: `Lưới ${preset.replace('x', '×')}`, hint: 'Đổi mật độ hiển thị',
      run: () => gridPrefs.setPreset(preset)
    })),
    ...((windowControls.isDesktop || windowControls.isBrowserSimulation) ? [{
      id: 'window-mode', label: windowControls.mode === 'flyout' ? 'Mở rộng Workspace' : 'Thu về Flyout',
      hint: 'Alt + V · Flyout desktop / mô phỏng trình duyệt',
      run: () => void runWindowAction(() => windowControls.setWindowMode(windowControls.mode === 'flyout' ? 'expanded' : 'flyout'))
    }, ...(windowControls.isDesktop ? [{
      id: 'hide-window', label: 'Ẩn VAULT', hint: 'Ẩn cửa sổ desktop',
      run: () => void runWindowAction(windowControls.hideWindow)
    }] : [])] : [])
  ];
  const gridStyle = {
    '--grid-cols': gridPrefs.size.columns,
    '--grid-rows': gridPrefs.size.rows,
    '--grid-template-cols': `repeat(${gridPrefs.size.columns}, minmax(0, 1fr))`,
    '--grid-gap': 'clamp(.3rem, .8vw, .9rem)',
    '--tile-pad': 'clamp(.35rem, 1vw, .8rem)',
    '--tile-radius': '1rem',
    '--tile-title-size': 'clamp(.72rem, .9vw, .95rem)',
    '--tile-body-size': '.78rem',
    '--tile-h': `max(5rem, calc((100dvh - 15rem) / ${gridPrefs.size.rows}))`
  } as CSSProperties;
  const updateSelection = (resourceId: string, selected: boolean) => {
    setSelectedResourceIds((current) => {
      const next = new Set(current);
      if (selected) next.add(resourceId);
      else next.delete(resourceId);
      return next;
    });
  };
  const deleteSelectedResources = async () => {
    const ids = [...selectedResourceIds];
    await Promise.all(ids.map((id) => deleteResource(id)));
    setSelectedResourceIds(new Set());
  };
  const moveSelectedResources = async (collectionId: string) => {
    setBulkCollectionId(collectionId);
    if (!collectionId) return;
    await Promise.all([...selectedResourceIds].map((id) =>
      updateResource(id, { collectionId: collectionId || null })
    ));
    pushToast('success', `Đã di chuyển ${selectedResourceIds.size} tài nguyên.`);
    setSelectedResourceIds(new Set());
  };
  const favoriteSelectedResources = async () => {
    await setFavoriteMany([...selectedResourceIds], true);
    pushToast('success', `Đã yêu thích ${selectedResourceIds.size} tài nguyên.`);
  };
  const tagSelectedResources = async () => {
    const tags = bulkTagInput.split(',').map((tag) => tag.trim()).filter(Boolean);
    if (tags.length === 0) return;
    await setTagsMany([...selectedResourceIds], tags);
    pushToast('success', `Đã gắn thẻ cho ${selectedResourceIds.size} tài nguyên.`);
    setBulkTagInput('');
  };

  return (
    <div className="vault-app min-h-screen flex text-[var(--vault-ink)]" data-density={effectiveDensity} data-grid-density={gridPrefs.density} data-view-mode={effectiveViewMode} data-theme={effectiveTheme} data-window-mode={windowControls.mode} data-window-simulation={windowControls.isBrowserSimulation} style={gridStyle}>
      <Sidebar resources={allResources} collections={collections} filter={filter} isOnline={isOnline}
        onFilterChange={(next) => setFilter((previous) => ({ ...previous, ...next }))}
        onOpenNewCollection={() => { setEditingCollection(null); setCollectionModalOpen(true); }}
        onEditCollection={(collection) => { setEditingCollection(collection); setCollectionModalOpen(true); }}
        onDeleteCollection={deleteCollection}
        onOpenBackup={() => setBackupModalOpen(true)}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((value) => !value)} />

      <main className="min-w-0 flex-1 pb-24 md:pb-10">
        <header className="safe-pt glass-header sticky top-0 z-30 border-b px-3 py-2 md:px-5">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-3 md:justify-start">
              <button type="button" onClick={() => setSidebarCollapsed((value) => !value)} aria-label={sidebarCollapsed ? 'Mở thanh bên' : 'Thu gọn thanh bên'}
                className="paper-button hidden rounded-lg border border-[var(--vault-line)] bg-[var(--vault-glass)] p-2 text-[var(--vault-muted)] md:inline-flex">
                <ChevronRight className={`h-4 w-4 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
              </button>
              <div className="md:hidden"><p className="font-serif text-xl font-semibold tracking-tight text-[#494235]">VAULT</p><p className="text-[11px] text-[#9a9183]">{allResources.length} mảnh ý tưởng của bạn</p></div>
              <div className="min-w-0 flex-1 sm:max-w-xl">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vault-muted)]" />
                  <input type="search" value={filter.query ?? ''} onChange={(event) => setFilter((previous) => ({ ...previous, query: event.target.value }))}
                    placeholder="Tìm tài nguyên..." aria-label="Tìm kiếm ghi chú" className="paper-control w-full rounded-xl py-2 pl-10 pr-4 text-sm" />
                </div>
                <details className="vault-quick-capture mt-1.5">
                  <summary className="paper-button inline-flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[var(--vault-muted)]">
                    <Plus className="h-3 w-3" /> Ghi nhanh
                  </summary>
                  <div className="vault-quick-capture-panel glass-panel absolute left-0 right-0 z-[75] mt-2 rounded-xl p-2.5 shadow-xl sm:right-auto sm:w-[min(24rem,calc(100vw-2rem))]">
                    <label className="mb-1.5 block px-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--vault-muted)]" htmlFor="vault-quick-capture-input">Lưu ý tưởng không cần mở biểu mẫu</label>
                    <input id="vault-quick-capture-input" type="text" value={quickCapture} onChange={(event) => setQuickCapture(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key !== 'Enter' || !quickCapture.trim()) return;
                        event.preventDefault();
                        const quickCaptureDetails = event.currentTarget.closest('details');
                        void captureText(quickCapture).then(() => {
                          setQuickCapture('');
                          quickCaptureDetails?.removeAttribute('open');
                        }).catch((error: unknown) =>
                          pushToast('error', error instanceof Error ? error.message : 'Không thể lưu nội dung.')
                        );
                      }}
                      placeholder="Viết điều bạn muốn lưu rồi nhấn Enter…" aria-label="Ghi nháp nhanh"
                      className="paper-control w-full rounded-lg px-3 py-2.5 text-xs" />
                  </div>
                </details>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <GridPopover size={gridPrefs.size} onChange={gridPrefs.saveSize} onPreset={gridPrefs.setPreset} />
              <button type="button"
                onClick={() => void setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
                aria-label={effectiveTheme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
                className="paper-button rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass)] p-2.5 text-[var(--vault-ink)]"
                title={effectiveTheme === 'dark' ? 'Light Paper' : 'Dark Paper'}>
                {effectiveTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button type="button" onClick={() => setCommandPaletteOpen(true)}
                aria-label="Mở Command Palette" title="Command Palette · Ctrl K"
                className="paper-button rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass)] p-2.5 text-[var(--vault-ink)]">
                <Search className="h-4 w-4" />
              </button>
              <details className="vault-options relative">
                <summary className="paper-button flex cursor-pointer list-none items-center gap-2 rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass)] px-3 py-2.5 text-xs font-medium text-[var(--vault-ink)]">
                  <SlidersHorizontal className="h-4 w-4" /> Tùy chọn
                </summary>
                <div className="vault-options-menu glass-panel absolute right-0 top-full z-[70] mt-2 w-[min(19rem,calc(100vw-1.5rem))] rounded-2xl p-3 shadow-xl">
                  <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--vault-muted)]">Bố cục hiển thị</p>
                  <div className="grid grid-cols-2 gap-1">
                    {viewOptions.map((option) => <button key={option.id} type="button"
                      onClick={(event) => { updateViewMode(option.id); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      aria-pressed={effectiveViewMode === option.id}
                      className={effectiveViewMode === option.id ? 'paper-button rounded-lg bg-[var(--vault-accent)] px-2.5 py-2 text-left text-xs font-semibold text-white' : 'paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5'}>
                      {option.label}
                    </button>)}
                  </div>
                  <div className="my-3 border-t border-[var(--vault-line)]" />
                  <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--vault-muted)]">Thao tác workspace</p>
                  <div className="grid grid-cols-2 gap-1">
                    <button type="button" onClick={(event) => { updateDensity(effectiveDensity === 'compact' ? 'comfortable' : 'compact'); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">{effectiveDensity === 'compact' ? 'Mật độ thoáng' : 'Mật độ gọn'}</button>
                    <button type="button" onClick={(event) => { void setArrangeMode(!preferences.arrangeMode); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      aria-pressed={preferences.arrangeMode}
                      className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">{preferences.arrangeMode ? 'Kết thúc sắp xếp' : 'Sắp xếp tự do'}</button>
                    {previousLayout && <button type="button" onClick={(event) => { undoLayout(); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">Hoàn tác bố cục</button>}
                    <button type="button" onClick={(event) => { setBackupModalOpen(true); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">Sao lưu & khôi phục</button>
                    <button type="button" onClick={(event) => { setEditingCollection(null); setCollectionModalOpen(true); event.currentTarget.closest('details')?.removeAttribute('open'); }}
                      className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">Bộ sưu tập mới</button>
                  </div>
                  <label className="mt-2 flex items-center gap-2 rounded-lg bg-[var(--vault-surface)] px-2.5 py-2 text-xs text-[var(--vault-ink)]">
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--vault-muted)]" />
                    <span className="shrink-0">Sắp xếp theo</span>
                    <select value={filter.sortBy ?? 'pinned_newest'} onChange={(event) => setFilter((previous) => ({ ...previous, sortBy: event.target.value as SortOption }))}
                      aria-label="Sắp xếp ghi chú" className="min-w-0 flex-1 bg-transparent text-right outline-none">
                      <option value="pinned_newest">Ghim & mới</option><option value="favorites_first">Yêu thích trước</option>
                      <option value="newest">Mới cập nhật</option><option value="oldest">Cũ nhất</option><option value="title_asc">Tên A–Z</option>
                    </select>
                  </label>
                  {(windowControls.isDesktop || windowControls.isBrowserSimulation) && <div className="mt-3 border-t border-[var(--vault-line)] pt-3">
                    <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--vault-muted)]">{windowControls.isDesktop ? 'Cửa sổ desktop' : 'Mô phỏng Flyout trên trình duyệt'}</p>
                    <div className="grid grid-cols-2 gap-1">
                      <button type="button" onClick={() => void runWindowAction(() => windowControls.setPinned(!windowControls.isPinnedWindow))}
                        aria-pressed={windowControls.isPinnedWindow} className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">{windowControls.isPinnedWindow ? 'Bỏ ghim nổi' : 'Ghim nổi'}</button>
                      <button type="button" onClick={() => void runWindowAction(() => windowControls.setWindowMode(windowControls.mode === 'flyout' ? 'expanded' : 'flyout'))}
                        className="paper-button rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">{windowControls.mode === 'flyout' ? 'Mở rộng · Alt + V' : 'Thu về Flyout · Alt + V'}</button>
                      {windowControls.isDesktop && <button type="button" onClick={() => void runWindowAction(windowControls.hideWindow)}
                        className="paper-button col-span-2 rounded-lg px-2.5 py-2 text-left text-xs text-[var(--vault-ink)] hover:bg-black/5">Ẩn cửa sổ</button>}
                    </div>
                  </div>}
                </div>
              </details>
              <button type="button" onClick={openNewResource} aria-label="Ghi chú mới"
                className="paper-button inline-flex items-center gap-2 rounded-xl bg-[var(--vault-accent)] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-95">
                <Plus className="h-4 w-4" /><span className="hidden sm:inline">Thêm mới</span>
              </button>
            </div>
          </div>
          {filter.tag && <div className="mx-auto mt-3 flex max-w-7xl items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#eee7da] px-3 py-1.5 text-xs text-[#6c604f]">
              <TagIcon className="h-3 w-3" />#{filter.tag}
              <button type="button" onClick={() => setFilter((previous) => ({ ...previous, tag: null }))} className="rounded-full p-0.5 hover:bg-[#e2d8c7]" aria-label="Bỏ lọc tag"><X className="h-3.5 w-3.5" /></button>
            </span>
          </div>}
        </header>

        <section className="mx-auto max-w-7xl px-4 py-7 md:px-9 md:py-9">
          {selectedResourceIds.size > 0 && <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#d9cfbd] bg-[#fffdf8]/95 px-3 py-2 shadow-sm">
            <span className="text-xs font-semibold text-[#625744]">Đã chọn {selectedResourceIds.size}</span>
            <select value={bulkCollectionId} onChange={(event) => void moveSelectedResources(event.target.value)}
              aria-label="Di chuyển tài nguyên đã chọn" className="paper-control rounded-lg px-2.5 py-2 text-xs">
              <option value="">Di chuyển đến collection...</option>
              {collections.map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}
            </select>
            <button type="button" onClick={() => void favoriteSelectedResources()}
              className="paper-button rounded-lg border border-[#e5ddcf] px-3 py-2 text-xs text-[#625744]">Yêu thích đã chọn</button>
            <input value={bulkTagInput} onChange={(event) => setBulkTagInput(event.target.value)}
              placeholder="Tag cách nhau bằng dấu phẩy" aria-label="Tag cho tài nguyên đã chọn"
              className="paper-control min-w-44 rounded-lg px-2.5 py-2 text-xs" />
            <button type="button" onClick={() => void tagSelectedResources()}
              className="paper-button rounded-lg border border-[#e5ddcf] px-3 py-2 text-xs text-[#625744]">Gắn thẻ</button>
            <button type="button" onClick={() => void deleteSelectedResources()}
              className="paper-button ml-auto rounded-lg bg-[#f7e6e3] px-3 py-2 text-xs font-medium text-[#9b5552]">Xóa đã chọn</button>
            <button type="button" onClick={() => setSelectedResourceIds(new Set())}
              className="paper-button rounded-lg px-3 py-2 text-xs text-[#817665] hover:bg-[#f1ece3]">Bỏ chọn</button>
          </div>}
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a79b89]">Góc nhỏ của bạn</p>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#484237] md:text-3xl">
                {filter.favoritesOnly ? 'Những điều yêu thích' : filter.pinnedOnly ? 'Ghi chú đã ghim' : 'Tất cả ghi chú'}
              </h2>
              <p className="mt-1 text-xs text-[#92897b]">{filteredResources.length} ghi chú</p>
            </div>
            <span className="hidden rounded-full border border-[#e5ddcf] bg-[#fffdf8]/70 px-3 py-1.5 text-[11px] text-[#958b7c] sm:inline-flex">{isOnline ? 'Được lưu trên thiết bị' : 'Đang ngoại tuyến'}</span>
          </div>

          {!ready ? <div className="paper-surface rounded-3xl px-6 py-20 text-center text-sm text-[#8e8578]">Đang chuẩn bị góc ghi chú...</div>
            : filteredResources.length === 0 ? <div className="paper-surface rounded-3xl border-dashed px-6 py-16 text-center md:py-20">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eee7da] text-[#8a775d]"><Plus className="h-6 w-6" /></div>
              <h3 className="font-serif text-xl font-semibold text-[#514838]">{allResources.length === 0 ? 'Bắt đầu từ một tờ giấy trắng' : 'Chưa tìm thấy ghi chú'}</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#918779]">{allResources.length === 0 ? 'Lưu lại một ý tưởng, đường dẫn, màu sắc hoặc đoạn mã mà bạn muốn giữ bên mình.' : 'Thử từ khóa khác hoặc thay đổi bộ lọc để tìm lại nội dung.'}</p>
              {allResources.length === 0 && <button type="button" onClick={openNewResource} className="paper-button mt-6 inline-flex items-center gap-2 rounded-xl bg-[#76634b] px-5 py-3 text-sm font-medium text-white hover:bg-[#62513d]"><Plus className="h-4 w-4" />Tạo ghi chú đầu tiên</button>}
            </div> : effectiveViewMode === 'board' ? <div className="overflow-auto rounded-2xl border border-[#e7e0d4] bg-[#f0eadf]/70 p-3">
              <div ref={boardRef} className={viewClasses.board} style={{ minHeight: canvasHeight }} onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const resourceId = draggedResourceId ?? event.dataTransfer.getData('text/plain');
                  if (!resourceId || !boardRef.current) return;
                  const bounds = boardRef.current.getBoundingClientRect();
                  moveCanvasItem(resourceId, event.clientX - bounds.left - 120, event.clientY - bounds.top - 20);
                  setDraggedResourceId(null);
                }}>
                {orderedResources.map((resource) => {
                  const position = preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id);
                  return <div key={resource.id} draggable={preferences.arrangeMode}
                    onDragStart={(event) => { setDraggedResourceId(resource.id); event.dataTransfer.setData('text/plain', resource.id); }}
                    onDragEnd={() => setDraggedResourceId(null)}
                    onKeyDown={(event) => {
                      if (!preferences.arrangeMode || !event.altKey) return;
                      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
                        event.preventDefault();
                        const delta = event.key === 'ArrowLeft' ? [-24, 0] : event.key === 'ArrowRight' ? [24, 0] : event.key === 'ArrowUp' ? [0, -24] : [0, 24];
                        moveCanvasItem(resource.id, position.x + delta[0], position.y + delta[1]);
                      }
                    }}
                    tabIndex={preferences.arrangeMode ? 0 : -1}
                    aria-label={preferences.arrangeMode ? resource.title + ', dùng Alt và phím mũi tên để di chuyển' : resource.title}
                    className="absolute w-[280px] cursor-grab active:cursor-grabbing"
                    style={{ left: canvasPointerDrag?.resourceId === resource.id ? canvasPointerDrag.x : position.x, top: canvasPointerDrag?.resourceId === resource.id ? canvasPointerDrag.y : position.y }}>
                    {preferences.arrangeMode && <button type="button" aria-label={`Di chuyển ${resource.title}`}
                      className="vault-canvas-drag-handle mb-1 rounded-md border border-[#d8cdbb] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]"
                      onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        setCanvasPointerDrag({ resourceId: resource.id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: position.x, originY: position.y, x: position.x, y: position.y });
                      }}
                      onPointerMove={(event) => setCanvasPointerDrag((current) => current && current.resourceId === resource.id && current.pointerId === event.pointerId
                        ? { ...current, x: current.originX + event.clientX - current.startX, y: current.originY + event.clientY - current.startY }
                        : current)}
                      onPointerUp={(event) => {
                        if (canvasPointerDrag?.resourceId === resource.id && canvasPointerDrag.pointerId === event.pointerId) {
                          moveCanvasItem(resource.id, canvasPointerDrag.x, canvasPointerDrag.y);
                        }
                        setCanvasPointerDrag(null);
                      }}
                      onPointerCancel={() => setCanvasPointerDrag(null)}>Kéo để di chuyển</button>}
                    <ResourceCard resource={resource} collection={resource.collectionId ? collectionMap.get(resource.collectionId) : undefined}
                      onToggleFavorite={toggleFavorite} onTogglePin={togglePin}
                      onEdit={(selected) => { setEditingResource(selected); setResourceModalOpen(true); }}
                      onDelete={deleteResource} onTagClick={(tag) => setFilter((previous) => ({ ...previous, tag }))}
                      selected={selectedResourceIds.has(resource.id)}
                      onSelectionChange={updateSelection}
                      onDuplicate={(id) => void duplicateResource(id)}
                      onNotify={(message, type = 'success') => pushToast(type, message)} />
                  </div>;
                })}
              </div>
            </div> : effectiveViewMode === 'table' ? <div className="vault-table-view overflow-x-auto rounded-2xl border border-[#e7e0d4] bg-[#fffdf8]/90">
              <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                <thead className="border-b border-[#e7e0d4] bg-[#f4efe6] text-[10px] uppercase tracking-wide text-[#8b806f]">
                  <tr><th scope="col" className="px-4 py-3">Tên tài nguyên</th><th scope="col" className="px-4 py-3">Loại</th><th scope="col" className="px-4 py-3">Bộ sưu tập</th><th scope="col" className="px-4 py-3">Tags</th><th scope="col" className="px-4 py-3">Thao tác</th></tr>
                </thead>
                <tbody className="divide-y divide-[#eee8dd]">
                  {orderedResources.map((resource) => <tr key={resource.id} className="hover:bg-[#f8f4ec]">
                    <td className="max-w-[240px] truncate px-4 py-3 font-medium text-[#514838]">{resource.title}</td>
                    <td className="px-4 py-3 capitalize text-[#817767]">{resource.type}</td>
                    <td className="px-4 py-3 text-[#817767]">{resource.collectionId ? collectionMap.get(resource.collectionId)?.name ?? '—' : '—'}</td>
                    <td className="max-w-[180px] truncate px-4 py-3 text-[#817767]">{resource.tags.join(', ') || '—'}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <button type="button" onClick={() => void toggleFavorite(resource.id)} className="mr-2 rounded-md px-2 py-1 text-[#8b7250] hover:bg-[#eee7da]" aria-label={resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}>{resource.isFavorite ? '♥' : '♡'}</button>
                      <button type="button" onClick={() => void togglePin(resource.id)} className="mr-2 rounded-md px-2 py-1 text-[#8b7250] hover:bg-[#eee7da]">{resource.isPinned ? 'Bỏ ghim' : 'Ghim'}</button>
                      <button type="button" onClick={() => { setEditingResource(resource); setResourceModalOpen(true); }} className="rounded-md px-2 py-1 text-[#75634b] hover:bg-[#eee7da]">Sửa</button>
                      <button type="button" onClick={() => void deleteResource(resource.id)} className="rounded-md px-2 py-1 text-[#a35f5f] hover:bg-[#f6e5e2]">Xóa</button>
                    </td>
                  </tr>)}
                </tbody>
              </table>
            </div> : <div className={viewClasses[effectiveViewMode]}>
              {orderedResources.map((resource) => <div key={resource.id} className={effectiveViewMode === 'masonry' ? 'vault-masonry-item' : effectiveViewMode === 'strip' ? 'vault-strip-item' : ''}
                draggable={preferences.arrangeMode && !['strip', 'masonry'].includes(effectiveViewMode)}
                onDragStart={(event) => { setDraggedResourceId(resource.id); event.dataTransfer.setData('text/plain', resource.id); }}
                onDragOver={(event) => { if (preferences.arrangeMode) event.preventDefault(); }}
                onDrop={(event) => {
                  event.preventDefault();
                  const draggedId = draggedResourceId ?? event.dataTransfer.getData('text/plain');
                  if (draggedId) moveResource(draggedId, resource.id);
                  setDraggedResourceId(null);
                }}
                onDragEnd={() => setDraggedResourceId(null)}
                onKeyDown={(event) => {
                  if (!preferences.arrangeMode || !event.altKey || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                  event.preventDefault();
                  const index = orderedResources.findIndex((item) => item.id === resource.id);
                  const target = orderedResources[index + (event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 1)];
                  if (target) moveResource(resource.id, target.id);
                }}
                tabIndex={preferences.arrangeMode ? 0 : -1}
                aria-label={preferences.arrangeMode ? resource.title + ', dùng Alt và phím mũi tên để sắp xếp' : undefined}>
                {preferences.arrangeMode && <div className="mb-1 flex items-center gap-1">
                  <button type="button" onClick={() => {
                    const index = orderedResources.findIndex((item) => item.id === resource.id);
                    const target = orderedResources[index - 1];
                    if (target) moveResource(resource.id, target.id);
                  }} className="rounded-md border border-[#e4dccf] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]" aria-label={`Di chuyển ${resource.title} lên`}>↑</button>
                  <button type="button" onClick={() => {
                    const index = orderedResources.findIndex((item) => item.id === resource.id);
                    const target = orderedResources[index + 1];
                    if (target) moveResource(resource.id, target.id);
                  }} className="rounded-md border border-[#e4dccf] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]" aria-label={`Di chuyển ${resource.title} xuống`}>↓</button>
                </div>}
                <ResourceCard key={resource.id} resource={resource}
                collection={resource.collectionId ? collectionMap.get(resource.collectionId) : undefined}
                onToggleFavorite={toggleFavorite} onTogglePin={togglePin}
                onEdit={(selected) => { setEditingResource(selected); setResourceModalOpen(true); }}
                onDelete={deleteResource} onTagClick={(tag) => setFilter((previous) => ({ ...previous, tag }))}
                selected={selectedResourceIds.has(resource.id)}
                onSelectionChange={updateSelection}
                onDuplicate={(id) => void duplicateResource(id)}
                onNotify={(message, type = 'success') => pushToast(type, message)} />
              </div>)}
            </div>}
        </section>
      </main>

      <MobileNav filter={filter} onFilterChange={(next) => setFilter((previous) => ({ ...previous, ...next }))}
        onOpenNewResource={openNewResource} onOpenNewCollection={() => { setEditingCollection(null); setCollectionModalOpen(true); }}
        onOpenBackup={() => setBackupModalOpen(true)} />
      <ResourceModal key={`${resourceModalOpen ? 'open' : 'closed'}-${editingResource?.id ?? 'new'}`}
        open={resourceModalOpen} editing={editingResource} collections={collections}
        defaultCollectionId={filter.collectionId && filter.collectionId !== 'all' && filter.collectionId !== 'uncategorized' ? filter.collectionId : null}
        onClose={() => setResourceModalOpen(false)}
        onCreate={async (input) => { await createResource(input); }}
        onUpdate={async (id, patch) => { await updateResource(id, patch); }} />
      <CollectionModal key={`${collectionModalOpen ? 'open' : 'closed'}-${editingCollection?.id ?? 'new'}`}
        open={collectionModalOpen} editing={editingCollection}
        onClose={() => { setCollectionModalOpen(false); setEditingCollection(null); }}
        onCreate={async (name, icon, color, description) => { await createCollection(name, icon, color, description); }}
        onUpdate={async (id, patch) => { await updateCollection(id, patch); }} />
      <BackupModal key={backupModalOpen ? 'open' : 'closed'} open={backupModalOpen} onClose={() => setBackupModalOpen(false)} onRestore={restoreBackup} onNotify={pushToast} />
      <CommandPalette
        key={`${commandPaletteOpen ? 'open' : 'closed'}-${filter.query ?? ''}`}
        open={commandPaletteOpen}
        resources={allResources}
        collections={collections}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenResource={(resource) => {
          setEditingResource(resource);
          setResourceModalOpen(true);
        }}
        onFilterCollection={(collectionId) => setFilter((previous) => ({
          ...previous,
          collectionId,
          type: 'all',
          favoritesOnly: false,
          pinnedOnly: false
        }))}
        actions={commandActions}
      />
      <DynamicPill message={latestToast?.message ?? ''} actionLabel={latestToast?.actionLabel}
        isExiting={latestToast?.isExiting}
        onAction={latestToast?.onAction ? async () => {
          await latestToast.onAction?.();
          dismissToast(latestToast.id);
        } : undefined}
        onDismiss={latestToast ? () => dismissToast(latestToast.id) : undefined} />
    </div>
  );
}

export default function App() {
  return <ErrorBoundary><VaultAppContent /></ErrorBoundary>;
}
