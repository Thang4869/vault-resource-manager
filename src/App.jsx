import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import MotionProvider from './motion/MotionProvider.jsx';
import MotionResourceCard from './motion/MotionResourceCard.jsx';
import {
  Link2, FileText, Plus, Search, Copy, Check, Pin, Trash2, ExternalLink,
  Sun, Moon, LayoutGrid, Move, X, Wifi, Volume2, BatteryCharging,
  Sparkles, Magnet, RotateCcw, Undo2, PanelBottomClose, Maximize2, Settings,
} from 'lucide-react';
import { INITIAL_ITEMS, MUTED_SWATCHES } from './constants/board.js';
import {
  normalizeUrl, getDomain, detectTypeFromText, safeLoad, safeSave, copyText,
  computeAutoPositions,
} from './utils/boardUtils.js';
import { toggleSelectedIds, restoreDeletedResources } from './utils/selection.js';
import ResourceCardContent from './components/ResourceCardContent.jsx';
import Toast from './components/Toast.jsx';
import ResourceEditor from './components/ResourceEditor.jsx';
import SettingsPanel from './components/SettingsPanel.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import { normalizeMotionSettings } from './utils/motionSettings.js';
import { mergeBackupItems, parseBackupItems } from './utils/backup.js';
import { getMagneticSnap } from './utils/magneticSnap.js';


