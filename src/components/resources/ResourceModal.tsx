import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';
import {
  Collection,
  CreateResourceInput,
  ResourceType,
  UpdateResourceInput,
  VaultResource
} from '../../domain/types';
import { ColorUtils } from '../../utils/ColorUtils';
import { ResourceValidator } from '../../validators/ResourceValidator';

interface ResourceModalProps {
  open: boolean;
  editing: VaultResource | null;
  collections: Collection[];
  defaultCollectionId?: string | null;
  onClose: () => void;
  onCreate: (input: CreateResourceInput) => Promise<void>;
  onUpdate: (id: string, patch: UpdateResourceInput) => Promise<void>;
}

const CODE_LANGUAGES = [
  'typescript',
  'javascript',
  'python',
  'html',
  'css',
  'sql',
  'json',
  'bash',
  'swift',
  'csharp'
];

export function ResourceModal({
  open,
  editing,
  collections,
  defaultCollectionId,
  onClose,
  onCreate,
  onUpdate
}: ResourceModalProps) {
  const [type, setType] = useState<ResourceType>('link');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [collectionId, setCollectionId] = useState<string>('');
  const [tagsInput, setTagsInput] = useState('');
  const [url, setUrl] = useState('');
  const [colorInput, setColorInput] = useState('#6366F1');
  const [content, setContent] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [dataUrl, setDataUrl] = useState('');
  const [mimeType, setMimeType] = useState('image/png');
  const [sizeBytes, setSizeBytes] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (editing) {
      setType(editing.type);
      setTitle(editing.title);
      setDescription(editing.description ?? '');
      setCollectionId(editing.collectionId ?? '');
      setTagsInput(editing.tags.join(', '));
      setUrl(editing.type === 'link' ? editing.url : '');
      setColorInput(editing.type === 'color' ? editing.hex : '#6366F1');
      setContent(editing.type === 'text' ? editing.content : '');
      setCode(editing.type === 'code' ? editing.code : '');
      setLanguage(editing.type === 'code' ? editing.language : 'typescript');
      setDataUrl(editing.type === 'image' ? editing.dataUrl : '');
      setMimeType(editing.type === 'image' ? editing.mimeType : 'image/png');
      setSizeBytes(editing.type === 'image' ? editing.sizeBytes : 0);
    } else {
      setType('link');
      setTitle('');
      setDescription('');
      setCollectionId(defaultCollectionId ?? '');
      setTagsInput('');
      setUrl('');
      setColorInput('#6366F1');
      setContent('');
      setCode('');
      setLanguage('typescript');
      setDataUrl('');
      setMimeType('image/png');
      setSizeBytes(0);
    }
  }, [open, editing, defaultCollectionId]);

  if (!open) return null;

  const parsedColor = ColorUtils.parse(colorInput);

  const handleImageUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, dataUrl: 'Chỉ hỗ trợ tệp hình ảnh.' }));
      return;
    }
    if (file.size > ResourceValidator.MAX_IMAGE_BYTES) {
      setErrors((prev) => ({ ...prev, dataUrl: 'Ảnh tối đa 5 MB.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDataUrl(reader.result);
        setMimeType(file.type);
        setSizeBytes(file.size);
        if (!title.trim()) {
          setTitle(file.name.replace(/\.[^.]+$/, ''));
        }
        setErrors((prev) => {
          const next = { ...prev };
          delete next.dataUrl;
          return next;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    const tags = tagsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editing) {
        await onUpdate(editing.id, {
          title,
          description,
          collectionId: collectionId || null,
          tags,
          url: type === 'link' ? url : undefined,
          colorInput: type === 'color' ? colorInput : undefined,
          content: type === 'text' ? content : undefined,
          code: type === 'code' ? code : undefined,
          language: type === 'code' ? language : undefined,
          dataUrl: type === 'image' ? dataUrl : undefined,
          mimeType: type === 'image' ? mimeType : undefined,
          sizeBytes: type === 'image' ? sizeBytes : undefined
        });
      } else {
        await onCreate({
          type,
          title,
          description,
          collectionId: collectionId || null,
          tags,
          url,
          colorInput,
          content,
          code,
          language,
          dataUrl,
          mimeType,
          sizeBytes
        });
      }
      onClose();
    } catch (err) {
      if (err instanceof ValidationError) {
        setErrors(err.fieldErrors);
      } else {
        setErrors({ form: err instanceof Error ? err.message : 'Không thể lưu tài nguyên.' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-4">
      <div className="w-full max-w-lg rounded-t-3xl md:rounded-2xl border border-slate-800 bg-[#111827] p-5 md:p-6 shadow-2xl max-h-[92vh] overflow-y-auto safe-pb">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h2 className="text-base font-semibold text-white">
            {editing ? 'Chỉnh sửa tài nguyên' : 'Thêm tài nguyên mới'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {!editing && (
            <div className="grid grid-cols-5 gap-1.5 rounded-xl bg-slate-900 p-1 border border-slate-800">
              {(['link', 'image', 'color', 'text', 'code'] as ResourceType[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setType(item);
                    setErrors({});
                  }}
                  className={`rounded-lg py-2 text-xs font-medium capitalize transition ${
                    type === item
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Tiêu đề *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Brand Primary Indigo hoặc React Custom Hook..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            {errors.title && <p className="mt-1 text-xs text-rose-400">{errors.title}</p>}
          </div>

          {type === 'link' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">URL *</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              {errors.url && <p className="mt-1 text-xs text-rose-400">{errors.url}</p>}
            </div>
          )}

          {type === 'color' && (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-300">
                Mã màu (HEX hoặc RGB) *
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={parsedColor?.hex ?? '#6366F1'}
                  onChange={(e) => setColorInput(e.target.value.toUpperCase())}
                  className="h-11 w-14 cursor-pointer rounded-xl border border-slate-700 bg-transparent p-1"
                />
                <input
                  type="text"
                  value={colorInput}
                  onChange={(e) => setColorInput(e.target.value)}
                  placeholder="#6366F1 hoặc rgb(99, 102, 241)"
                  className="flex-1 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm font-mono text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              {parsedColor && (
                <p className="text-[11px] font-mono text-slate-400">
                  {parsedColor.hex} • {parsedColor.rgb} • {parsedColor.hsl}
                </p>
              )}
              {errors.colorInput && (
                <p className="text-xs text-rose-400">{errors.colorInput}</p>
              )}
            </div>
          )}

          {type === 'image' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Hình ảnh (Offline IndexedDB, tối đa 5 MB) *
              </label>
              <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4 cursor-pointer hover:border-indigo-500/60 transition">
                {dataUrl ? (
                  <img
                    src={dataUrl}
                    alt="Preview"
                    className="max-h-36 rounded-lg object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-slate-400">
                    <Upload className="h-6 w-6" />
                    <span className="text-xs">Chọn ảnh từ iPhone / Windows</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                />
              </label>
              {errors.dataUrl && <p className="mt-1 text-xs text-rose-400">{errors.dataUrl}</p>}
            </div>
          )}

          {type === 'text' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Nội dung văn bản *
              </label>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Ghi chú, prompt, tài liệu nhanh..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              {errors.content && <p className="mt-1 text-xs text-rose-400">{errors.content}</p>}
            </div>
          )}

          {type === 'code' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Ngôn ngữ</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                >
                  {CODE_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Code Snippet *
                </label>
                <textarea
                  rows={5}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Dán đoạn mã tại đây..."
                  className="w-full rounded-xl border border-slate-700/80 bg-[#070B12] px-3.5 py-2.5 text-xs font-mono text-cyan-200 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                />
                {errors.code && <p className="mt-1 text-xs text-rose-400">{errors.code}</p>}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Collection</label>
              <select
                value={collectionId}
                onChange={(e) => setCollectionId(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">Chưa phân loại</option>
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Tags (phân cách dấu phẩy)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="ui, react, brand"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Mô tả ngắn (tùy chọn)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ngữ cảnh sử dụng hoặc ghi chú..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {errors.form && <p className="text-xs text-rose-400">{errors.form}</p>}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50 transition"
            >
              {submitting ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Lưu vào VAULT'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
