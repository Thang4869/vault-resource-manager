import React, { useState } from 'react';
import { Download, Upload, X, Sparkles, Layers3, MoveUp, AppWindow, Bell, Sun, ChevronDown, Magnet } from 'lucide-react';

const MOTION_OPTIONS = [
  { key: 'paperLift', label: 'Paper Lift', description: 'Hiệu ứng nâng nhẹ khi rê chuột lên thẻ.', Icon: MoveUp },
  { key: 'ambientMotion', label: 'Ambient Motion', description: 'Chuyển động chậm của các vùng sáng nền.', Icon: Sun },
  { key: 'staggerReveal', label: 'Stagger Reveal', description: 'Hiệu ứng xuất hiện lần lượt của các thẻ.', Icon: Layers3 },
  { key: 'morphTransition', label: 'Layout & Filter Morph', description: 'Thẻ tự chuyển vị trí, kích thước khi lọc, sắp xếp hoặc thêm/xóa.', Icon: AppWindow },
  { key: 'sharedElementMorph', label: 'Shared Element Morph', description: 'Biến thẻ tài nguyên thành cửa sổ chỉnh sửa và quay lại.', Icon: Layers3 },
  { key: 'toastMotion', label: 'Toast Motion', description: 'Chuyển động thông báo và thanh thời gian.', Icon: Bell },
  { key: 'zoomMorph', label: 'Zoom Morph', description: 'Phóng/thu có chiều sâu khi chuyển Board, Lưới và Editor.', Icon: AppWindow },
  { key: 'liquidDistortion', label: 'Liquid Distortion', description: 'Lớp gợn lỏng ngắn khi đổi chế độ và bộ lọc.', Icon: Sparkles },
  { key: 'cardFlip', label: '3D Card Flip', description: 'Lật thẻ để xem đầy đủ nội dung và ghi chú.', Icon: Layers3 },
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

export default function SettingsPanel({ motion, onMotionChange, onExportJson, onImportJson, onClose }) {
  const [motionExpanded, setMotionExpanded] = useState(false);

  return (
    <div className="fixed inset-0 z-[60]" onClick={onClose}>
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby="vault-settings-title"
        className="vault-glass-surface-strong absolute right-4 top-14 w-[min(420px,calc(100vw-2rem))] rounded-3xl border p-4 shadow-2xl"
        style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="mb-4 flex items-center justify-between">
          <div>
            <h2 id="vault-settings-title" className="text-sm font-bold">Cài đặt VAULT</h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-2)' }}>Tùy chỉnh từng nhóm chức năng.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Đóng cài đặt" className="grid h-8 w-8 place-items-center rounded-xl border" style={{ borderColor: 'var(--border)' }}>
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="max-h-[min(70vh,620px)] space-y-3 overflow-y-auto pr-1">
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
            {motionExpanded && (
              <div id="vault-motion-options" className="mt-1 space-y-2 border-l pl-3" style={{ borderColor: 'var(--border)' }}>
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
            )}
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
      </section>
    </div>
  );
}
