import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Grip, Grid2X2, X } from 'lucide-react';
import { GridSize } from '../../utils/GridDensityUtils';

interface GridPopoverProps {
  size: GridSize;
  arrangeMode: boolean;
  onChange: (size: GridSize) => void;
  onPreset: (preset: '3x3' | '5x5' | '7x7' | '9x9') => void;
  onArrangeModeChange: (arrangeMode: boolean) => void;
}

const PRESETS: Array<'3x3' | '5x5' | '7x7' | '9x9'> = ['3x3', '5x5', '7x7', '9x9'];
const POPOVER_WIDTH = 288;
const VIEWPORT_PADDING = 8;

export function GridPopover({ size, arrangeMode, onChange, onPreset, onArrangeModeChange }: GridPopoverProps) {
  const [open, setOpen] = useState(false);
  const [isPresent, setIsPresent] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [position, setPosition] = useState({ top: VIEWPORT_PADDING, left: VIEWPORT_PADDING });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const closePopover = useCallback(() => {
    if (closeTimeoutRef.current !== null) window.clearTimeout(closeTimeoutRef.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(false);
      setIsPresent(false);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
      setIsPresent(false);
      setIsClosing(false);
      closeTimeoutRef.current = null;
    }, 140);
  }, []);

  const togglePopover = () => {
    if (open && !isClosing) {
      closePopover();
      return;
    }
    if (closeTimeoutRef.current !== null) window.clearTimeout(closeTimeoutRef.current);
    setOpen(true);
    setIsPresent(true);
    setIsClosing(false);
  };

  useEffect(() => () => {
    if (closeTimeoutRef.current !== null) window.clearTimeout(closeTimeoutRef.current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closePopover();
      triggerRef.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open, closePopover]);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const eventPath = event.composedPath();
      const isInsidePanel = eventPath.some((target) =>
        target instanceof HTMLElement && target.classList.contains('vault-popover-panel')
      );
      const isInsideTrigger = triggerRef.current !== null && eventPath.includes(triggerRef.current);
      if (isInsidePanel || isInsideTrigger) return;
      closePopover();
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer, true);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer, true);
  }, [open, closePopover]);

  useEffect(() => {
    if (!open) return;

    const updatePosition = (event?: Event) => {
      const eventPath = event?.composedPath() ?? [];
      const isPopoverScroll = eventPath.some((target) =>
        target instanceof HTMLElement && target.classList.contains('vault-popover-panel')
      );
      if (isPopoverScroll) return;

      const bounds = triggerRef.current?.getBoundingClientRect();
      if (!bounds) return;

      const width = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2);
      const maxHeight = Math.min(384, window.innerHeight - VIEWPORT_PADDING * 2);
      const top = Math.min(
        bounds.bottom + VIEWPORT_PADDING,
        Math.max(VIEWPORT_PADDING, window.innerHeight - maxHeight - VIEWPORT_PADDING)
      );
      const left = Math.max(
        VIEWPORT_PADDING,
        Math.min(bounds.right - width, window.innerWidth - width - VIEWPORT_PADDING)
      );

      setPosition({ top, left });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  return (
    <div>
      <button ref={triggerRef} type="button" className="paper-button inline-flex items-center gap-2 rounded-xl border border-[var(--vault-line)] bg-[var(--vault-glass-strong)] px-3 py-2.5 text-xs text-[var(--vault-ink)]"
        aria-expanded={open && !isClosing} aria-label="Điều chỉnh lưới" onClick={togglePopover}>
        <Grid2X2 className="h-4 w-4" /> {size.columns}×{size.rows}
      </button>
      {isPresent && createPortal(
        <div ref={panelRef} className={`glass-panel vault-popover-panel fixed z-[80] overflow-y-auto rounded-2xl p-4 shadow-xl ${isClosing ? "vault-popover-panel--exiting" : ""}`}
          style={{
            top: position.top,
            left: position.left,
            width: `min(${POPOVER_WIDTH}px, calc(100vw - ${VIEWPORT_PADDING * 2}px))`,
            maxHeight: `calc(100dvh - ${VIEWPORT_PADDING * 2}px)`
          }}
          role="dialog" aria-label="Tùy chỉnh lưới">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Mật độ lưới</h2>
            <button type="button" className="paper-button rounded-lg p-1.5" aria-label="Đóng tùy chỉnh lưới" onClick={() => { closePopover(); triggerRef.current?.focus(); }}><X className="h-4 w-4" /></button>
          </div>
          <div className="mb-4 grid grid-cols-4 gap-1.5">
            {PRESETS.map((preset) => <button key={preset} type="button" onClick={() => onPreset(preset)}
              className={`paper-button rounded-lg border border-[var(--vault-line)] px-2 py-2 text-xs ${size.columns === Number(preset[0]) && size.rows === Number(preset[2]) ? 'bg-[var(--vault-accent)] text-white' : ''}`}>
              {preset.replace('x', '×')}
            </button>)}
          </div>
          <p className="mb-3 text-xs leading-relaxed text-[var(--vault-muted)]">
            Preset giữ nguyên số hàng và cột. Mỗi thẻ chiếm một ô vuông; nhấn tiêu đề để mở đầy đủ nội dung.
          </p>
          <button type="button" aria-pressed={arrangeMode} onClick={() => onArrangeModeChange(!arrangeMode)}
            className={`paper-button mb-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[var(--vault-line)] px-3 py-2 text-xs font-medium ${arrangeMode ? 'bg-[var(--vault-accent)] text-white' : 'text-[var(--vault-ink)]'}`}>
            <Grip className="h-4 w-4" />
            {arrangeMode ? 'Tắt sắp xếp thẻ' : 'Bật sắp xếp thẻ'}
          </button>
          <label className="mb-3 block text-xs">Cột ngang · {size.columns}
            <input className="mt-2 block w-full accent-[var(--vault-accent)]" type="range" min="2" max="10" value={size.columns}
              onChange={(event) => onChange({ ...size, columns: Number(event.target.value) })} />
          </label>
          <label className="block text-xs">Hàng dọc · {size.rows}
            <input className="mt-2 block w-full accent-[var(--vault-accent)]" type="range" min="2" max="10" value={size.rows}
              onChange={(event) => onChange({ ...size, rows: Number(event.target.value) })} />
          </label>
        </div>,
        document.body
      )}
    </div>
  );
}
