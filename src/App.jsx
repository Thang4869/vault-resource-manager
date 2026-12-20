import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Link2, FileText, Palette, Plus, Search, Copy, Check, Pin, Trash2, ExternalLink,
  Sun, Moon, LayoutGrid, Move, Download, Upload, X, Wifi, Volume2, BatteryCharging,
  Sparkles, Magnet, RotateCcw, Undo2, PanelBottomClose, Maximize2,
} from 'lucide-react';
import { INITIAL_ITEMS, MUTED_SWATCHES } from './constants/board.js';
import {
  normalizeUrl, getDomain, detectTypeFromText, safeLoad, safeSave, copyText,
  computeAutoPositions, hexToVarName,
} from './utils/boardUtils.js';
import ResourceCardContent from './components/ResourceCardContent.jsx';
import Toast from './components/Toast.jsx';


export default function App() {
  const saved = useMemo(() => safeLoad(), []);
  const [items, setItems] = useState(saved?.items ?? INITIAL_ITEMS);
  const [dark, setDark] = useState(saved?.dark ?? false);
  const [flyout, setFlyout] = useState(saved?.flyout ?? false);
  const [viewMode, setViewMode] = useState(saved?.viewMode ?? 'board'); // 'board' | 'compact'
  const [snapGrid, setSnapGrid] = useState(saved?.snapGrid ?? true);
  const [filterType, setFilterType] = useState('all'); // 'all' | 'link' | 'text' | 'color'
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState(null);
  const [undoStack, setUndoStack] = useState(null);
  const [zOrder, setZOrder] = useState([]);

  // Modal state with morph origin
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [morphOrigin, setMorphOrigin] = useState({ x: 0, y: 0, scale: 0.9 });
  const [form, setForm] = useState({ type: 'text', title: '', value: '', note: '', pinned: false });

  // Quick add bar state
  const [quickInput, setQuickInput] = useState('');

  // Pointer drag state on free board
  const boardRef = useRef(null);
  const fileInputRef = useRef(null);
  const dragRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);

  // Morphing tab pill indicator refs
  const filterGroupRef = useRef(null);
  const [filterPillStyle, setFilterPillStyle] = useState({ left: 2, width: 52 });

  const showToast = useCallback((message, allowUndo = false) => {
    setToast({ message, allowUndo, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.allowUndo ? 4500 : 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // Persist locally
  useEffect(() => {
    safeSave({ items, dark, flyout, viewMode, snapGrid });
  }, [items, dark, flyout, viewMode, snapGrid]);

  // Measure morphing filter pill
  useEffect(() => {
    const group = filterGroupRef.current;
    if (!group) return;
    const activeBtn = group.querySelector(`[data-filter="${filterType}"]`);
    if (activeBtn) {
      setFilterPillStyle({ left: activeBtn.offsetLeft, width: activeBtn.offsetWidth });
    }
  }, [filterType, flyout]);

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

  // Open modal with card-to-modal morph origin
  const openModal = useCallback((item = null, e = null) => {
    if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setMorphOrigin({
        x: rect.left + rect.width / 2 - cx,
        y: rect.top + rect.height / 2 - cy,
        scale: Math.max(0.25, Math.min(0.85, rect.width / 420)),
      });
    } else {
      setMorphOrigin({ x: 0, y: 24, scale: 0.92 });
    }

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
      showToast('Đã cập nhật');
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
      showToast('Đã thêm lên board');
    }
    setModalOpen(false);
  };

  // Delete with Undo
  const handleDelete = (id) => {
    setUndoStack(items);
    setItems((prev) => prev.filter((it) => it.id !== id));
    setModalOpen(false);
    showToast('Đã xóa mục', true);
  };

  const handleUndo = () => {
    if (!undoStack) return;
    setItems(undoStack);
    setUndoStack(null);
    setToast(null);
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
      if (e.key === 'Escape' && modalOpen) setModalOpen(false);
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

  // Free board pointer drag handlers
  const bringToFront = (id) => {
    setZOrder((prev) => [...prev.filter((x) => x !== id), id]);
  };

  const handlePointerDown = (e, item) => {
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

  const handlePointerMove = (e, item) => {
    // Update mouse-following specular highlight
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);

    const drag = dragRef.current;
    if (!drag || drag.id !== item.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;

    const boardRect = boardRef.current?.getBoundingClientRect();
    const maxX = boardRect ? Math.max(20, boardRect.width - drag.width - 10) : 900;
    let nx = Math.max(10, Math.min(maxX, drag.origX + dx));
    let ny = Math.max(10, drag.origY + dy);
    if (snapGrid) {
      nx = Math.round(nx / 16) * 16;
      ny = Math.round(ny / 16) * 16;
    }

    setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, x: nx, y: ny } : it)));
  };

  const handlePointerUp = (e, item) => {
    const drag = dragRef.current;
    if (drag && drag.id === item.id) {
      const wasClick = !drag.moved;
      dragRef.current = null;
      setDraggingId(null);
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
    showToast(`Đã sao chép ${item.type === 'color' ? val.toUpperCase() : ''}`.trim());
    setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1400);
  };

  const handleTogglePin = (id, e) => {
    e?.stopPropagation();
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, pinned: !it.pinned } : it)));
  };

  // Export JSON
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ app: 'VAULT-GLASS', version: 1, items }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vault-resources.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file JSON');
  };

  // Export CSS Color Variables
  const handleExportCss = () => {
    const colors = items.filter((i) => i.type === 'color');
    if (!colors.length) {
      showToast('Chưa có mã màu nào');
      return;
    }
    const lines = colors.map((c, idx) => `  --${hexToVarName(c.title, idx)}: ${c.value};`);
    const css = `:root {\n${lines.join('\n')}\n}`;
    copyText(css);
    showToast(`Đã chép ${colors.length} biến màu CSS`);
  };

  // Import JSON
  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const list = Array.isArray(parsed) ? parsed : parsed.items;
        if (!Array.isArray(list)) throw new Error('bad');
        const cleaned = list
          .filter((x) => x && ['link', 'text', 'color'].includes(x.type))
          .map((x, idx) => ({
            id: x.id || `imp_${Date.now()}_${idx}`,
            type: x.type,
            title: String(x.title || 'Mục nhập'),
            value: String(x.value || ''),
            note: String(x.note || ''),
            pinned: Boolean(x.pinned),
            x: typeof x.x === 'number' ? x.x : 24 + (idx % 4) * 190,
            y: typeof x.y === 'number' ? x.y : 24 + Math.floor(idx / 4) * 100,
          }));
        setItems(cleaned);
        showToast(`Đã nhập ${cleaned.length} mục`);
      } catch {
        showToast('File JSON không hợp lệ');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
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
    <div
      style={{
        ...themeVars,
        color: 'var(--ink)',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
      className="relative min-h-screen w-full overflow-hidden select-none"
    >
      <style>{`
        @keyframes orbFloat {
          from { transform: translate3d(-16px, -12px, 0) scale(1); }
          to { transform: translate3d(22px, 16px, 0) scale(1.08); }
        }
        @keyframes modalMorphIn {
          from { opacity: 0; transform: translate(var(--ox, 0px), var(--oy, 20px)) scale(var(--os, 0.85)); }
          to { opacity: 1; transform: translate(0px, 0px) scale(1); }
        }
        .vault-glass-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), var(--spec), transparent 68%);
          opacity: 0;
          transition: opacity 0.22s ease;
        }
        .vault-glass-card:hover::after { opacity: 1; }
        .vault-orb { animation: orbFloat 20s ease-in-out infinite alternate; }
        .vault-modal-morph {
          animation: modalMorphIn 0.34s cubic-bezier(0.22, 1.18, 0.32, 1) both;
        }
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
        className="flex flex-col transition-all duration-500"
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
          className="flex shrink-0 flex-wrap items-center gap-2 rounded-2xl border px-2.5 py-2 backdrop-blur-xl"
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
              className="h-8 w-full rounded-xl border bg-white/25 pl-8 pr-2.5 text-xs outline-none transition focus:bg-white/40"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </div>

          {/* Morphing Type Filter Pill */}
          <div
            ref={filterGroupRef}
            className="relative inline-flex items-center rounded-xl border p-0.5"
            style={{ borderColor: 'var(--border)', background: 'rgba(110,91,69,0.08)' }}
          >
            <div
              className="pointer-events-none absolute bottom-0.5 top-0.5 rounded-lg border shadow-sm transition-all duration-300"
              style={{
                left: filterPillStyle.left,
                width: filterPillStyle.width,
                background: 'var(--glass-strong)',
                borderColor: 'var(--border)',
                transitionTimingFunction: 'cubic-bezier(0.22, 1.3, 0.36, 1)',
              }}
            />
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
                className="relative z-10 rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors"
                style={{ color: filterType === tab.id ? 'var(--ink)' : 'var(--ink-2)' }}
              >
                {tab.label}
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
                title={snapGrid ? 'Đang bật Hít lưới' : 'Tắt Hít lưới'}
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
              className="h-8 w-full rounded-xl border px-3 text-xs outline-none backdrop-blur-xl transition"
              style={{ background: 'var(--glass)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </div>
          {!flyout && (
            <div className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--ink-2)' }}>
              <button
                type="button"
                onClick={handleExportCss}
                className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 backdrop-blur-xl transition hover:opacity-80"
                style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}
                title="Sao chép biến màu CSS"
              >
                <Palette className="h-3.5 w-3.5" />
                <span>CSS</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="grid h-8 w-8 place-items-center rounded-xl border backdrop-blur-xl transition hover:opacity-80"
                style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}
                title="Xuất JSON"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="grid h-8 w-8 place-items-center rounded-xl border backdrop-blur-xl transition hover:opacity-80"
                style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}
                title="Nhập JSON"
              >
                <Upload className="h-3.5 w-3.5" />
              </button>
              <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportJson} />
            </div>
          )}
        </div>

        {/* Content Area: Free Board OR Compact Smart Grid */}
        <main className="mt-2 flex-1 overflow-auto rounded-2xl border backdrop-blur-md" style={{ borderColor: 'var(--border)', background: 'rgba(255,252,245,0.08)' }}>
          {filteredItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center opacity-70">
              <Sparkles className="h-6 w-6 opacity-60" />
              <p className="text-sm font-medium">Chưa có mục nào khớp</p>
              <p className="text-xs">Dán trực tiếp link, mã #HEX hoặc nhấn Thêm để bắt đầu.</p>
            </div>
          ) : viewMode === 'board' ? (
            <div ref={boardRef} className="relative w-full" style={{ height: boardHeight }}>
              {filteredItems.map((item) => {
                const isDragging = draggingId === item.id;
                const zIdx = 10 + Math.max(0, zOrder.indexOf(item.id));
                const isShort =
                  (item.type === 'text' && !item.value && item.title.length <= 22) ||
                  (item.type === 'color' && !item.note && item.title.length <= 16);

                return (
                  <div
                    key={item.id}
                    onPointerDown={(e) => handlePointerDown(e, item)}
                    onPointerMove={(e) => handlePointerMove(e, item)}
                    onPointerUp={(e) => handlePointerUp(e, item)}
                    className={`vault-glass-card group absolute cursor-grab overflow-hidden rounded-2xl border backdrop-blur-xl active:cursor-grabbing ${
                      isShort ? 'px-3 py-2' : 'p-2.5'
                    }`}
                    style={{
                      left: item.x ?? 24,
                      top: item.y ?? 24,
                      width: isShort ? 'auto' : item.type === 'text' && item.value.length > 70 ? 256 : 204,
                      maxWidth: 280,
                      zIndex: isDragging ? 999 : zIdx,
                      background: isDragging ? 'var(--card-hover)' : 'var(--card)',
                      borderColor: isDragging || item.pinned ? 'var(--border-strong)' : 'var(--border)',
                      boxShadow: isDragging
                        ? '0 22px 48px rgba(40,30,18,0.24), inset 0 1px 0 var(--rim)'
                        : '0 8px 24px rgba(58,44,28,0.10), inset 0 1px 0 var(--rim)',
                      transform: isDragging ? 'scale(1.04) rotate(0.6deg)' : 'scale(1)',
                      transition: isDragging ? 'box-shadow 0.15s ease, transform 0.15s ease' : 'left 0.36s cubic-bezier(0.28,0.88,0.24,1), top 0.36s cubic-bezier(0.28,0.88,0.24,1), transform 0.2s ease, background 0.2s ease',
                    }}
                  >
                    {<ResourceCardContent item={item} compact copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Zero-waste Compact Smart View */
            <div className="flex flex-col gap-3 p-3">
              {/* Tiny pills strip */}
              <div className="flex flex-wrap items-center gap-1.5">
                {filteredItems
                  .filter(
                    (it) =>
                      (it.type === 'text' && !it.value && it.title.length <= 22) ||
                      (it.type === 'color' && !it.note && it.title.length <= 16)
                  )
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => openModal(item, e)}
                      className="vault-glass-card relative inline-flex h-8 w-fit max-w-[220px] items-center gap-1.5 overflow-hidden rounded-full border px-3 text-xs font-medium backdrop-blur-xl transition hover:-translate-y-0.5"
                      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
                    >
                      {<ResourceCardContent item={item} compact copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />}
                    </button>
                  ))}
              </div>
              {/* Adaptive cards */}
              <div
                className="grid items-start gap-2.5"
                style={{
                  gridTemplateColumns: flyout ? 'repeat(2, minmax(0, 1fr))' : 'repeat(auto-fill, minmax(210px, 1fr))',
                  gridAutoFlow: 'dense',
                }}
              >
                {filteredItems
                  .filter(
                    (it) =>
                      !(
                        (it.type === 'text' && !it.value && it.title.length <= 22) ||
                        (it.type === 'color' && !it.note && it.title.length <= 16)
                      )
                  )
                  .map((item) => (
                    <div
                      key={item.id}
                      onClick={(e) => openModal(item, e)}
                      onPointerMove={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                      }}
                      className="vault-glass-card group relative cursor-pointer overflow-hidden rounded-2xl border p-2.5 backdrop-blur-xl transition hover:-translate-y-0.5"
                      style={{
                        background: 'var(--card)',
                        borderColor: 'var(--border)',
                        boxShadow: 'inset 0 1px 0 var(--rim)',
                      }}
                    >
                      {<ResourceCardContent item={item} copiedId={copiedId} onCopy={handleCopy} onTogglePin={handleTogglePin} />}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </main>

        {/* Compact Status Footer */}
        <footer className="mt-1.5 flex shrink-0 items-center justify-between px-1 text-[11px]" style={{ color: 'var(--ink-3)' }}>
          <span>
            {counts.all} mục · {counts.link} link · {counts.text} chữ · {counts.color} màu
          </span>
          <span>{viewMode === 'board' ? 'Kéo thả tự do • Nhấp để sửa' : 'Xếp gọn thông minh'}</span>
        </footer>
      </div>

      {/* Simulated Windows 11 Taskbar Tray Pill (visible in Flyout mode) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 flex h-10 items-center justify-end gap-3 border-t px-4 text-xs backdrop-blur-2xl transition-transform duration-300"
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

      {/* Card-to-Modal Morph Editor */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="vault-modal-morph flex w-full max-w-md flex-col gap-3 rounded-3xl border p-4 backdrop-blur-2xl"
            style={{
              '--ox': `${morphOrigin.x}px`,
              '--oy': `${morphOrigin.y}px`,
              '--os': `${morphOrigin.scale}`,
              background: 'var(--glass-strong)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow), inset 0 1px 0 var(--rim)',
            }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">{editingItem ? 'Sửa tài nguyên' : 'Thêm tài nguyên mới'}</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="grid h-7 w-7 place-items-center rounded-lg hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Type selector */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border p-1" style={{ borderColor: 'var(--border)' }}>
              {[
                { id: 'link', label: 'Link', icon: Link2 },
                { id: 'text', label: 'Văn bản', icon: FileText },
                { id: 'color', label: 'Mã màu', icon: Palette },
              ].map((t) => {
                const Icon = t.icon;
                const active = form.type === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type: t.id }))}
                    className="flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition"
                    style={{
                      background: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-2)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {form.type === 'color' && (
              <div className="flex items-center gap-2">
                <div
                  className="h-10 flex-1 rounded-xl border shadow-inner"
                  style={{ background: form.value || '#8C775D', borderColor: 'var(--border)' }}
                />
                <div className="flex gap-1">
                  {MUTED_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, value: hex }))}
                      className="h-6 w-6 rounded-full border border-black/15 transition hover:scale-110"
                      style={{ background: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            )}

            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder={form.type === 'color' ? 'Tên màu (ví dụ: Warm Sepia)' : 'Tiêu đề ngắn gọn'}
              className="h-9 w-full rounded-xl border bg-white/30 px-3 text-xs outline-none"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            />

            {form.type === 'text' ? (
              <textarea
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
                placeholder="Nội dung chi tiết (để trống nếu chỉ cần ghi chú 2–3 chữ)"
                rows={4}
                className="w-full resize-none rounded-xl border bg-white/30 p-3 text-xs outline-none"
                style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            ) : (
              <input
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
                placeholder={form.type === 'link' ? 'https://example.com' : '#8C775D'}
                className="h-9 w-full rounded-xl border bg-white/30 px-3 font-mono text-xs outline-none"
                style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            )}

            {form.type !== 'text' && (
              <input
                value={form.note}
                onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                placeholder="Ghi chú ngắn (tùy chọn)"
                className="h-8 w-full rounded-xl border bg-white/25 px-3 text-xs outline-none"
                style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            )}

            <div className="mt-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {editingItem && (
                  <button
                    type="button"
                    onClick={() => handleDelete(editingItem.id)}
                    className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs text-[#8f4c3f] transition hover:bg-red-500/10"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Xóa
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, pinned: !f.pinned }))}
                  className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs transition"
                  style={{
                    borderColor: form.pinned ? 'var(--border-strong)' : 'var(--border)',
                    background: form.pinned ? 'var(--glass)' : 'transparent',
                  }}
                >
                  <Pin className="h-3.5 w-3.5" fill={form.pinned ? 'currentColor' : 'none'} />
                  {form.pinned ? 'Đã ghim' : 'Ghim'}
                </button>
              </div>
              <button
                type="button"
                onClick={handleSave}
                className="h-8 rounded-xl px-4 text-xs font-semibold transition active:scale-95"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                Lưu lại
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} undoStack={undoStack} onUndo={handleUndo} />
    </div>
  );
}