import { useState } from 'react';
import { X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';
import { ModalShell } from '../common/ModalShell';
import { useModalCloseTransition } from '../../hooks/useModalCloseTransition';
import { Collection } from '../../domain/types';

interface CollectionModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, icon: string, color: string, description?: string) => Promise<void>;
  editing?: Collection | null;
  onUpdate?: (id: string, patch: Partial<Pick<Collection, 'name' | 'icon' | 'color' | 'description'>>) => Promise<void>;
}

const PRESET_COLORS = ['#8C775D', '#9C8B74', '#7F8472', '#A08270', '#7B776F', '#B29B7B'];

export function CollectionModal({ open, onClose, onCreate, editing = null, onUpdate }: CollectionModalProps) {
  const { isClosing, requestClose } = useModalCloseTransition(onClose);
  const [name, setName] = useState(editing?.name ?? '');
  const [color, setColor] = useState(editing?.color ?? PRESET_COLORS[0]);
  const [description, setDescription] = useState(editing?.description ?? '');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      if (editing && onUpdate) {
        await onUpdate(editing.id, { name, icon: 'folder', color, description });
      } else {
        await onCreate(name, 'folder', color, description);
      }
      setName('');
      setDescription('');
      requestClose();
    } catch (err) {
      if (err instanceof ValidationError) setError(err.fieldErrors.name || err.message);
      else setError('Không thể tạo bộ sưu tập.');
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={requestClose}
      closing={isClosing}
      titleId="collection-modal-title"
      panelClassName="vault-modal-panel--sheet w-full max-w-md overflow-y-auto rounded-t-[28px] border border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] p-6 text-[var(--vault-ink)] shadow-2xl safe-pb md:rounded-[28px]"
    >
        <div className="flex items-center justify-between border-b border-[var(--vault-line)] pb-4">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--vault-muted)]">Sắp xếp ý tưởng</p><h2 id="collection-modal-title" className="mt-1 font-serif text-xl font-semibold text-[var(--vault-ink)]">{editing ? 'Chỉnh sửa bộ sưu tập' : 'Bộ sưu tập mới'}</h2></div>
          <button type="button" onClick={requestClose} className="paper-button rounded-xl p-2 text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]" aria-label="Đóng"><X className="h-5 w-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div><label htmlFor="collection-name" className="mb-1.5 block text-xs font-medium text-[#756b5d]">Tên bộ sưu tập *</label><input id="collection-name" data-autofocus type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ví dụ: Cảm hứng giao diện..." className="paper-control w-full rounded-xl px-3.5 py-3 text-sm" />{error && <p role="alert" className="mt-1 text-xs text-[#b45e62]">{error}</p>}</div>
          <fieldset><legend className="mb-2 block text-xs font-medium text-[var(--vault-secondary)]">Màu nhận diện</legend><div className="flex flex-wrap gap-3">{PRESET_COLORS.map((preset) => <button key={preset} type="button" onClick={() => setColor(preset)} aria-label={`Chọn màu ${preset}`} aria-pressed={color === preset} style={{ backgroundColor: preset }} className={`h-11 w-11 rounded-full border border-black/5 transition ${color === preset ? 'ring-2 ring-[var(--vault-accent)] ring-offset-2 ring-offset-[var(--vault-menu-surface)]' : ''}`} />)}</div></fieldset>
          <div><label htmlFor="collection-description" className="mb-1.5 block text-xs font-medium text-[#756b5d]">Mô tả · tùy chọn</label><input id="collection-description" type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Một vài từ về bộ sưu tập..." className="paper-control w-full rounded-xl px-3.5 py-3 text-sm" /></div>
          <div className="vault-modal-actions flex justify-end gap-2 border-t border-[var(--vault-line)] pt-4"><button type="button" onClick={requestClose} className="paper-button rounded-xl px-4 py-3 text-sm text-[var(--vault-secondary)] hover:bg-[var(--vault-accent-soft)]">Hủy</button><button type="submit" className="paper-button rounded-xl bg-[var(--vault-accent)] px-5 py-3 text-sm font-medium text-white">{editing ? 'Lưu thay đổi' : 'Tạo bộ sưu tập'}</button></div>
        </form>
    </ModalShell>
  );
}