export default function App() {
  const saved = useMemo(() => safeLoad(), []);
  const [items, setItems] = useState(saved?.items ?? INITIAL_ITEMS);
  const [dark, setDark] = useState(saved?.dark ?? false);
  const [flyout, setFlyout] = useState(saved?.flyout ?? false);
  const [viewMode, setViewMode] = useState(saved?.viewMode ?? 'board'); // 'board' | 'compact'
  const [snapGrid, setSnapGrid] = useState(saved?.snapGrid ?? true);
  const [motionSettings, setMotionSettings] = useState(() => normalizeMotionSettings(saved?.motion));
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [importMode, setImportMode] = useState('merge');
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [marquee, setMarquee] = useState(null);
  const marqueeRef = useRef(null);
  const [filterType, setFilterType] = useState('all'); // 'all' | 'link' | 'text' | 'color'
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastsRef = useRef(toasts);
  toastsRef.current = toasts;
  const [pendingDeleteIds, setPendingDeleteIds] = useState([]);
  const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false);
  const toastIdRef = useRef(0);
  const [zOrder, setZOrder] = useState([]);

  // Modal state; Motion links the source card and editor by layoutId.
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({ type: 'text', title: '', value: '', note: '', pinned: false });

  // Quick add bar state
  const [quickInput, setQuickInput] = useState('');

  // Pointer drag state on free board
  const boardRef = useRef(null);
  const fileInputRef = useRef(null);
  const dragRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const [flippedIds, setFlippedIds] = useState([]);
  const [cascadeEpoch, setCascadeEpoch] = useState(0);
  const [liquidEpoch, setLiquidEpoch] = useState(0);
  const [zoomEpoch, setZoomEpoch] = useState(0);

  useEffect(() => {
    setCascadeEpoch((epoch) => epoch + 1);
    setLiquidEpoch((epoch) => epoch + 1);
  }, [filterType, query, viewMode]);

  useEffect(() => {
    setZoomEpoch((epoch) => epoch + 1);
  }, [viewMode]);

  // Filter selection is animated with a shared layout element.

  const showToast = useCallback((message, options = {}) => {
    const nextToast = {
      id: ++toastIdRef.current,
      message,
      type: options.type ?? 'success',
      duration: options.duration ?? (options.undoItem || options.undoItems?.length ? 6000 : 3500),
      undoItem: options.undoItem ?? null,
      undoBeforeId: options.undoBeforeId ?? null,
      undoAfterId: options.undoAfterId ?? null,
      undoIndex: options.undoIndex ?? null,
      undoItems: options.undoItems ?? null,
    };

    setToasts((current) => {
      const undoable = current.filter((toastItem) => toastItem.undoItem || toastItem.undoItems?.length);
      const recent = current.filter((toastItem) => !toastItem.undoItem && !toastItem.undoItems?.length).slice(-3);
      return [...undoable, ...recent, nextToast];
    });
  }, []);

  const dismissToast = useCallback((toastId) => {
    setToasts((current) => current.filter((toastItem) => toastItem.id !== toastId));
  }, []);

  const handleToastDismiss = useCallback((toastId) => {
    const expiredToast = toastsRef.current.find((toastItem) => toastItem.id === toastId);
    const deletedIds = expiredToast?.undoItems?.map(({ item }) => item.id)
      ?? (expiredToast?.undoItem ? [expiredToast.undoItem.id] : []);

    if (deletedIds.length) {
      const deletedIdSet = new Set(deletedIds);
      setItems((current) => current.filter((item) => !deletedIdSet.has(item.id)));
      setPendingDeleteIds((current) => current.filter((id) => !deletedIdSet.has(id)));
    }
    dismissToast(toastId);
  }, [dismissToast]);

  // Persist locally
  useEffect(() => {
    safeSave({ items, dark, flyout, viewMode, snapGrid, motion: motionSettings });
  }, [items, dark, flyout, viewMode, snapGrid, motionSettings]);

  // Filtered items
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((it) => {
        if (filterType !== 'all' && it.type !== filterType) return false;
        if (!q) return true;
        return `${it.title} ${it.value} ${it.note || ''}`.toLowerCase().includes(q);
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [items, filterType, query]);

  const counts = useMemo(
    () => ({
      all: items.length,
      link: items.filter((i) => i.type === 'link').length,
      text: items.filter((i) => i.type === 'text').length,
      color: items.filter((i) => i.type === 'color').length,
    }),
    [items]
  );

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  useEffect(() => {
    setSelectedIds((current) => {
      const visibleIds = current.filter((id) => filteredItems.some((item) => item.id === id));
      return visibleIds.length === current.length ? current : visibleIds;
    });
  }, [filteredItems]);

  const toggleSelectedItem = (id) => setSelectedIds((current) => toggleSelectedIds(current, id));

  // Open the editor; Motion measures and interpolates the shared element.
  const openModal = useCallback((item = null) => {
    if (item) setFlippedIds((current) => current.filter((id) => id !== item.id));
    if (item) {
      setEditingItem(item);
      setForm({
        type: item.type,
        title: item.title || '',
        value: item.value || '',
        note: item.note || '',
        pinned: Boolean(item.pinned),
      });
    } else {
      setEditingItem(null);
      setForm({
        type: filterType === 'all' ? 'text' : filterType,
        title: '',
        value: filterType === 'color' ? '#8C775D' : '',
        note: '',
        pinned: false,
      });
    }
    setModalOpen(true);
  }, [filterType]);

  // Save add/edit
  const handleSave = () => {
    const cleanTitle = form.title.trim() || (form.type === 'color' ? form.value.trim() : form.value.trim().slice(0, 28)) || 'Mục mới';
    const cleanValue =
      form.type === 'link'
        ? normalizeUrl(form.value)
        : form.type === 'color'
        ? form.value.trim() || '#8C775D'
        : form.value.trim();

    if (editingItem) {
      setItems((prev) =>
        prev.map((it) =>
          it.id === editingItem.id
            ? { ...it, type: form.type, title: cleanTitle, value: cleanValue, note: form.note.trim(), pinned: form.pinned }
            : it
        )
      );
      showToast('Đã cập nhật', { type: 'update' });
    } else {
      const boardW = boardRef.current?.clientWidth || 680;
      const newItem = {
        id: `it_${Date.now()}`,
        type: form.type,
        title: cleanTitle,
        value: cleanValue,
        note: form.note.trim(),
        pinned: form.pinned,
        x: Math.max(20, Math.min(boardW - 220, 40 + (items.length % 4) * 32)),
        y: 28 + (items.length % 5) * 28,
      };
      setItems((prev) => [newItem, ...prev]);
      // Keep a newly created resource visible even when the current filters would hide it.
      setFilterType(form.type);
      setQuery('');
      showToast('Đã thêm lên board', { type: 'success' });
    }
    setModalOpen(false);
  };

  // Close the editor first so the shared card can return to its board geometry.
  const handleDelete = (id) => {
    const deletedIndex = items.findIndex((item) => item.id === id);
    if (deletedIndex < 0) return;

    const deletedItem = items[deletedIndex];
    const undoBeforeId = items[deletedIndex + 1]?.id ?? null;
    const undoAfterId = items[deletedIndex - 1]?.id ?? null;

    setModalOpen(false);
    window.setTimeout(() => {
      setPendingDeleteIds((current) => current.includes(id) ? current : [...current, id]);
      showToast(`Đã xóa "${deletedItem.title}"`, {
        type: 'delete',
        undoItem: deletedItem,
        undoBeforeId,
        undoAfterId,
        undoIndex: deletedIndex,
        duration: 6000,
      });
    }, motionSettings.enabled && motionSettings.sharedElementMorph ? 380 : 0);
  };

  const handleUndo = (toastId) => {
    const targetToast = toasts.find((toastItem) => toastItem.id === toastId);
    if (!targetToast?.undoItem && !targetToast?.undoItems?.length) return;

    if (targetToast.undoItems?.length) {
      const restoredIds = targetToast.undoItems.map(({ item }) => item.id);
      setPendingDeleteIds((current) => current.filter((id) => !restoredIds.includes(id)));
      setItems((current) => restoreDeletedResources(current, targetToast.undoItems));
      dismissToast(toastId);
      showToast(`Đã khôi phục ${targetToast.undoItems.length} mục`, { type: 'info', duration: 2200 });
      return;
    }

    const { undoItem, undoBeforeId, undoAfterId, undoIndex } = targetToast;
    setPendingDeleteIds((current) => current.filter((id) => id !== undoItem.id));
    setItems((current) => {
      if (current.some((item) => item.id === undoItem.id)) return current;
      const beforeIndex = undoBeforeId ? current.findIndex((item) => item.id === undoBeforeId) : -1;
      const afterIndex = undoAfterId ? current.findIndex((item) => item.id === undoAfterId) : -1;
      const insertAt = beforeIndex >= 0 ? beforeIndex : afterIndex >= 0 ? afterIndex + 1 : Math.min(undoIndex ?? current.length, current.length);
      return [...current.slice(0, insertAt), undoItem, ...current.slice(insertAt)];
    });
    dismissToast(toastId);
    showToast(`Đã hoàn tác "${undoItem.title}"`, { type: 'info', duration: 2200 });
  };

  // Quick Add / Auto-detect input
  const handleQuickAdd = (rawText) => {
    const text = (rawText ?? quickInput).trim();
    if (!text) return;
    const type = detectTypeFromText(text);
    const title =
      type === 'link'
        ? getDomain(text)
        : type === 'color'
        ? text.toUpperCase()
        : text.length > 30
        ? text.slice(0, 28) + '…'
        : text;
    const value =
      type === 'link'
        ? normalizeUrl(text)
        : type === 'color'
        ? text.toUpperCase()
        : text.length > 30
        ? text
        : '';

    const boardW = boardRef.current?.clientWidth || 680;
    const newItem = {
      id: `q_${Date.now()}`,
      type,
      title,
      value,
      note: '',
      pinned: false,
      x: Math.max(18, Math.round(Math.random() * Math.max(60, boardW - 230))),
      y: Math.max(18, 24 + (items.length % 4) * 34),
    };
    setItems((prev) => [newItem, ...prev]);
    setQuickInput('');
    showToast(`Đã nhận diện: ${type === 'link' ? 'Link' : type === 'color' ? 'Mã màu' : 'Văn bản'}`);
  };

  // Global keyboard shortcuts (Alt+V flyout, Ctrl+V smart paste outside input, Esc close modal)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (modalOpen) setModalOpen(false);
        if (bulkDeleteDialogOpen) setBulkDeleteDialogOpen(false);
        if (settingsOpen) setSettingsOpen(false);
        if (selectionMode) {
          setSelectionMode(false);
          setSelectedIds([]);
          setMarquee(null);
          marqueeRef.current = null;
        }
      }
      if (e.altKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        setFlyout((v) => !v);
      }
    };
    const onPaste = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const text = e.clipboardData?.getData('text');
      if (text && text.trim()) {
        handleQuickAdd(text);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('paste', onPaste);
    };
  });

  const handleBoardPointerDown = (event) => {
    if (event.button !== 0 || !selectionMode || event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const startX = event.clientX - rect.left;
    const startY = event.clientY - rect.top;
    marqueeRef.current = { startX, startY, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setMarquee({ left: startX, top: startY, width: 0, height: 0 });
  };

  const handleBoardPointerMove = (event) => {
    const start = marqueeRef.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setMarquee({ left: Math.min(start.startX, x), top: Math.min(start.startY, y), width: Math.abs(x - start.startX), height: Math.abs(y - start.startY) });
  };

  const handleBoardPointerUp = (event) => {
    const start = marqueeRef.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const boardRect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - boardRect.left;
    const y = event.clientY - boardRect.top;
    const left = boardRect.left + Math.min(start.startX, x);
    const right = boardRect.left + Math.max(start.startX, x);
    const top = boardRect.top + Math.min(start.startY, y);
    const bottom = boardRect.top + Math.max(start.startY, y);
    const ids = [...event.currentTarget.querySelectorAll('[data-resource-id]')]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.left < right && rect.right > left && rect.top < bottom && rect.bottom > top;
      })
      .map((element) => element.getAttribute('data-resource-id'));
    setSelectedIds(ids);
    marqueeRef.current = null;
    setMarquee(null);
  };

  // Free board pointer drag handlers
  const bringToFront = (id) => {
    setZOrder((prev) => [...prev.filter((x) => x !== id), id]);
  };

  const handlePointerDown = (e, item) => {
    if (e.button !== 0) return;
    if (selectionMode) {
      toggleSelectedItem(item.id);
      return;
    }
    if (viewMode !== 'board') return;
    if (e.target.closest('button') || e.target.closest('a')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    bringToFront(item.id);
    dragRef.current = {
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x ?? 24,
      origY: item.y ?? 24,
      moved: false,
      width: rect.width,
      height: rect.height,
    };
    setDraggingId(item.id);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const updateCardPointerEffects = (element, event, isDragging = false) => {
    const rect = element.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    element.style.setProperty('--mx', `${localX}px`);
    element.style.setProperty('--my', `${localY}px`);

    if (motionSettings.enabled && motionSettings.depthParallax && !isDragging) {
      const horizontal = Math.max(0, Math.min(1, localX / Math.max(rect.width, 1)));
      const vertical = Math.max(0, Math.min(1, localY / Math.max(rect.height, 1)));
      element.style.setProperty('--vault-tilt-x', `${((horizontal - 0.5) * 4).toFixed(2)}deg`);
      element.style.setProperty('--vault-tilt-y', `${((0.5 - vertical) * 4).toFixed(2)}deg`);
    } else {
      element.style.setProperty('--vault-tilt-x', '0deg');
      element.style.setProperty('--vault-tilt-y', '0deg');
    }
  };

  const resetCardPointerEffects = (element) => {
    element.style.setProperty('--vault-tilt-x', '0deg');
    element.style.setProperty('--vault-tilt-y', '0deg');
  };

  const handlePointerMove = (e, item) => {
    const drag = dragRef.current;
    const isDragging = Boolean(drag && drag.id === item.id);
    updateCardPointerEffects(e.currentTarget, e, isDragging);
    if (!isDragging) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;

    const boardRect = boardRef.current?.getBoundingClientRect();
    const maxX = boardRect ? Math.max(20, boardRect.width - drag.width - 10) : 900;
    const nx = Math.max(10, Math.min(maxX, drag.origX + dx));
    const ny = Math.max(10, drag.origY + dy);
    const canMagnetize = motionSettings.enabled && motionSettings.magneticSnap;
    const canGridSnap = snapGrid;
    let nextX = nx;
    let nextY = ny;

    if (canMagnetize || canGridSnap) {
      const targets = canMagnetize
        ? [...(boardRef.current?.querySelectorAll('[data-resource-id]') ?? [])]
            .filter((element) => element.getAttribute('data-resource-id') !== item.id)
            .map((element) => ({
              left: element.offsetLeft,
              top: element.offsetTop,
              width: element.offsetWidth,
              height: element.offsetHeight,
            }))
        : [];
      const snapped = getMagneticSnap({
        x: nx, y: ny, width: drag.width, height: drag.height,
        targets, gridSize: canGridSnap ? 16 : 0,
      });
      nextX = snapped.x;
      nextY = snapped.y;
      e.currentTarget.dataset.magneticSnap = String(snapped.snappedX || snapped.snappedY);
    } else {
      delete e.currentTarget.dataset.magneticSnap;
    }

    setItems((prev) => prev.map((it) => (
      it.id === item.id ? { ...it, x: nextX, y: nextY } : it
    )));
  };

  const handlePointerUp = (e, item) => {
    if (selectionMode) return;
    const drag = dragRef.current;
    if (drag && drag.id === item.id) {
      const wasClick = !drag.moved;
      dragRef.current = null;
      setDraggingId(null);
      delete e.currentTarget.dataset.magneticSnap;
      resetCardPointerEffects(e.currentTarget);
      if (wasClick && !e.target.closest('button') && !e.target.closest('a')) {
        openModal(item, e);
      }
    }
  };

  const handleAutoArrange = () => {
    const width = boardRef.current?.clientWidth || 720;
    setItems((prev) => computeAutoPositions(prev, width));
    showToast('Đã xếp gọn lại trên board');
  };

  const handleCopy = (item, e) => {
    e?.stopPropagation();
    const val = item.value || item.title;
    copyText(val);
    setCopiedId(item.id);
    showToast(`Đã sao chép ${item.type === 'color' ? val.toUpperCase() : ''}`.trim(), { type: 'copy' });
    setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1400);
  };

  const handleTogglePin = (id, e) => {
    e?.stopPropagation();
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, pinned: !it.pinned } : it)));
  };

  const handleCopySelected = () => {
    const selectedItems = items.filter((item) => selectedIdSet.has(item.id));
    if (!selectedItems.length) return;
    copyText(selectedItems.map((item) => item.value || item.title).join('\n'));
    showToast(`Đã sao chép ${selectedItems.length} mục`, { type: 'copy' });
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length) setBulkDeleteDialogOpen(true);
  };

  const handleConfirmDeleteSelected = () => {
    const deletedEntries = items.reduce((entries, item, index) => {
      if (selectedIdSet.has(item.id)) entries.push({ item, index });
      return entries;
    }, []);
    if (!deletedEntries.length) return;

    const deletedIds = deletedEntries.map(({ item }) => item.id);
    setPendingDeleteIds((current) => [...new Set([...current, ...deletedIds])]);
    setSelectedIds([]);
    setSelectionMode(false);
    setMarquee(null);
    marqueeRef.current = null;
    setBulkDeleteDialogOpen(false);
    showToast(`Đã xóa ${deletedEntries.length} mục`, {
      type: 'delete',
      undoItems: deletedEntries,
      duration: 6000,
    });
  };

  // Export JSON
  const handleExportJson = () => {
    const backup = {
      app: 'VAULT-GLASS',
      version: 1,
      exportedAt: new Date().toISOString(),
      items,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'vault-resources.json';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    showToast(`Đã tải bản sao lưu ${items.length} mục`);
  };

  const requestImportJson = (mode) => {
    if (mode === 'replace' && !window.confirm('Thay thế toàn bộ tài nguyên hiện tại bằng dữ liệu trong file JSON? Hành động này không thể tự hoàn tác.')) {
      return;
    }
    setImportMode(mode);
    fileInputRef.current?.click();
  };

  const handleImportJson = async (event) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      if (file.size > 10 * 1024 * 1024) throw new Error('File JSON vượt quá giới hạn 10 MB.');
      const parsed = JSON.parse(await file.text());
      const importedItems = parseBackupItems(parsed);
      const nextItems = importMode === 'replace'
        ? importedItems
        : mergeBackupItems(items, importedItems);

      setItems(nextItems);
      showToast(
        importMode === 'replace'
          ? `Đã thay thế bằng ${importedItems.length} mục`
          : `Đã gộp thêm ${importedItems.length} mục`,
        { type: 'success' }
      );
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'File JSON không hợp lệ', { type: 'error' });
    } finally {
      input.value = '';
    }
  };

  // Theme tokens
  const themeVars = dark
    ? {
        '--bg-a': '#1C1814',
        '--bg-b': '#14110E',
        '--glass': 'rgba(38, 33, 27, 0.56)',
        '--glass-strong': 'rgba(46, 39, 32, 0.80)',
        '--card': 'rgba(48, 41, 33, 0.52)',
        '--card-hover': 'rgba(62, 53, 43, 0.72)',
        '--ink': '#ECE2D2',
        '--ink-2': '#BFB19B',
        '--ink-3': '#8D7F6B',
        '--accent': '#C7B293',
        '--accent-ink': '#1A1612',
        '--border': 'rgba(232, 216, 188, 0.16)',
        '--border-strong': 'rgba(232, 216, 188, 0.30)',
        '--rim': 'rgba(255, 240, 216, 0.18)',
        '--spec': 'rgba(255, 238, 206, 0.20)',
        '--shadow': '0 14px 36px rgba(0, 0, 0, 0.42)',
      }
    : {
        '--bg-a': '#EAE0CE',
        '--bg-b': '#DFD1B8',
        '--glass': 'rgba(250, 244, 233, 0.50)',
        '--glass-strong': 'rgba(253, 249, 240, 0.78)',
        '--card': 'rgba(253, 248, 239, 0.48)',
        '--card-hover': 'rgba(255, 252, 245, 0.76)',
        '--ink': '#382E23',
        '--ink-2': '#625444',
        '--ink-3': '#8B7B67',
        '--accent': '#6E5B45',
        '--accent-ink': '#F9F3E7',
        '--border': 'rgba(104, 86, 62, 0.18)',
        '--border-strong': 'rgba(104, 86, 62, 0.34)',
        '--rim': 'rgba(255, 253, 247, 0.80)',
        '--spec': 'rgba(255, 254, 249, 0.68)',
        '--shadow': '0 14px 38px rgba(68, 52, 34, 0.12)',
      };

  // Board max height for smooth scrolling
  const boardHeight = useMemo(() => {
    const bottom = items.reduce((max, it) => Math.max(max, (it.y || 0) + 150), 480);
    return flyout ? Math.max(380, bottom) : Math.max(540, bottom);
  }, [items, flyout]);

  return (
    <MotionProvider enabled={motionSettings.enabled}>
    <div
      style={{
        ...themeVars,
        color: 'var(--ink)',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
      className={`relative min-h-screen w-full overflow-hidden select-none ${
        !motionSettings.enabled ? 'vault-motion-off' : [
          motionSettings.paperLift && 'vault-motion-paper-lift',
          motionSettings.staggerReveal && 'vault-motion-stagger-reveal',
          motionSettings.morphTransition && 'vault-motion-morph',
          motionSettings.toastMotion && 'vault-motion-toast',
          motionSettings.ambientMotion && 'vault-motion-ambient',
          motionSettings.zoomMorph && 'vault-motion-zoom',
          motionSettings.liquidDistortion && 'vault-motion-liquid',
          motionSettings.cardFlip && 'vault-motion-flip',
          motionSettings.depthParallax && 'vault-motion-depth',
          motionSettings.magneticSnap && 'vault-motion-magnetic',
          motionSettings.cascadeTransition && 'vault-motion-cascade',
        ].filter(Boolean).join(' ')
      }`}
    >
      <style>{`
        @keyframes orbFloat {
          from { transform: translate3d(-16px, -12px, 0) scale(1); }
          to { transform: translate3d(22px, 16px, 0) scale(1.08); }
        }
        .vault-motion-paper-lift .vault-glass-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), var(--spec), transparent 68%);
          opacity: 0;
          transition: opacity 0.22s ease;
        }
        .vault-motion-paper-lift .vault-glass-card:hover::after { opacity: 1; }
        .vault-motion-ambient .vault-orb { animation: orbFloat 20s ease-in-out infinite alternate; }
      `}</style>

      {/* Old paper translucent backdrop */}
      <div
        className="fixed inset-0 -z-10 transition-all duration-500"
        style={{
          background: `radial-gradient(640px 420px at 14% 18%, rgba(160,130,112,0.28), transparent 66%),
                       radial-gradient(560px 420px at 84% 20%, rgba(127,132,114,0.24), transparent 66%),
                       radial-gradient(rgba(104,86,62,0.11) 1px, transparent 1px),
                       linear-gradient(145deg, var(--bg-a), var(--bg-b))`,
          backgroundSize: '100% 100%, 100% 100%, 24px 24px, 100% 100%',
        }}
      />
      <div className="vault-orb fixed left-[10%] top-[18%] -z-10 h-72 w-72 rounded-full opacity-45 blur-3xl" style={{ background: '#C5B195' }} />
      <div className="vault-orb fixed right-[10%] bottom-[16%] -z-10 h-72 w-72 rounded-full opacity-35 blur-3xl" style={{ background: '#A7AD98', animationDelay: '-9s' }} />

      {/* Desktop hint when Flyout mode is active */}
      {flyout && (
        <div className="pointer-events-none fixed left-6 top-6 flex flex-col gap-3 opacity-60">
          <div className="flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs backdrop-blur-xl" style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}>
            <Sparkles className="h-3.5 w-3.5" />
            <span>Chế độ <strong>Dynamic Flyout</strong> (gắn góc phải như thanh Wifi / Loa / Pin)</span>
          </div>
          <div className="text-[11px] opacity-75">Nhấn <strong>Alt+V</strong> hoặc biểu tượng dưới khay taskbar để thu gọn / mở lại.</div>
        </div>
      )}

      {/* Main Morphing App Shell: Fullscreen <-> Bottom-right Windows 11 Flyout */}
      <div
        className="vault-morph-shell flex flex-col"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.28, 0.88, 0.24, 1)',
          position: flyout ? 'fixed' : 'relative',
          right: flyout ? 14 : 0,
          bottom: flyout ? 54 : 0,
          width: flyout ? 'min(440px, calc(100vw - 28px))' : '100%',
          height: flyout ? 'min(610px, calc(100vh - 72px))' : '100vh',
          padding: flyout ? 10 : 12,
          borderRadius: flyout ? 24 : 0,
          background: flyout ? 'var(--glass)' : 'transparent',
          border: flyout ? '1px solid var(--border-strong)' : 'none',
          boxShadow: flyout ? 'var(--shadow), inset 0 1px 0 var(--rim)' : 'none',
          backdropFilter: flyout ? 'blur(30px) saturate(145%)' : 'none',
          WebkitBackdropFilter: flyout ? 'blur(30px) saturate(145%)' : 'none',
          zIndex: 20,
        }}
      >
        {/* Top Glass Toolbar */}
        <header
          className="vault-glass-surface flex shrink-0 flex-wrap items-center gap-2 rounded-2xl border px-2.5 py-2"
          style={{
            background: 'var(--glass)',
            borderColor: 'var(--border)',
            boxShadow: 'inset 0 1px 0 var(--rim)',
          }}
        >
          <div className="flex items-center gap-2 pr-1">
            <span
              className="grid h-7 w-7 place-items-center rounded-xl text-xs font-bold shadow-sm"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              V
            </span>
            {!flyout && <span className="text-sm font-bold tracking-wide">VAULT</span>}
          </div>

          {/* Search */}
          <div className="relative min-w-[110px] flex-1 max-w-[240px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm link, ghi chú, màu..."
              className="vault-glass-input h-8 w-full rounded-xl border bg-white/25 pl-8 pr-2.5 text-xs outline-none transition focus:bg-white/40"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </div>

          {/* Elastic shared-element filter morph */}
          <div
            className="vault-glass-surface relative inline-flex items-center rounded-xl border p-0.5"
            style={{ borderColor: 'var(--border)', background: 'rgba(110,91,69,0.08)' }}
          >
            {[
              { id: 'all', label: `Tất cả` },
              { id: 'link', label: `Link` },
              { id: 'text', label: `Chữ` },
              { id: 'color', label: `Màu` },
            ].map((tab) => (
              <button
                key={tab.id}
                data-filter={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className="relative isolate rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors"
                style={{ color: filterType === tab.id ? 'var(--ink)' : 'var(--ink-2)' }}
              >
                {filterType === tab.id && motionSettings.enabled && motionSettings.morphTransition && (
                  <motion.span
                    layoutId="vault-filter-active-pill"
                    className="vault-filter-morph-pill"
                    transition={{ layout: { type: 'spring', stiffness: 145, damping: 18, mass: 0.95 }, default: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex-1" />

          {/* Mode Toggle: Free Board vs Compact Smart Grid */}
          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'board' ? 'compact' : 'board'))}
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-[11.5px] font-medium transition hover:opacity-90"
            style={{ background: 'var(--glass-strong)', borderColor: 'var(--border)' }}
            title="Chuyển giữa Board kéo thả tự do và Lưới gọn"
          >
            {viewMode === 'board' ? <Move className="h-3.5 w-3.5" /> : <LayoutGrid className="h-3.5 w-3.5" />}
            {!flyout && <span>{viewMode === 'board' ? 'Board tự do' : 'Lưới gọn'}</span>}
          </button>

          {viewMode === 'board' && !flyout && (
            <>
              <button
                type="button"
                onClick={() => setSnapGrid((s) => !s)}
                className="grid h-8 w-8 place-items-center rounded-xl border transition"
                style={{
                  background: snapGrid ? 'var(--glass-strong)' : 'transparent',
                  borderColor: snapGrid ? 'var(--border-strong)' : 'var(--border)',
                }}
                title={snapGrid ? 'Magnetic Drag: đang bật hít lưới 16px' : 'Magnetic Drag: tắt hít lưới'}
                aria-pressed={snapGrid}
              >
                <Magnet className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleAutoArrange}
                className="grid h-8 w-8 place-items-center rounded-xl border transition hover:opacity-80"
                style={{ borderColor: 'var(--border)' }}
                title="Tự xếp gọn trên board"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setSelectionMode((active) => !active);
              setSelectedIds([]);
              setMarquee(null);
              marqueeRef.current = null;
            }}
            aria-pressed={selectionMode}
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-[11.5px] font-medium transition"
            style={{ background: selectionMode ? 'var(--glass-strong)' : 'transparent', borderColor: selectionMode ? 'var(--border-strong)' : 'var(--border)' }}
            title="Bật chế độ chọn nhiều thẻ"
          >
            <Check className="h-3.5 w-3.5" />
            {!flyout && <span>{selectionMode ? 'Đang chọn' : 'Chọn nhiều'}</span>}
          </button>

          <button
            type="button"
            onClick={() => setFlyout((v) => !v)}
            className="grid h-8 w-8 place-items-center rounded-xl border transition"
            style={{
              background: flyout ? 'var(--glass-strong)' : 'transparent',
              borderColor: flyout ? 'var(--border-strong)' : 'var(--border)',
            }}
            title="Bật/tắt chế độ Flyout (Alt+V)"
          >
            {flyout ? <Maximize2 className="h-3.5 w-3.5" /> : <PanelBottomClose className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="grid h-8 w-8 place-items-center rounded-xl border transition"
            style={{ borderColor: 'var(--border)' }}
            title="Đổi giấy Sáng / Tối"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="grid h-8 w-8 place-items-center rounded-xl border transition"
            style={{ borderColor: 'var(--border)' }}
            title="Cài đặt VAULT"
            aria-label="Mở cài đặt VAULT"
          >
            <Settings className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => openModal(null, null)}
            className="inline-flex h-8 items-center gap-1 rounded-xl px-2.5 text-xs font-semibold shadow-sm transition active:scale-95"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <Plus className="h-3.5 w-3.5" />
            {!flyout && <span>Thêm</span>}
          </button>
        </header>

        {/* Quick Smart Paste / Add Bar */}
        <div className="mt-2 flex shrink-0 items-center gap-2">
          <div className="relative flex-1">
            <input
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleQuickAdd()}
              placeholder="Dán link, mã #HEX hoặc ghi chú nhanh rồi nhấn Enter (Ctrl+V tự nhận diện)..."
              className="vault-glass-input h-8 w-full rounded-xl border px-3 text-xs outline-none transition"
              style={{ background: 'var(--glass)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </div>
          <input ref={fileInputRef} type="file" accept="application/json,.json" className="hidden" onChange={handleImportJson} />
        </div>

        {/* Content Area: Free Board OR Compact Smart Grid */}
        {selectionMode && (
          <div className="mt-2 flex shrink-0 flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-xs" style={{ background: 'var(--glass-strong)', borderColor: 'var(--border)' }}>
            <span className="mr-auto font-semibold">{selectedIds.length} đã chọn</span>
            <button type="button" onClick={handleCopySelected} disabled={!selectedIds.length} className="inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 disabled:opacity-40" style={{ borderColor: 'var(--border)' }}><Copy className="h-3.5 w-3.5" /> Sao chép</button>
            <button type="button" onClick={handleDeleteSelected} disabled={!selectedIds.length} className="inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 disabled:opacity-40" style={{ borderColor: 'var(--border)' }}><Trash2 className="h-3.5 w-3.5" /> Xóa</button>
            <button type="button" onClick={() => setSelectedIds([])} disabled={!selectedIds.length} className="inline-flex h-8 items-center gap-1 rounded-lg px-2 disabled:opacity-40" title="Bỏ chọn tất cả"><X className="h-3.5 w-3.5" /> Bỏ chọn</button>
          </div>
        )}

        <main
          className="vault-content-stage vault-glass-surface relative mt-2 flex-1 overflow-auto rounded-2xl border"
          style={{
            borderColor: 'var(--border)',
            background: 'rgba(255,252,245,0.08)',
            animationName: motionSettings.enabled && motionSettings.zoomMorph
              ? (zoomEpoch % 2 ? 'vault-zoom-enter-a' : 'vault-zoom-enter-b')
              : 'none',
            animationDuration: '420ms',
            animationTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            className="vault-liquid-layer"
            aria-hidden="true"
            style={{
              animationName: motionSettings.enabled && motionSettings.liquidDistortion
                ? (liquidEpoch % 2 ? 'vault-liquid-wave-a' : 'vault-liquid-wave-b')
                : 'none',
            }}
          />
          {filteredItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center opacity-70">
              <Sparkles className="h-6 w-6 opacity-60" />
              <p className="text-sm font-medium">Chưa có mục nào khớp</p>
              <p className="text-xs">Dán trực tiếp link, mã #HEX hoặc nhấn Thêm để bắt đầu.</p>
            </div>
          ) : viewMode === 'board' ? (
            <div
              ref={boardRef}
              className="relative w-full"
              style={{ height: boardHeight, touchAction: selectionMode ? 'none' : 'auto' }}
              onPointerDown={handleBoardPointerDown}
              onPointerMove={handleBoardPointerMove}
              onPointerUp={handleBoardPointerUp}
              onPointerCancel={handleBoardPointerUp}
            >
              <AnimatePresence initial={false}>
              {filteredItems.map((item, index) => {
                const isDragging = draggingId === item.id;
                const zIdx = 10 + Math.max(0, zOrder.indexOf(item.id));
                const isShort =
                  (item.type === 'text' && !item.value && item.title.length <= 22) ||
                  (item.type === 'color' && !item.note && item.title.length <= 16);

                return (
                  <motion.div
                    key={item.id}
                    layout={motionSettings.enabled && motionSettings.morphTransition && !isDragging ? 'position' : false}
                    layoutId={motionSettings.enabled && motionSettings.sharedElementMorph ? `resource-${item.id}` : undefined}
                    initial={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.88, y: 18 } : false}
                    animate={{ opacity: pendingDeleteIds.includes(item.id) ? 0 : 1, scale: pendingDeleteIds.includes(item.id) ? 0.94 : isDragging ? 1.04 : 1, rotate: isDragging ? 0.6 : 0, y: pendingDeleteIds.includes(item.id) ? 6 : 0 }}
                    exit={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.92, y: 6, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } } : undefined}
                    transition={{ layout: { type: 'spring', stiffness: 300, damping: 30, mass: 0.9 }, opacity: { duration: pendingDeleteIds.includes(item.id) ? 6 : 0.42, ease: 'linear' }, scale: { duration: 0.46, ease: [0.22, 1, 0.36, 1] }, rotate: { duration: 0.15 }, y: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } }}
                    onPointerDown={(e) => handlePointerDown(e, item)}
                    onPointerMove={(e) => handlePointerMove(e, item)}
                    onPointerUp={(e) => handlePointerUp(e, item)}
                    onPointerLeave={(e) => resetCardPointerEffects(e.currentTarget)}
                    className={`vault-resource-card vault-cascade-item vault-glass-card vault-glass-surface group absolute overflow-hidden rounded-2xl border ${selectionMode ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'} ${isShort ? 'px-3 py-2' : 'p-2.5'}`}
                    data-resource-id={item.id}
                    data-selected={selectedIdSet.has(item.id) ? 'true' : 'false'}
                    data-dragging={isDragging ? 'true' : 'false'}
                    style={{
                      left: item.x ?? 24,
                      top: item.y ?? 24,
                      width: isShort ? 'auto' : item.type === 'text' && item.value.length > 70 ? 256 : 204,
                      maxWidth: 280,
                      zIndex: isDragging ? 999 : zIdx,
                      background: isDragging ? 'var(--card-hover)' : 'var(--card)',
                      borderColor: selectedIdSet.has(item.id) || isDragging || item.pinned ? 'var(--accent)' : 'var(--border)',
                      outline: selectedIdSet.has(item.id) ? '2px solid var(--accent)' : 'none',
                      outlineOffset: 2,
                      boxShadow: isDragging
                        ? '0 22px 48px rgba(40,30,18,0.24), inset 0 1px 0 var(--rim)'
                        : '0 8px 24px rgba(58,44,28,0.10), inset 0 1px 0 var(--rim)',
                      transition: isDragging ? 'box-shadow 0.15s ease, translate 0.15s ease, background 0.2s ease' : 'translate 0.2s cubic-bezier(0.2,0.7,0.2,1), background 0.2s ease',
                      animationName: motionSettings.enabled && motionSettings.cascadeTransition ? (cascadeEpoch % 2 ? 'vault-cascade-enter-a' : 'vault-cascade-enter-b') : 'none',
                      animationDuration: '380ms',
                      animationDelay: `${Math.min(index * 24, 280)}ms`,
                      animationFillMode: 'both',
                    }}
                  >
                    <MotionResourceCard item={item} flipped={flippedIds.includes(item.id)} onFlip={() => setFlippedIds((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])} flipEnabled={motionSettings.enabled && motionSettings.cardFlip && Boolean(item.value || item.note)} depthEnabled={motionSettings.enabled && motionSettings.depthParallax}>
                      <ResourceCardContent item={item} compact copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />
                    </MotionResourceCard>
                  </motion.div>
                );
              })}
              </AnimatePresence>
              {marquee && <div className="pointer-events-none absolute z-[1000] rounded-md border" style={{ left: marquee.left, top: marquee.top, width: marquee.width, height: marquee.height, background: 'color-mix(in srgb, var(--accent) 14%, transparent)', borderColor: 'var(--accent)' }} />}
            </div>
          ) : (
            /* Zero-waste Compact Smart View */
            <div className="flex flex-col gap-3 p-3">
              {/* Tiny pills strip */}
              <div className="flex flex-wrap items-center gap-1.5">
                <AnimatePresence initial={false}>
                {filteredItems
                  .filter(
                    (it) =>
                      (it.type === 'text' && !it.value && it.title.length <= 22) ||
                      (it.type === 'color' && !it.note && it.title.length <= 16)
                  )
                  .map((item, index) => (
                    <motion.button
                      key={item.id}
                      layout={motionSettings.enabled && motionSettings.morphTransition ? 'position' : false}
                      layoutId={motionSettings.enabled && motionSettings.sharedElementMorph ? `resource-${item.id}` : undefined}
                      initial={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.86, y: 14 } : false}
                      animate={{ opacity: pendingDeleteIds.includes(item.id) ? 0 : 1, scale: pendingDeleteIds.includes(item.id) ? 0.94 : 1, y: pendingDeleteIds.includes(item.id) ? 6 : 0 }}
                      exit={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.9, y: 4, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } } : undefined}
                      transition={{ layout: { type: 'spring', stiffness: 300, damping: 30, mass: 0.9 }, opacity: { duration: pendingDeleteIds.includes(item.id) ? 6 : 0.42, ease: 'linear' }, scale: { duration: 0.46, ease: [0.22, 1, 0.36, 1] }, y: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } }}
                      type="button"
                      onClick={() => selectionMode ? toggleSelectedItem(item.id) : openModal(item)}
                      aria-pressed={selectionMode ? selectedIdSet.has(item.id) : undefined}
                      className="vault-glass-card vault-cascade-item vault-glass-surface relative inline-flex h-8 w-fit max-w-[220px] items-center gap-1.5 overflow-hidden rounded-full border px-3 text-xs font-medium transition-colors"
                      style={{ background: 'var(--card)', borderColor: selectedIdSet.has(item.id) ? 'var(--accent)' : 'var(--border)', outline: selectedIdSet.has(item.id) ? '2px solid var(--accent)' : 'none', animationName: motionSettings.enabled && motionSettings.cascadeTransition ? (cascadeEpoch % 2 ? 'vault-cascade-enter-a' : 'vault-cascade-enter-b') : 'none', animationDuration: '380ms', animationDelay: `${Math.min(index * 24, 280)}ms`, animationFillMode: 'both' }}
                    >
                      <MotionResourceCard item={item} flipped={false} flipEnabled={false} depthEnabled={false}>
                        <ResourceCardContent item={item} compact copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />
                      </MotionResourceCard>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
              {/* Adaptive cards */}
              <div
                className="grid items-start gap-2.5"
                style={{
                  gridTemplateColumns: flyout ? 'repeat(2, minmax(0, 1fr))' : 'repeat(auto-fill, minmax(210px, 1fr))',
                  gridAutoFlow: 'dense',
                }}
              >
                <AnimatePresence initial={false}>
                {filteredItems
                  .filter(
                    (it) =>
                      !(
                        (it.type === 'text' && !it.value && it.title.length <= 22) ||
                        (it.type === 'color' && !it.note && it.title.length <= 16)
                      )
                  )
                  .map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout={motionSettings.enabled && motionSettings.morphTransition ? true : false}
                      layoutId={motionSettings.enabled && motionSettings.sharedElementMorph ? `resource-${item.id}` : undefined}
                      initial={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.88, y: 18 } : false}
                      animate={{ opacity: pendingDeleteIds.includes(item.id) ? 0 : 1, scale: pendingDeleteIds.includes(item.id) ? 0.94 : 1, y: pendingDeleteIds.includes(item.id) ? 6 : 0 }}
                      exit={motionSettings.enabled && motionSettings.morphTransition ? { opacity: 0, scale: 0.92, y: 6, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } } : undefined}
                      transition={{ layout: { type: 'spring', stiffness: 300, damping: 30, mass: 0.9 }, opacity: { duration: pendingDeleteIds.includes(item.id) ? 6 : 0.42, ease: 'linear' }, scale: { duration: 0.46, ease: [0.22, 1, 0.36, 1] }, y: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } }}
                      onClick={() => selectionMode ? toggleSelectedItem(item.id) : openModal(item)}
                      aria-pressed={selectionMode ? selectedIdSet.has(item.id) : undefined}
                      onPointerMove={(e) => updateCardPointerEffects(e.currentTarget, e)}
                      onPointerLeave={(e) => resetCardPointerEffects(e.currentTarget)}
                      className="vault-glass-card vault-cascade-item vault-glass-surface group relative cursor-pointer overflow-hidden rounded-2xl border p-2.5 transition-colors"
                      style={{
                        background: 'var(--card)',
                        borderColor: selectedIdSet.has(item.id) ? 'var(--accent)' : 'var(--border)',
                        outline: selectedIdSet.has(item.id) ? '2px solid var(--accent)' : 'none',
                        boxShadow: 'inset 0 1px 0 var(--rim)',
                        animationName: motionSettings.enabled && motionSettings.cascadeTransition ? (cascadeEpoch % 2 ? 'vault-cascade-enter-a' : 'vault-cascade-enter-b') : 'none',
                        animationDuration: '380ms',
                        animationDelay: `${Math.min(index * 24, 280)}ms`,
                        animationFillMode: 'both',
                      }}
                    >
                      <MotionResourceCard item={item} flipped={flippedIds.includes(item.id)} onFlip={() => setFlippedIds((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])} flipEnabled={motionSettings.enabled && motionSettings.cardFlip} depthEnabled={motionSettings.enabled && motionSettings.depthParallax}>
                        <ResourceCardContent item={item} copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />
                      </MotionResourceCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </main>

        {/* Compact Status Footer */}
        <footer className="mt-1.5 flex shrink-0 items-center justify-between px-1 text-[11px]" style={{ color: 'var(--ink-3)' }}>
          <span>
            {counts.all} mục · {counts.link} link · {counts.text} chữ · {counts.color} màu
          </span>
          <span>{selectionMode ? (viewMode === 'board' ? 'Kéo trên vùng trống để khoanh chọn' : 'Nhấp thẻ để chọn hoặc bỏ chọn') : (viewMode === 'board' ? 'Kéo thả tự do • Nhấp để sửa' : 'Xếp gọn thông minh')}</span>
        </footer>
      </div>

      {/* Simulated Windows 11 Taskbar Tray Pill (visible in Flyout mode) */}
      <div
        className="vault-glass-surface fixed bottom-0 left-0 right-0 z-30 flex h-10 items-center justify-end gap-3 border-t px-4 text-xs transition-transform duration-300"
        style={{
          background: 'var(--glass)',
          borderColor: 'var(--border)',
          transform: flyout ? 'translateY(0)' : 'translateY(100%)',
        }}
      >
        <div className="flex items-center gap-2.5 opacity-75">
          <Wifi className="h-3.5 w-3.5" />
          <Volume2 className="h-3.5 w-3.5" />
          <BatteryCharging className="h-3.5 w-3.5" />
        </div>
        <button
          type="button"
          onClick={() => setFlyout((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-90"
          style={{ background: 'var(--glass-strong)', borderColor: 'var(--border-strong)' }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
          VAULT
        </button>
      </div>

      <ResourceEditor modalOpen={modalOpen} onClose={() => setModalOpen(false)} editingItem={editingItem} form={form} setForm={setForm} onDelete={handleDelete} onSave={handleSave} mutedSwatches={MUTED_SWATCHES} motionEnabled={motionSettings.enabled && (motionSettings.morphTransition || motionSettings.zoomMorph)} sharedElementMotionEnabled={motionSettings.sharedElementMorph} />
      {settingsOpen && (
        <SettingsPanel
          motion={motionSettings}
          onMotionChange={setMotionSettings}
          onExportJson={handleExportJson}
          onImportJson={requestImportJson}
          onClose={() => setSettingsOpen(false)}
        />
      )}
      <Toast toasts={toasts} onDismiss={handleToastDismiss} onUndo={handleUndo} motionEnabled={motionSettings.enabled && motionSettings.toastMotion} />
      <ConfirmDialog
        open={bulkDeleteDialogOpen}
        title="Xóa nhiều tài nguyên?"
        description={`Bạn sắp xóa ${selectedIds.length} tài nguyên đã chọn. Bạn có thể hoàn tác trong 6 giây.`}
        confirmLabel={`Xóa ${selectedIds.length} mục`}
        onCancel={() => setBulkDeleteDialogOpen(false)}
        onConfirm={handleConfirmDeleteSelected}
      />
    </div>
    </MotionProvider>
  );
}