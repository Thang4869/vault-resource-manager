import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';
import { Collection, CreateResourceInput, PaperTone, ResourceType, UpdateResourceInput, VaultResource } from '../../domain/types';
import { ColorUtils } from '../../utils/ColorUtils';
import { ResourceValidator } from '../../validators/ResourceValidator';
import { PAPER_TONES } from '../../constants/paperTones';
import { ModalShell } from '../common/ModalShell';
import { useModalCloseTransition } from '../../hooks/useModalCloseTransition';

interface ResourceModalProps {
  open: boolean; editing: VaultResource | null; collections: Collection[]; defaultCollectionId?: string | null;
  onClose: () => void; onCreate: (input: CreateResourceInput) => Promise<void>;
  onUpdate: (id: string, patch: UpdateResourceInput) => Promise<void>;
}
const CODE_LANGUAGES = ['typescript', 'javascript', 'python', 'rust', 'html', 'css', 'sql', 'json', 'bash', 'swift', 'csharp'];
const fieldClass = 'paper-control w-full rounded-xl px-3.5 py-3 text-sm';
const labelClass = 'mb-1.5 block text-xs font-medium text-[var(--vault-secondary)]';

export function ResourceModal({ open, editing, collections, defaultCollectionId, onClose, onCreate, onUpdate }: ResourceModalProps) {
  const { isClosing, requestClose } = useModalCloseTransition(onClose);
  const [type, setType] = useState<ResourceType>(editing?.type ?? 'link');
  const [title, setTitle] = useState(editing?.title ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [collectionId, setCollectionId] = useState(editing?.collectionId ?? defaultCollectionId ?? '');
  const [tagsInput, setTagsInput] = useState(editing?.tags.join(', ') ?? '');
  const [url, setUrl] = useState(editing?.type === 'link' ? editing.url : '');
  const [colorInput, setColorInput] = useState(editing?.type === 'color' ? editing.hex : '#6E5B45');
  const [content, setContent] = useState(editing?.type === 'text' ? editing.content : '');
  const [code, setCode] = useState(editing?.type === 'code' ? editing.code : '');
  const [language, setLanguage] = useState(editing?.type === 'code' ? editing.language : 'typescript');
  const [dataUrl, setDataUrl] = useState(editing?.type === 'image' ? editing.dataUrl : '');
  const [mimeType, setMimeType] = useState(editing?.type === 'image' ? editing.mimeType : 'image/png');
  const [sizeBytes, setSizeBytes] = useState(editing?.type === 'image' ? editing.sizeBytes : 0);
  const [paperTone, setPaperTone] = useState<PaperTone>(editing?.paperTone ?? 'paper');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);


  if (!open) return null;
  const parsedColor = ColorUtils.parse(colorInput);

  const handleImageUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setErrors((previous) => ({ ...previous, dataUrl: 'Chỉ hỗ trợ tệp hình ảnh.' })); return; }
    if (file.size > ResourceValidator.MAX_IMAGE_BYTES) { setErrors((previous) => ({ ...previous, dataUrl: 'Ảnh tối đa 5 MB.' })); return; }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setDataUrl(reader.result); setMimeType(file.type); setSizeBytes(file.size);
      if (!title.trim()) setTitle(file.name.replace(/\.[^.]+$/, ''));
      setErrors((previous) => { const next = { ...previous }; delete next.dataUrl; return next; });
    };
    reader.onerror = () => setErrors((previous) => ({ ...previous, dataUrl: 'Không thể đọc tệp ảnh.' }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true); setErrors({});
    const tags = tagsInput.split(',').map((tag) => tag.trim()).filter(Boolean);
    try {
      if (editing) {
        await onUpdate(editing.id, {
          title, description, collectionId: collectionId || null, tags, paperTone,
          url: type === 'link' ? url : undefined, colorInput: type === 'color' ? colorInput : undefined,
          content: type === 'text' ? content : undefined, code: type === 'code' ? code : undefined,
          language: type === 'code' ? language : undefined, dataUrl: type === 'image' ? dataUrl : undefined,
          mimeType: type === 'image' ? mimeType : undefined, sizeBytes: type === 'image' ? sizeBytes : undefined
        });
      } else {
        await onCreate({ type, title, description, collectionId: collectionId || null, tags, paperTone, url, colorInput, content, code, language, dataUrl, mimeType, sizeBytes });
      }
      requestClose();
    } catch (error) {
      if (error instanceof ValidationError) setErrors(error.fieldErrors);
      else setErrors({ form: error instanceof Error ? error.message : 'Không thể lưu ghi chú.' });
    } finally { setSubmitting(false); }
  };

  return <ModalShell
    open={open}
    onClose={requestClose}
    closing={isClosing}
    titleId="resource-modal-title"
    panelClassName="vault-modal-panel--sheet w-full max-w-xl overflow-y-auto rounded-t-[28px] border border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] p-5 text-[var(--vault-ink)] shadow-2xl safe-pb md:rounded-[28px] md:p-7"
  >
      <div className="flex items-center justify-between border-b border-[var(--vault-line)] pb-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--vault-muted)]">Một điều muốn lưu lại</p><h2 id="resource-modal-title" className="mt-1 font-serif text-xl font-semibold text-[var(--vault-ink)]">{editing ? 'Chỉnh sửa ghi chú' : 'Tạo ghi chú mới'}</h2></div>
        <button type="button" onClick={requestClose} className="paper-button rounded-xl p-2 text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]" aria-label="Đóng"><X className="h-5 w-5" /></button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        {!editing && <div className="grid grid-cols-5 gap-1 rounded-2xl bg-[var(--vault-accent-soft)] p-1">
          {(['link', 'image', 'color', 'text', 'code'] as ResourceType[]).map((item) => <button key={item} type="button" onClick={() => { setType(item); setErrors({}); }}
            className={`paper-button rounded-xl py-2.5 text-[11px] font-medium capitalize sm:text-xs ${type === item ? 'bg-[var(--vault-glass-strong)] text-[var(--vault-ink)] shadow-sm' : 'text-[var(--vault-muted)] hover:text-[var(--vault-ink)]'}`}>
            {{ link: 'Link', image: 'Ảnh', color: 'Màu', text: 'Note', code: 'Code' }[item]}
          </button>)}
        </div>}

        <div><label htmlFor="resource-title" className={labelClass}>Tiêu đề *</label><input id="resource-title" data-autofocus type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Điều bạn muốn ghi nhớ..." className={fieldClass} />{errors.title && <p className="mt-1 text-xs text-[#b45e62]">{errors.title}</p>}</div>
        {type === 'link' && <div><label htmlFor="resource-url" className={labelClass}>Đường dẫn *</label><input id="resource-url" type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" className={fieldClass} />{errors.url && <p className="mt-1 text-xs text-[#b45e62]">{errors.url}</p>}</div>}
        {type === 'color' && <div><label htmlFor="resource-color" className={labelClass}>Mã màu (HEX hoặc RGB) *</label><div className="flex items-center gap-3"><input type="color" value={parsedColor?.hex ?? '#6E5B45'} onChange={(event) => setColorInput(event.target.value.toUpperCase())} className="h-12 w-14 cursor-pointer rounded-xl border border-[#e4dccf] bg-white p-1" /><input id="resource-color" type="text" value={colorInput} onChange={(event) => setColorInput(event.target.value)} placeholder="#6E5B45 hoặc rgb(110, 91, 69)" className={`${fieldClass} font-mono`} /></div>{parsedColor && <p className="mt-2 text-[11px] font-mono text-[#938a7d]">{parsedColor.hex} · {parsedColor.rgb} · {parsedColor.hsl}</p>}{errors.colorInput && <p className="mt-1 text-xs text-[#b45e55]">{errors.colorInput}</p>}</div>}
        {type === 'image' && <div><label htmlFor="resource-image" className={labelClass}>Hình ảnh · lưu offline, tối đa 5 MB *</label><label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9cfbf] bg-[#f8f5ee] p-4 transition hover:border-[#b8a486]">{dataUrl ? <img src={dataUrl} alt="Xem trước ảnh" className="max-h-44 rounded-xl object-contain" /> : <div className="flex flex-col items-center gap-2 text-[#958a7a]"><Upload className="h-6 w-6" /><span className="text-xs">Chọn ảnh từ thiết bị</span></div>}<input id="resource-image" type="file" accept="image/*" className="sr-only" onChange={(event) => handleImageUpload(event.target.files?.[0])} /></label>{errors.dataUrl && <p className="mt-1 text-xs text-[#b45e62]">{errors.dataUrl}</p>}</div>}
        {type === 'text' && <div><label htmlFor="resource-content" className={labelClass}>Nội dung *</label><textarea id="resource-content" rows={5} value={content} onChange={(event) => setContent(event.target.value)} placeholder="Một ý tưởng, prompt hay điều cần nhớ..." className={`${fieldClass} resize-y leading-6`} />{errors.content && <p className="mt-1 text-xs text-[#b45e62]">{errors.content}</p>}</div>}
        {type === 'code' && <div className="space-y-3"><div><label htmlFor="resource-language" className={labelClass}>Ngôn ngữ</label><select id="resource-language" value={language} onChange={(event) => setLanguage(event.target.value)} className={fieldClass}>{CODE_LANGUAGES.map((item) => <option key={item} value={item}>{item}</option>)}</select></div><div><label htmlFor="resource-code" className={labelClass}>Đoạn mã *</label><textarea id="resource-code" rows={6} value={code} onChange={(event) => setCode(event.target.value)} placeholder="Dán đoạn mã tại đây..." className={`${fieldClass} resize-y font-mono text-xs leading-5`} />{errors.code && <p className="mt-1 text-xs text-[#b45e62]">{errors.code}</p>}</div></div>}

        <fieldset><legend className={labelClass}>Chọn màu giấy</legend><div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PAPER_TONES.map((tone) => <button key={tone.id} type="button" onClick={() => setPaperTone(tone.id)} aria-label={tone.label} aria-pressed={paperTone === tone.id}
            className={`paper-button flex min-h-[62px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-medium ${paperTone === tone.id ? 'border-[#8d795b] ring-2 ring-[#b8a486]/30' : 'border-black/5'}`}
            style={{ backgroundColor: tone.color, color: tone.ink }}><span className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: tone.color }} />{tone.label}</button>)}
        </div></fieldset>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label htmlFor="resource-collection" className={labelClass}>Bộ sưu tập</label><select id="resource-collection" value={collectionId} onChange={(event) => setCollectionId(event.target.value)} className={fieldClass}><option value="">Chưa phân loại</option>{collections.map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}</select></div>
          <div><label htmlFor="resource-tags" className={labelClass}>Thẻ · cách nhau bằng dấu phẩy</label><input id="resource-tags" type="text" value={tagsInput} onChange={(event) => setTagsInput(event.target.value)} placeholder="ui, react, ý tưởng" className={fieldClass} /></div>
        </div>
        <div><label htmlFor="resource-description" className={labelClass}>Mô tả ngắn · không bắt buộc</label><input id="resource-description" type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Thêm một chút ngữ cảnh..." className={fieldClass} /></div>
        {errors.form && <p role="alert" className="rounded-xl bg-[#f9e7e5] px-3 py-2 text-xs text-[#a34e55]">{errors.form}</p>}
        <div className="vault-modal-actions flex justify-end gap-2 border-t border-[var(--vault-line)] pt-4">
          <button type="button" onClick={requestClose} className="paper-button rounded-xl px-4 py-3 text-sm text-[var(--vault-secondary)] hover:bg-[var(--vault-accent-soft)]">Hủy</button>
          <button type="submit" disabled={submitting} className="paper-button rounded-xl bg-[var(--vault-accent)] px-5 py-3 text-sm font-medium text-white shadow-sm disabled:cursor-wait disabled:opacity-60">{submitting ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Lưu ghi chú'}</button>
        </div>
      </form>
  </ModalShell>;
}
