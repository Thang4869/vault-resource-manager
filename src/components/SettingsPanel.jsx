import React from 'react';
import { Download, Upload, X, Palette, Sparkles, Layers3, MoveUp, AppWindow, Bell, Orbit } from 'lucide-react';

const MOTION_OPTIONS = [
  { key: 'paperLift', label: 'Paper Lift', description: 'Hiệu ứng nâng nhẹ khi rê chuột lên thẻ.', Icon: MoveUp },
  { key: 'ambientMotion', label: 'Ambient Motion', description: 'Chuyển động chậm của các vùng sáng nền.', Icon: Orbit },
  { key: 'staggerReveal', label: 'Stagger Reveal', description: 'Hiệu ứng xuất hiện lần lượt của các thẻ.', Icon: Layers3 },
  { key: 'morphTransition', label: 'Morph Transition', description: 'Chuyển đổi Board, bộ lọc và cửa sổ chỉnh sửa.', Icon: AppWindow },
  { key: 'toastMotion', label: 'Toast Motion', description: 'Chuyển động thông báo và thanh thời gian.', Icon: Bell },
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

export default function SettingsPanel({ motion, onMotionChange, onExportJson, onImportJson, onExportCss, onClose }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4" onClick={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="vault-settings-title"
        className="vault-glass-surface-strong w-full max-w-lg rounded-3xl border p-4 shadow-2xl"
        style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="mb-4 flex items-center justify-between">
          <div>
            <h2 id="vault-settings-title" className="text-sm font-bold">Cài đặt VAULT</h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-2)' }}>Tùy chỉnh chuyển động và sao lưu dữ liệu.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng cài đặt" className="grid h-8 w-8 place-items-center rounded-xl border" style={{ borderColor: 'var(--border)' }}>
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
          <section className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <h3 className="text-xs font-bold">Motion</h3>
            </div>
            <Toggle
              checked={motion.enabled}
              onChange={(enabled) => onMotionChange({ ...motion, enabled })}
              label="Bật toàn bộ hiệu ứng"
              description="Tắt mục này sẽ loại bỏ animation và transition do VAULT tạo ra."
            />
            <div className="space-y-2 pl-3">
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
            </div>
            <p className="text-[10px] leading-4" style={{ color: 'var(--ink-3)' }}>Các lựa chọn con được giữ nguyên khi tắt Motion tổng. Cài đặt Reduced Motion của hệ điều hành vẫn được tôn trọng.</p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              <h3 className="text-xs font-bold">Tải / Gửi JSON</h3>
            </div>
            <p className="text-[11px] leading-4" style={{ color: 'var(--ink-2)' }}>Tải bản sao lưu tài nguyên hoặc nhập dữ liệu từ file JSON. Nhập có hai chế độ; VAULT sẽ kiểm tra toàn bộ file trước khi thay đổi dữ liệu.</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={onExportJson} className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border text-xs font-semibold" style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}>
                <Download className="h-3.5 w-3.5" /> Tải JSON
              </button>
              <button type="button" onClick={() => onImportJson('merge')} className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border text-xs font-semibold" style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}>
                <Upload className="h-3.5 w-3.5" /> Gộp JSON
              </button>
            </div>
            <button type="button" onClick={() => onImportJson('replace')} className="w-full rounded-xl border px-3 py-2 text-xs font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--ink-2)' }}>
              Thay thế toàn bộ dữ liệu từ JSON…
            </button>
            <button type="button" onClick={onExportCss} className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[11px]" style={{ color: 'var(--ink-2)' }}>
              <Palette className="h-3.5 w-3.5" /> Sao chép biến màu CSS
            </button>
            <p className="text-[10px] leading-4" style={{ color: 'var(--ink-3)' }}>Chế độ thay thế sẽ hỏi xác nhận trước khi ghi đè dữ liệu hiện tại.</p>
          </section>
        </div>
      </section>
    </div>
  );
}
