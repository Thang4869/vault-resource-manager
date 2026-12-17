import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';
import { Collection, CreateResourceInput, PaperTone, ResourceType, UpdateResourceInput, VaultResource } from '../../domain/types';
import { ColorUtils } from '../../utils/ColorUtils';
import { ResourceValidator } from '../../validators/ResourceValidator';
import { PAPER_TONES } from '../../constants/paperTones';
import { ModalShell } from '../common/ModalShell';

interface ResourceModalProps {
  open: boolean; editing: VaultResource | null; collections: Collection[]; defaultCollectionId?: string | null;
  onClose: () => void; onCreate: (input: CreateResourceInput) => Promise<void>;
  onUpdate: (id: string, patch: UpdateResourceInput) => Promise<void>;
}
const CODE_LANGUAGES = ['typescript', 'javascript', 'python', 'html', 'css', 'sql', 'json', 'bash', 'swift', 'csharp'];
const fieldClass = 'paper-control w-full rounded-xl px-3.5 py-3 text-sm';
const labelClass = 'mb-1.5 block text-xs font-medium text-[#756b5d]';

export function ResourceModal({ open, editing, collections, defaultCollectionId, onClose, onCreate, onUpdate }: ResourceModalProps) {
  const [type, setType] = useState<ResourceType>('link');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [url, setUrl] = useState('');
  const [colorInput, setColorInput] = useState('#6366F1');
  const [content, setContent] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [dataUrl, setDataUrl] = useState('');
  const [mimeType, setMimeType] = useState('image/png');
  const [sizeBytes, setSizeBytes] = useState(0);
  const [paperTone, setPaperTone] = useState<PaperTone>('paper');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (editing) {
      setType(editing.type); setTitle(editing.title); setDescription(editing.description ?? '');
      setCollectionId(editing.collectionId ?? ''); setTagsInput(editing.tags.join(', '));
      setUrl(editing.type === 'link' ? editing.url : '');
      setColorInput(editing.type === 'color' ? editing.hex : '#6366F1');
      setContent(editing.type === 'text' ? editing.content : '');
      setCode(editing.type === 'code' ? editing.code : '');
      setLanguage(editing.type === 'code' ? editing.language : 'typescript');
      setDataUrl(editing.type === 'image' ? editing.dataUrl : '');
      setMimeType(editing.type === 'image' ? editing.mimeType : 'image/png');
      setSizeBytes(editing.type === 'image' ? editing.sizeBytes : 0);
      setPaperTone(editing.paperTone ?? 'paper');
    } else {
      setType('link'); setTitle(''); setDescription(''); setCollectionId(defaultCollectionId ?? '');
      setTagsInput(''); setUrl(''); setColorInput('#6366F1'); setContent(''); setCode('');
      setLanguage('typescript'); setDataUrl(''); setMimeType('image/png'); setSizeBytes(0);
      setPaperTone('paper');
    }
  }, [open, editing, defaultCollectionId]);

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
      onClose();
    } catch (error) {
      if (error instanceof ValidationError) setErrors(error.fieldErrors);
      else setErrors({ form: error instanceof Error ? error.message : 'Không thể lưu ghi chú.' });
    } finally { setSubmitting(false); }
  };

  return <ModalShell
    open={open}
    onClose={onClose}
    titleId="resource-modal-title"
    panelClassName="max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-t-[28px] border border-[#e7e0d4] bg-[#fffdf8] p-5 shadow-2xl safe-pb md:rounded-[28px] md:p-7"
  >
      <div className="flex items-center justify-between border-b border-[#eee8dd] pb-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a69a87]">Một điều muốn lưu lại</p><h2 id="resource-modal-title" className="mt-1 font-serif text-xl font-semibold text-[#494235]">{editing ? 'Chỉnh sửa ghi chú' : 'Tạo ghi chú mới'}</h2></div>
        <button type="button" onClick={onClose} className="paper-button rounded-xl p-2 text-[#938a7d] hover:bg-[#f1ece3]" aria-label="Đóng"><X className="h-5 w-5" /></button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        {!editing && <div className="grid grid-cols-5 gap-1 rounded-2xl bg-[#f3eee5] p-1">
          {(['link', 'image', 'color', 'text', 'code'] as ResourceType[]).map((item) => <button key={item} type="button" onClick={() => { setType(item); setErrors({}); }}
            className={`paper-button rounded-xl py-2.5 text-[11px] font-medium capitalize sm:text-xs ${type === item ? 'bg-[#fffdf8] text-[#594a36] shadow-sm' : 'text-[#948a7b] hover:text-[#554936]'}`}>
            {{ link: 'Link', image: 'Ảnh', color: 'Màu', text: 'Note', code: 'Code' }[item]}
          </button>)}
        </div>}

        <div><label className={labelClass}>Tiêu đề *</label><input type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Điều bạn muốn ghi nhớ..." className={fieldClass} />{errors.title && <p className="mt-1 text-xs text-[#b45e62]">{errors.title}</p>}</div>
        {type === 'link' && <div><label className={labelClass}>Đường dẫn *</label><input type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" className={fieldClass} />{errors.url && <p className="mt-1 text-xs text-[#b45e62]">{errors.url}</p>}</div>}
        {type === 'color' && <div><label className={labelClass}>Mã màu (HEX hoặc RGB) *</label><div className="flex items-center gap-3"><input type="color" value={parsedColor?.hex ?? '#6366F1'} onChange={(event) => setColorInput(event.target.value.toUpperCase())} className="h-12 w-14 cursor-pointer rounded-xl border border-[#e4dccf] bg-white p-1" /><input type="text" value={colorInput} onChange={(event) => setColorInput(event.target.value)} placeholder="#6366F1 hoặc rgb(99, 102, 241)" className={`${fieldClass} font-mono`} /></div>{parsedColor && <p className="mt-2 text-[11px] font-mono text-[#938a7d]">{parsedColor.hex} · {parsedColor.rgb} · {parsedColor.hsl}</p>}{errors.colorInput && <p className="mt-1 text-xs text-[#b45e62]">{errors.colorInput}</p>}</div>}
        {type === 'image' && <div><label className={labelClass}>Hình ảnh · lưu offline, tối đa 5 MB *</label><label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9cfbf] bg-[#f8f5ee] p-4 transition hover:border-[#b8a486]">{dataUrl ? <img src={dataUrl} alt="Xem trước ảnh" className="max-h-44 rounded-xl object-contain" /> : <div className="flex flex-col items-center gap-2 text-[#958a7a]"><Upload className="h-6 w-6" /><span className="text-xs">Chọn ảnh từ thiết bị</span></div>}<input type="file" accept="image/*" className="sr-only" onChange={(event) => handleImageUpload(event.target.files?.[0])} /></label>{errors.dataUrl && <p className="mt-1 text-xs text-[#b45e62]">{errors.dataUrl}</p>}</div>}
        {type === 'text' && <div><label className={labelClass}>Nội dung *</label><textarea rows={5} value={content} onChange={(event) => setContent(event.target.value)} placeholder="Một ý tưởng, prompt hay điều cần nhớ..." className={`${fieldClass} resize-y leading-6`} />{errors.content && <p className="mt-1 text-xs text-[#b45e62]">{errors.content}</p>}</div>}
        {type === 'code' && <div className="space-y-3"><div><label className={labelClass}>Ngôn ngữ</label><select value={language} onChange={(event) => setLanguage(event.target.value)} className={fieldClass}>{CODE_LANGUAGES.map((item) => <option key={item} value={item}>{item}</option>)}</select></div><div><label className={labelClass}>Đoạn mã *</label><textarea rows={6} value={code} onChange={(event) => setCode(event.target.value)} placeholder="Dán đoạn mã tại đây..." className={`${fieldClass} resize-y font-mono text-xs leading-5`} />{errors.code && <p className="mt-1 text-xs text-[#b45e62]">{errors.code}</p>}</div></div>}

        <fieldset><legend className={labelClass}>Chọn màu giấy</legend><div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PAPER_TONES.map((tone) => <button key={tone.id} type="button" onClick={() => setPaperTone(tone.id)} aria-label={tone.label} aria-pressed={paperTone === tone.id}
            className={`paper-button flex min-h-[62px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-medium ${paperTone === tone.id ? 'border-[#8d795b] ring-2 ring-[#b8a486]/30' : 'border-black/5'}`}
            style={{ backgroundColor: tone.color, color: tone.ink }}><span className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: tone.color }} />{tone.label}</button>)}
        </div></fieldset>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label className={labelClass}>Bộ sưu tập</label><select value={collectionId} onChange={(event) => setCollectionId(event.target.value)} className={fieldClass}><option value="">Chưa phân loại</option>{collections.map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}</select></div>
          <div><label className={labelClass}>Thẻ · cách nhau bằng dấu phẩy</label><input type="text" value={tagsInput} onChange={(event) => setTagsInput(event.target.value)} placeholder="ui, react, ý tưởng" className={fieldClass} /></div>
        </div>
        <div><label className={labelClass}>Mô tả ngắn · không bắt buộc</label><input type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Thêm một chút ngữ cảnh..." className={fieldClass} /></div>
        {errors.form && <p role="alert" className="rounded-xl bg-[#f9e7e5] px-3 py-2 text-xs text-[#a34e55]">{errors.form}</p>}
        <div className="flex justify-end gap-2 border-t border-[#eee8dd] pt-4">
          <button type="button" onClick={onClose} className="paper-button rounded-xl px-4 py-3 text-sm text-[#7d7468] hover:bg-[#f1ece3]">Hủy</button>
          <button type="submit" disabled={submitting} className="paper-button rounded-xl bg-[#76634b] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#62513d] disabled:cursor-wait disabled:opacity-60">{submitting ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Lưu ghi chú'}</button>
        </div>
      </form>
  </ModalShell>;
}
