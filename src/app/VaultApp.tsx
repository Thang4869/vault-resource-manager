import type { CSSProperties } from 'react';
import { useCallback, useEffect, useRef, useState, type DragEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { BatteryCharging, ChevronRight, Maximize2, Minimize2, Moon, Pin, Plus, Search, Sun, Tag as TagIcon, Volume2, Wifi, X } from 'lucide-react';
import { Collection, VaultResource } from '../domain/types';
import { useWorkspacePreferences } from '../hooks/useWorkspacePreferences';
import { useVault } from '../hooks/useVault';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { DynamicPill } from '../components/common/DynamicPill';
import { GridPopover } from '../components/common/GridPopover';
import { Sidebar } from '../components/layout/Sidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { ResourceCard } from '../components/resources/ResourceCard';
import { ResourceModal } from '../components/resources/ResourceModal';
import { CollectionModal } from '../components/collections/CollectionModal';
import { BackupModal } from '../components/settings/BackupModal';
import { CommandPalette } from '../components/common/CommandPalette';
import { useGridPrefs } from '../hooks/useGridPrefs';
import { useWindowControls } from '../hooks/useWindowControls';
import { ClipboardSmartParser } from '../services/ClipboardSmartParser';
import { ClipboardService } from '../services/ClipboardService';
import { useClipboardCapture } from './hooks/useClipboardCapture';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';
import { useResourceOrdering } from './hooks/useResourceOrdering';
import { useSystemTheme } from './hooks/useSystemTheme';
import { GridConfigUtils } from '../utils/GridConfigUtils';

function VaultAppContent() {
  const windowControls = useWindowControls();
  const { isDesktop, isBrowserSimulation, mode, setWindowMode } = windowControls;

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
  const [flyoutHidden, setFlyoutHidden] = useState(false);
  const [quickCapture, setQuickCapture] = useState('');
  const [quickCaptureSaving, setQuickCaptureSaving] = useState(false);
  const { preferences, setResourceOrder, setTheme, setGridSize, setArrangeMode } = useWorkspacePreferences();
  const gridPrefs = useGridPrefs(
    { columns: preferences.gridCols, rows: preferences.gridRows },
    setGridSize
  );
  const [draggedResourceId, setDraggedResourceId] = useState<string | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const collectionMap = new Map(collections.map((collection) => [collection.id, collection]));
  const layoutKey = filter.collectionId && filter.collectionId !== 'all'
    ? filter.collectionId
    : 'global';
  const collectionLayout = preferences.collectionLayouts?.[layoutKey];
  const effectiveDensity = collectionLayout?.density ?? preferences.density;
  const effectiveViewMode = 'cards' as const;
  const openCommandPalette = useCallback(() => setCommandPaletteOpen(true), []);
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((collapsed) => !collapsed);
  }, []);
  useGlobalShortcuts({
    onOpenCommandPalette: openCommandPalette,
    onToggleSidebar: toggleSidebar
  });
  useClipboardCapture({ createResource, pushToast });
  const systemDark = useSystemTheme();
  const effectiveTheme = preferences.theme === 'system'
    ? (systemDark ? 'dark' : 'light')
    : preferences.theme;
  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme;
  }, [effectiveTheme]);
  const { orderedResources, moveResource } = useResourceOrdering({
    resources: filteredResources,
    allResources,
    resourceOrder: preferences.resourceOrder,
    saveResourceOrder: setResourceOrder,
    gridRef
  });
  const openNewResource = () => { setEditingResource(null); setResourceModalOpen(true); };
  const captureText = async (text: string) => {
    const value = text.trim();
    if (!value) throw new Error('Hãy nhập nội dung trước khi lưu.');
    const input = ClipboardSmartParser.parse(value) ?? {
      type: 'text' as const,
      title: value.split(/\r?\n/, 1)[0].slice(0, 80) || 'Quick capture',
      content: value
    };
    return createResource(input);
  };
  const runWindowAction = async (action: () => Promise<void>) => {
    try {
      await action();
    } catch (error) {
      pushToast('error', error instanceof Error ? error.message : 'Không thể điều khiển cửa sổ.');
    }
  };
  const toggleFlyoutMode = () => {
    setFlyoutHidden(false);
    void runWindowAction(() => windowControls.setWindowMode(windowControls.mode === 'flyout' ? 'expanded' : 'flyout'));
  };
  const toggleFlyoutVisibility = () => {
    if (windowControls.mode !== 'flyout') {
      toggleFlyoutMode();
      return;
    }
    if (windowControls.isBrowserSimulation && window.innerWidth >= 768) {
      setFlyoutHidden((hidden) => !hidden);
      return;
    }
    toggleFlyoutMode();
  };
  useEffect(() => {
    if (!isDesktop && !isBrowserSimulation) return;
    const toggleFlyout = (event: KeyboardEvent) => {
      if (!event.altKey || event.key.toLowerCase() !== 'v') return;
      event.preventDefault();
      if (isBrowserSimulation && mode === 'flyout' && window.innerWidth >= 768) {
        setFlyoutHidden((hidden) => !hidden);
        return;
      }
      setFlyoutHidden(false);
      void setWindowMode(mode === 'flyout' ? 'expanded' : 'flyout')
        .catch((error: unknown) => pushToast('error', error instanceof Error ? error.message : 'Không thể chuyển chế độ cửa sổ.'));
    };
    window.addEventListener('keydown', toggleFlyout);
    return () => window.removeEventListener('keydown', toggleFlyout);
  }, [isDesktop, isBrowserSimulation, mode, setWindowMode, pushToast]);
  const latestToast = toasts[toasts.length - 1];
  const commandActions = [
    { id: 'create', label: 'Tạo tài nguyên mới', hint: 'Mở biểu mẫu tạo ghi chú', run: openNewResource },
    { id: 'theme', label: `Chuyển sang giao diện ${effectiveTheme === 'dark' ? 'sáng' : 'tối'}`, hint: 'Light Paper / Dark Paper', run: () => void setTheme(effectiveTheme === 'dark' ? 'light' : 'dark') },
    { id: 'sidebar', label: `${sidebarCollapsed ? 'Hiện' : 'Ẩn'} thanh bên`, hint: 'Ctrl + \\', run: () => setSidebarCollapsed((value) => !value) },
    { id: 'backup', label: 'Mở Backup & Restore', hint: 'Xuất hoặc khôi phục dữ liệu', run: () => setBackupModalOpen(true) },
    ...(['3x3', '5x5', '7x7', '9x9'] as const).map((preset) => ({
      id: `grid-${preset}`, label: `Lưới ${preset.replace('x', '×')}`, hint: 'Đổi mật độ hiển thị',
      run: () => gridPrefs.setPreset(preset)
    })),
    ...((windowControls.isDesktop || windowControls.isBrowserSimulation) ? [{
      id: 'window-mode', label: windowControls.mode === 'flyout' ? 'Mở rộng Workspace' : 'Thu về Flyout',
      hint: 'Alt + V · Flyout desktop / mô phỏng trình duyệt',
      run: toggleFlyoutMode
    }, ...(windowControls.isDesktop ? [{
      id: 'hide-window', label: 'Ẩn VAULT', hint: 'Ẩn cửa sổ desktop',
      run: () => void runWindowAction(windowControls.hideWindow)
    }] : [])] : [])
  ];
  const gridStyle = GridConfigUtils.cssVariables(gridPrefs.size);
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
  const moveResourceAndReport = (resourceId: string, targetIndex: number) => {
    void moveResource(resourceId, targetIndex).catch((error: unknown) =>
      pushToast('error', error instanceof Error ? error.message : 'Không thể sắp xếp tài nguyên.')
    );
  };
  const handleResourceDrop = (event: DragEvent<HTMLDivElement>, targetIndex: number) => {
    if (!preferences.arrangeMode) return;
    event.preventDefault();
    const resourceId = draggedResourceId ?? event.dataTransfer.getData('text/plain');
    if (resourceId) moveResourceAndReport(resourceId, targetIndex);
    setDraggedResourceId(null);
    setDropTargetIndex(null);
  };
  const handleResourceKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>, resourceId: string, index: number) => {
    if (!preferences.arrangeMode || !event.altKey) return;
    const columns = gridPrefs.size.columns;
    let targetIndex = index;
    switch (event.key) {
      case 'ArrowLeft':
        if (index % columns > 0) targetIndex--;
        break;
      case 'ArrowRight':
        if (index % columns < columns - 1) targetIndex++;
        break;
      case 'ArrowUp':
        if (index >= columns) targetIndex -= columns;
        break;
      case 'ArrowDown':
        if (index + columns < orderedResources.length) targetIndex += columns;
        break;
      default:
        return;
    }
    if (targetIndex === index) return;
    event.preventDefault();
    moveResourceAndReport(resourceId, targetIndex);
  };

  return (
    <>
    <div className="vault-app min-h-screen flex text-[var(--vault-ink)]" data-density={effectiveDensity} data-grid-density={gridPrefs.density} data-view-mode={effectiveViewMode} data-theme={effectiveTheme} data-window-mode={windowControls.mode} data-window-simulation={windowControls.isBrowserSimulation} data-flyout-hidden={flyoutHidden} style={gridStyle as CSSProperties}>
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
          <div className="mx-auto flex w-full flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-3 md:justify-start">
              <button type="button" onClick={() => setSidebarCollapsed((value) => !value)} aria-label={sidebarCollapsed ? 'Mở thanh bên' : 'Thu gọn thanh bên'}
                className="paper-button hidden rounded-lg border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-2 text-[var(--vault-muted)] md:inline-flex">
                <ChevronRight className={`h-4 w-4 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
              </button>
              <div className="md:hidden"><p className="font-serif text-xl font-semibold tracking-tight text-[#494235]">VAULT</p><p className="text-[11px] text-[#9a9183]">{allResources.length} mảnh ý tưởng của bạn</p></div>
              <div className="min-w-0 flex-1">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vault-muted)]" />
                  <input type="search" value={filter.query ?? ''} onChange={(event) => setFilter((previous) => ({ ...previous, query: event.target.value }))}
                    placeholder="Tìm ghi chú, màu, code, tag... (Ctrl+K)" aria-label="Tìm kiếm ghi chú" className="paper-control w-full rounded-xl py-2 pl-10 pr-4 text-sm" />
                </div>
                <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center">
                <form className="vault-quick-capture flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border px-2.5 py-1" onSubmit={(event) => {
                  event.preventDefault();
                  if (!quickCapture.trim() || quickCaptureSaving) return;
                  setQuickCaptureSaving(true);
                  void captureText(quickCapture)
                    .then(() => setQuickCapture(''))
                    .catch((error: unknown) =>
                      pushToast('error', error instanceof Error ? error.message : 'Không thể lưu nội dung.')
                    )
                    .finally(() => setQuickCaptureSaving(false));
                }}>
                  <span className="shrink-0 text-[var(--vault-accent)]">✧</span>
                  <input type="text" value={quickCapture} onChange={(event) => setQuickCapture(event.target.value)}
                    placeholder="Ghi nháp nhanh: dán URL, mã màu, code hoặc ý tưởng rồi Enter…"
                    aria-label="Ghi nháp nhanh" data-quick-capture-input className="min-w-0 flex-1 bg-transparent py-1 text-xs text-[var(--vault-ink)] outline-none placeholder:text-[var(--vault-muted)]" />
                  <button type="submit" disabled={!quickCapture.trim() || quickCaptureSaving} className="paper-button shrink-0 rounded-lg px-2 py-1 text-[10px] font-semibold disabled:cursor-wait disabled:opacity-50">{quickCaptureSaving ? 'Đang lưu…' : 'Lưu'}</button>
                </form>
                <div className="vault-type-pills flex min-w-0 items-center gap-1 overflow-x-auto pb-0.5 sm:mt-0" aria-label="Lọc theo loại tài nguyên">
                  {([{ id: 'all', label: 'All' }, { id: 'link', label: 'Links' }, { id: 'image', label: 'Images' }, { id: 'color', label: 'Colors' }, { id: 'text', label: 'Notes' }, { id: 'code', label: 'Code' }] as const).map((item) => (
                    <button key={item.id} type="button" onClick={() => setFilter((previous) => ({ ...previous, type: item.id, favoritesOnly: false, pinnedOnly: false }))}
                      aria-pressed={(filter.type ?? 'all') === item.id && !filter.favoritesOnly && !filter.pinnedOnly}
                      className="paper-button shrink-0 rounded-lg px-2 py-1 text-[11px] font-medium">{item.label}</button>
                  ))}
                </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <GridPopover size={gridPrefs.size} arrangeMode={preferences.arrangeMode}
                onChange={gridPrefs.saveSize} onPreset={gridPrefs.setPreset} onArrangeModeChange={setArrangeMode} />
              <button type="button"
                onClick={() => void setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
                aria-label={effectiveTheme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
                className="paper-button rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-2.5 text-[var(--vault-ink)]"
                title={effectiveTheme === 'dark' ? 'Light Paper' : 'Dark Paper'}>
                {effectiveTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              {(windowControls.isDesktop || windowControls.isBrowserSimulation) && <>
                {windowControls.mode === 'flyout' && <button type="button" onClick={() => void runWindowAction(() => windowControls.setPinned(!windowControls.isPinnedWindow))}
                  aria-pressed={windowControls.isPinnedWindow}
                  aria-label={windowControls.isPinnedWindow ? 'Bỏ ghim cửa sổ' : 'Ghim cửa sổ nổi'}
                  title={windowControls.isPinnedWindow ? 'Bỏ ghim cửa sổ' : 'Ghim cửa sổ nổi'}
                  className="paper-button rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-2.5 text-[var(--vault-ink)]">
                  <Pin className={`h-4 w-4 ${windowControls.isPinnedWindow ? 'fill-current' : ''}`} />
                </button>}
                <button type="button" onClick={toggleFlyoutMode}
                  aria-label={windowControls.mode === 'flyout' ? 'Mở rộng workspace' : 'Thu về Flyout'}
                  title={windowControls.mode === 'flyout' ? 'Mở rộng workspace · Alt + V' : 'Thu về Flyout · Alt + V'}
                  className="paper-button rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-2.5 text-[var(--vault-ink)]">
                  {windowControls.mode === 'flyout' ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
              </>}
              <button type="button" onClick={() => setCommandPaletteOpen(true)}
                aria-label="Mở Command Palette" title="Command Palette · Ctrl K"
                className="paper-button hidden rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] p-2.5 text-[var(--vault-ink)] sm:inline-flex">
                <Search className="h-4 w-4" />
              </button>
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

        <section className="mx-auto w-full px-2 py-3 md:px-3 md:py-4">
          <h1 className="mb-2 font-serif text-lg font-semibold tracking-tight text-[var(--vault-ink)]">Tất cả ghi chú</h1>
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
          <div className="mb-2 flex items-center justify-end"><span className="text-[10px] font-medium text-[var(--vault-muted)]">{filteredResources.length} tài nguyên</span></div>

          {!ready ? <div className="paper-surface rounded-2xl px-4 py-12 text-center text-xs text-[var(--vault-muted)]">Đang chuẩn bị VAULT...</div>
            : filteredResources.length === 0 ? <div className="paper-surface rounded-2xl border-dashed px-4 py-10 text-center md:py-14">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--vault-accent-soft)] text-[var(--vault-accent)]"><Plus className="h-5 w-5" /></div>
              <h3 className="text-base font-semibold text-[var(--vault-ink)]">{allResources.length === 0 ? 'Một trang giấy mới' : 'Không tìm thấy ghi chú'}</h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-[var(--vault-muted)]">{allResources.length === 0 ? 'Dán URL, mã màu, code hoặc ý tưởng vào Quick Scratchpad, hoặc nhấn Ctrl+V ở bất cứ đâu.' : 'Thử từ khóa khác hoặc bỏ bớt bộ lọc để tìm lại nội dung.'}</p>
              {allResources.length === 0 && <button type="button" onClick={openNewResource} className="paper-button mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--vault-accent)] px-4 py-2 text-xs font-semibold text-white"><Plus className="h-3.5 w-3.5" />Tạo ghi chú đầu tiên</button>}
            </div> : <div className="vault-resource-grid-viewport">
              <div ref={gridRef} className="vault-resource-grid" role="grid"
                aria-label={`Lưới tài nguyên ${gridPrefs.size.columns} cột × ${gridPrefs.size.rows} hàng`}
                aria-colcount={gridPrefs.size.columns} aria-rowcount={gridPrefs.size.rows}
                data-columns={gridPrefs.size.columns} data-rows={gridPrefs.size.rows}
                data-arranging={preferences.arrangeMode}>
              {orderedResources.map((resource, index) => <div key={resource.id}
                className={`vault-resource-grid-item ${dropTargetIndex === index ? 'is-drop-target' : ''} ${draggedResourceId === resource.id ? 'is-dragging' : ''}`}
                role="gridcell" aria-rowindex={Math.floor(index / gridPrefs.size.columns) + 1}
                aria-colindex={(index % gridPrefs.size.columns) + 1}
                data-resource-id={resource.id}
                draggable={preferences.arrangeMode}
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', resource.id);
                  setDraggedResourceId(resource.id);
                }}
                onDragOver={(event) => {
                  if (preferences.arrangeMode) {
                    event.preventDefault();
                    event.dataTransfer.dropEffect = 'move';
                  }
                }}
                onDragEnter={() => { if (preferences.arrangeMode) setDropTargetIndex(index); }}
                onDrop={(event) => handleResourceDrop(event, index)}
                onDragEnd={() => { setDraggedResourceId(null); setDropTargetIndex(null); }}
                onKeyDown={(event) => handleResourceKeyDown(event, resource.id, index)}
                tabIndex={preferences.arrangeMode ? 0 : -1}
                aria-label={preferences.arrangeMode ? resource.title + ', dùng Alt và phím mũi tên để sắp xếp' : undefined}>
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
              {Array.from(
                { length: Math.max(0, gridPrefs.size.columns * gridPrefs.size.rows - orderedResources.length) },
                (_, emptyIndex) => {
                  const index = orderedResources.length + emptyIndex;
                  return <div key={`empty-${index}`}
                    className={`vault-grid-empty-cell ${dropTargetIndex === index ? 'is-drop-target' : ''}`}
                    role="gridcell" aria-rowindex={Math.floor(index / gridPrefs.size.columns) + 1}
                    aria-colindex={(index % gridPrefs.size.columns) + 1}
                    aria-label={`Ô trống, hàng ${Math.floor(index / gridPrefs.size.columns) + 1}, cột ${(index % gridPrefs.size.columns) + 1}`}
                    data-empty-cell="true"
                    onDragOver={(event) => {
                      if (preferences.arrangeMode) {
                        event.preventDefault();
                        event.dataTransfer.dropEffect = 'move';
                      }
                    }}
                    onDragEnter={() => { if (preferences.arrangeMode) setDropTargetIndex(index); }}
                    onDrop={(event) => handleResourceDrop(event, index)} />;
                }
              )}
              </div>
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
        key={commandPaletteOpen ? 'open' : 'closed'}
        open={commandPaletteOpen}
        resources={allResources}
        onClose={() => setCommandPaletteOpen(false)}
        onCopyResource={async (resource) => {
          let value = '';
          switch (resource.type) {
            case 'link': value = resource.url; break;
            case 'color': value = resource.hex; break;
            case 'code': value = resource.code; break;
            case 'text': value = resource.content; break;
            case 'image': return;
          }
          if (!value) return;
          const copied = await ClipboardService.copyText(value);
          pushToast(copied ? 'success' : 'error', copied ? `Đã copy ${resource.title}.` : 'Không thể sao chép nội dung.');
        }}
        actions={commandActions}
      />
      <DynamicPill message={latestToast?.message ?? ''} type={latestToast?.type} actionLabel={latestToast?.actionLabel}
        isExiting={latestToast?.isExiting}
        onAction={latestToast?.onAction ? async () => {
          await latestToast.onAction?.();
          dismissToast(latestToast.id);
        } : undefined}
        onDismiss={latestToast ? () => dismissToast(latestToast.id) : undefined} />
    </div>
    {windowControls.isBrowserSimulation && windowControls.mode === 'flyout' && !flyoutHidden && !windowControls.isPinnedWindow && <button type="button" aria-label="Ẩn VAULT Flyout" className="vault-flyout-backdrop-hint" onClick={() => setFlyoutHidden(true)} />}
    {windowControls.isBrowserSimulation && windowControls.mode === 'flyout' && <div className="vault-simulated-tray-bar fixed bottom-0 inset-x-0 z-[50] flex h-12 items-center justify-between border-t px-4 select-none">
      <div className="flex items-center gap-2 text-xs text-[var(--vault-muted)]"><span className="logo-paper inline-flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold text-white">⊞</span><span className="hidden sm:inline">Windows Taskbar Preview</span></div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={toggleFlyoutVisibility} aria-pressed={!flyoutHidden} className="paper-button inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold"><span className="logo-paper inline-flex h-4 w-4 items-center justify-center rounded text-[9px] text-white">V</span> VAULT</button>
        <div className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[var(--vault-muted)]"><Wifi className="h-3.5 w-3.5"/><Volume2 className="h-3.5 w-3.5"/><BatteryCharging className="h-3.5 w-3.5"/></div>
        <span className="text-[11px] font-medium tabular-nums text-[var(--vault-ink)]">{new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit'}).format(new Date())}</span>
      </div>
    </div>}
    </>
  );
}

export default function App() {
  return <ErrorBoundary><VaultAppContent /></ErrorBoundary>;
}
