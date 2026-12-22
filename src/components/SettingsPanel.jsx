import React, { useState } from 'react';
import { AnimatePresence, motion as motionElement } from 'motion/react';
import {
  Download, Upload, X, Sparkles, Layers3, MoveUp, AppWindow,
  Bell, Sun, ChevronDown, Magnet, Check,
} from 'lucide-react';
import { THEME_OPTIONS } from '../themes/themeTokens.js';

const MOTION_OPTIONS = [
  { key: 'paperLift', label: 'Paper Lift', description: 'Hiệu ứng nâng nhẹ khi rê chuột lên thẻ.', Icon: MoveUp },
  { key: 'ambientMotion', label: 'Ambient Motion', description: 'Chuyển động chậm của các vùng sáng nền.', Icon: Sun },
  { key: 'staggerReveal', label: 'Stagger Reveal', description: 'Hiệu ứng xuất hiện lần lượt của các thẻ.', Icon: Layers3 },
  { key: 'morphTransition', label: 'Layout & Filter Morph', description: 'Thẻ tự chuyển vị trí, kích thước khi lọc, sắp xếp hoặc thêm/xóa.', Icon: AppWindow },
  { key: 'sharedElementMorph', label: 'Shared Element Morph', description: 'Biến thẻ tài nguyên thành cửa sổ chỉnh sửa và quay lại.', Icon: Layers3 },
  { key: 'toastMotion', label: 'Toast Motion', description: 'Chuyển động thông báo và thanh thời gian.', Icon: Bell },
  { key: 'depthParallax', label: 'Depth & Parallax', description: 'Nghiêng nhẹ theo con trỏ, tách lớp chiều sâu.', Icon: MoveUp },
  { key: 'magneticSnap', label: 'Magnetic Snap', description: 'Hít cạnh và căn lề với thẻ gần đó khi kéo.', Icon: Magnet },
  { key: 'cascadeTransition', label: 'Cascade Transition', description: 'Làn sóng xuất hiện theo thứ tự khi lọc hoặc đổi chế độ.', Icon: Bell },
];

function Toggle({ checked, onChange, label, description, disabled = false }) {
  return (
    <label className={`flex items-center justify-between gap-4 rounded-xl border px-3 py-2.5 ${disabled ? 'opacity-50' : 'cursor-pointer'}`} style={{ borderColor: 'var(--border)' }}>
      <span className="min-w-0">
        <span className="block text-xs font-semibold">{label}</span>
        {description && <span className="mt-0.5 block text-[11px] leading-4" style={{ color: 'var(--ink-2)' }}>{description}</span>}
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 shrink-0 accent-[var(--accent)]"
      />
    </label>
  );
}

