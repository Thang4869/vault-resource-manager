import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link2, FileText, Palette, X, Trash2, Pin } from 'lucide-react';

export default function ResourceEditor({ modalOpen, onClose, editingItem, form, setForm, onDelete, onSave, mutedSwatches, motionEnabled = true, sharedElementMotionEnabled = true }) {
  return (
    <AnimatePresence initial={false}>
      {modalOpen && (
        <motion.div
          key="resource-editor-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: motionEnabled ? 0.18 : 0 }}
          onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
        >
          <motion.div
            layoutId={editingItem && motionEnabled && sharedElementMotionEnabled ? `resource-${editingItem.id}` : undefined}
            initial={editingItem && motionEnabled && sharedElementMotionEnabled ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{
              layout: { type: 'spring', stiffness: 360, damping: 34, mass: 0.85 },
              opacity: { duration: motionEnabled ? 0.16 : 0 },
              scale: { duration: motionEnabled ? 0.22 : 0 },
              y: { duration: motionEnabled ? 0.22 : 0 },
            }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vault-editor-title"
        onClick={(e) => e.stopPropagation()}
        className="vault-glass-surface-strong flex w-full max-w-md flex-col gap-3 rounded-3xl border p-4"
        style={{
          background: 'var(--glass-strong)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow), inset 0 1px 0 var(--rim)',
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="vault-editor-title" className="text-sm font-bold">{editingItem ? 'Sửa tài nguyên' : 'Thêm tài nguyên mới'}</h2>
          <button type="button" onClick={onClose} className="grid h-7 w-7 place-items-center rounded-lg hover:bg-black/10" aria-label="Đóng cửa sổ">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="vault-glass-surface grid grid-cols-3 gap-1.5 rounded-xl border p-1" style={{ borderColor: 'var(--border)' }}>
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
                className="flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors"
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
            <div className="h-10 flex-1 rounded-xl border shadow-inner" style={{ background: form.value || '#8C775D', borderColor: 'var(--border)' }} />
            <div className="flex gap-1">
              {mutedSwatches.map((hex) => (
                <button key={hex} type="button" onClick={() => setForm((f) => ({ ...f, value: hex }))} className="h-6 w-6 rounded-full border border-black/15 transition hover:scale-110" style={{ background: hex }} title={hex} />
              ))}
            </div>
          </div>
        )}

        <input
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder={form.type === 'color' ? 'Tên màu (ví dụ: Warm Sepia)' : 'Tiêu đề ngắn gọn'}
          className="vault-glass-input h-9 w-full rounded-xl border bg-white/30 px-3 text-xs outline-none"
          style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
        />

        {form.type === 'text' ? (
          <textarea
            value={form.value}
            onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
            placeholder="Nội dung chi tiết (để trống nếu chỉ cần ghi chú 2–3 chữ)"
            rows={4}
            className="vault-glass-input w-full resize-none rounded-xl border bg-white/30 p-3 text-xs outline-none"
            style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        ) : (
          <input
            value={form.value}
            onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
            placeholder={form.type === 'link' ? 'https://example.com' : '#8C775D'}
            className="vault-glass-input h-9 w-full rounded-xl border bg-white/30 px-3 font-mono text-xs outline-none"
            style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        )}

        {form.type !== 'text' && (
          <input
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            placeholder="Ghi chú ngắn (tùy chọn)"
            className="vault-glass-input h-8 w-full rounded-xl border bg-white/25 px-3 text-xs outline-none"
            style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        )}

        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {editingItem && (
              <button type="button" onClick={() => onDelete(editingItem.id)} className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs text-[#8f4c3f] transition hover:bg-red-500/10" style={{ borderColor: 'var(--border)' }}>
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
          <button type="button" onClick={onSave} className="h-8 rounded-xl px-4 text-xs font-semibold transition active:scale-95" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
            Lưu lại
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