export default function SettingsPanel({
  theme,
  onThemeChange,
  motion,
  onMotionChange,
  onExportJson,
  onImportJson,
  onClose,
  motionEnabled = true,
}) {
  const [motionExpanded, setMotionExpanded] = useState(false);
  const transitionDuration = motionEnabled ? 0.24 : 0;

  return (
    <motionElement.div
      className="fixed inset-0 z-[60]"
      initial={motionEnabled ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: transitionDuration, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
    >
      <motionElement.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="vault-settings-title"
        initial={motionEnabled ? { opacity: 0, x: 24, scale: 0.975 } : false}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={motionEnabled ? { opacity: 0, x: 16, scale: 0.985 } : { opacity: 0 }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 34,
          mass: 0.82,
          opacity: { duration: transitionDuration },
        }}
        className="vault-glass-surface-strong absolute right-4 top-14 w-[min(420px,calc(100vw-2rem))] rounded-3xl border p-4 shadow-2xl"
        style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="mb-4 flex items-center justify-between">
          <div>
            <h2 id="vault-settings-title" className="text-sm font-bold">Cài đặt VAULT</h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-2)' }}>Tùy chỉnh giao diện và chuyển động.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng cài đặt" className="grid h-8 w-8 place-items-center rounded-xl border" style={{ borderColor: 'var(--border)' }}>
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="max-h-[min(70vh,620px)] space-y-3 overflow-y-auto pr-1">
          <section className="rounded-2xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--glass)' }}>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <h3 className="text-xs font-bold">Phong cách giao diện</h3>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {THEME_OPTIONS.map((option) => {
                const selected = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onThemeChange(option.id)}
                    className="flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors"
                    style={{
                      borderColor: selected ? 'var(--accent)' : 'var(--border)',
                      background: selected ? 'var(--glass-strong)' : 'transparent',
                      boxShadow: selected ? 'inset 0 0 0 1px var(--accent)' : 'none',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-10 w-12 shrink-0 rounded-lg border ${option.id === 'handcrafted-paper' ? 'vault-theme-swatch-paper' : option.id === 'liquid-glass' ? 'vault-theme-swatch-glass' : 'vault-theme-swatch-minimal'}`}
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold">{option.label}</span>
                      <span className="mt-0.5 block text-[11px] leading-4" style={{ color: 'var(--ink-2)' }}>{option.description}</span>
                    </span>
                    {selected && <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--glass)' }}>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <h3 className="text-xs font-bold">Motion</h3>
            </div>
            <Toggle
              checked={motion.enabled}
              onChange={(enabled) => onMotionChange({ ...motion, enabled })}
              label="Motion tổng"
              description="Bật/tắt toàn bộ chuyển động của VAULT."
            />
            <button
              type="button"
              aria-expanded={motionExpanded}
              aria-controls="vault-motion-options"
              onClick={() => setMotionExpanded((expanded) => !expanded)}
              className="mt-2 flex w-full items-center justify-between rounded-xl px-2 py-2 text-left text-xs font-semibold transition hover:bg-black/5"
            >
              <span>Các hiệu ứng riêng lẻ</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${motionExpanded ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {motionExpanded && (
                <motionElement.div
                  id="vault-motion-options"
                  initial={motionEnabled ? { height: 0, opacity: 0 } : false}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: transitionDuration, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-1 space-y-2 overflow-hidden border-l pl-3"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {MOTION_OPTIONS.map(({ key, label, description, Icon }) => (
                    <div key={key} className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ink-2)' }} />
                      <div className="min-w-0 flex-1">
                        <Toggle
                          checked={motion[key]}
                          onChange={(enabled) => onMotionChange({ ...motion, [key]: enabled })}
                          label={label}
                          description={description}
                          disabled={!motion.enabled}
                        />
                      </div>
                    </div>
                  ))}
                </motionElement.div>
              )}
            </AnimatePresence>
            <p className="mt-2 text-[10px] leading-4" style={{ color: 'var(--ink-3)' }}>Thiết lập Reduced Motion của hệ điều hành luôn được tôn trọng.</p>
          </section>

          <section className="rounded-2xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--glass)' }}>
            <div className="mb-2 flex items-center gap-2">
              <Download className="h-4 w-4" />
              <h3 className="text-xs font-bold">Sao lưu dữ liệu</h3>
            </div>
            <p className="mb-3 text-[11px] leading-4" style={{ color: 'var(--ink-2)' }}>Tải bản sao lưu hoặc nhập dữ liệu từ file JSON. VAULT kiểm tra file trước khi cập nhật dữ liệu.</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={onExportJson} className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border text-xs font-semibold" style={{ background: 'var(--glass-strong)', borderColor: 'var(--border)' }}>
                <Download className="h-3.5 w-3.5" /> Tải JSON
              </button>
              <button type="button" onClick={() => onImportJson('merge')} className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border text-xs font-semibold" style={{ background: 'var(--glass-strong)', borderColor: 'var(--border)' }}>
                <Upload className="h-3.5 w-3.5" /> Gộp JSON
              </button>
            </div>
            <button type="button" onClick={() => onImportJson('replace')} className="mt-2 w-full rounded-xl border px-3 py-2 text-xs font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--ink-2)' }}>
              Thay thế toàn bộ dữ liệu từ JSON…
            </button>
          </section>
        </div>
      </motionElement.section>
    </motionElement.div>
  );
}
