import { Check, Code2, Copy, CopyPlus, ExternalLink, FileText, Heart, Image as ImageIcon, Link2, Palette, Pencil, Pin, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Collection, VaultResource } from '../../domain/types';
import { ClipboardService } from '../../services/ClipboardService';
import { ColorUtils } from '../../utils/ColorUtils';
import { getPaperTone } from '../../constants/paperTones';

interface ResourceCardProps {
  resource: VaultResource; collection?: Collection;
  onToggleFavorite: (id: string) => void; onTogglePin: (id: string) => void;
  onEdit: (resource: VaultResource) => void; onDelete: (id: string) => void;
  onTagClick: (tag: string) => void; onNotify: (msg: string) => void;
  onDuplicate?: (id: string) => void;
  selected?: boolean;
  onSelectionChange?: (id: string, selected: boolean) => void;
}

const TYPE_META = {
  link: { label: 'Liên kết', icon: Link2, color: '#66849a' },
  image: { label: 'Hình ảnh', icon: ImageIcon, color: '#8a739c' },
  color: { label: 'Màu sắc', icon: Palette, color: '#b16e78' },
  text: { label: 'Ghi chú', icon: FileText, color: '#6d927b' },
  code: { label: 'Đoạn mã', icon: Code2, color: '#a07c50' }
};

export function ResourceCard({
  resource,
  collection,
  onToggleFavorite,
  onTogglePin,
  onEdit,
  onDelete,
  onTagClick,
  onNotify,
  onDuplicate,
  selected = false,
  onSelectionChange
}: ResourceCardProps) {
  const [copied, setCopied] = useState(false);
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const tone = getPaperTone(resource.paperTone);
  const typeMeta = TYPE_META[resource.type];
  const TypeIcon = typeMeta.icon;

  const handleCopy = async (text: string, label: string) => {
    const ok = await ClipboardService.copyText(text);
    if (!ok) return;
    setCopied(true);
    onNotify(`Đã sao chép ${label}`);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const renderBody = () => {
    switch (resource.type) {
      case 'link':
        return <div className="mt-4 flex min-w-0 items-center justify-between gap-3 rounded-xl border border-black/5 bg-white/35 p-3">
          <div className="min-w-0"><p className="truncate text-xs font-semibold">{resource.domain}</p><p className="mt-0.5 truncate text-[11px] opacity-65">{resource.url}</p></div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => handleCopy(resource.url, 'đường dẫn')} className="paper-button rounded-lg p-2 opacity-65 hover:bg-white/60 hover:opacity-100" title="Sao chép URL" aria-label="Sao chép URL">{copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}</button>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="paper-button rounded-lg p-2 opacity-65 hover:bg-white/60 hover:opacity-100" title="Mở liên kết" aria-label="Mở liên kết"><ExternalLink className="h-4 w-4" /></a>
          </div>
        </div>;
      case 'image':
        return <div className="mt-4 overflow-hidden rounded-xl border border-black/5 bg-white/35"><img src={resource.dataUrl} alt={resource.title} className="h-44 w-full object-cover" loading="lazy" /></div>;
      case 'color': {
        const textColor = ColorUtils.getContrastTextColor(resource.hex);
        return <div className="mt-4 space-y-2">
          <button type="button" onClick={() => handleCopy(resource.hex, resource.hex)} style={{ backgroundColor: resource.hex, color: textColor }} className="paper-button flex h-24 w-full flex-col items-center justify-center rounded-xl shadow-inner" title="Nhấn để sao chép HEX">
            <span className="font-mono text-base font-semibold tracking-wider">{resource.hex}</span><span className="mt-1 text-[11px] opacity-75">Chạm để sao chép màu</span>
          </button>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button type="button" onClick={() => handleCopy(resource.rgb, 'RGB')} className="rounded-lg bg-white/40 px-2.5 py-2 font-mono opacity-75 hover:opacity-100">{resource.rgb}</button>
            <button type="button" onClick={() => handleCopy(resource.hsl, 'HSL')} className="rounded-lg bg-white/40 px-2.5 py-2 font-mono opacity-75 hover:opacity-100">{resource.hsl}</button>
          </div>
        </div>;
      }
      case 'text':
        return <div className="mt-4 rounded-xl border border-black/5 bg-white/35 p-3.5">
          <p className="line-clamp-5 whitespace-pre-line text-[13px] leading-6">{resource.content}</p>
          <div className="mt-2 flex justify-end"><button type="button" onClick={() => handleCopy(resource.content, 'văn bản')} className="paper-button inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] opacity-65 hover:bg-white/60 hover:opacity-100"><Copy className="h-3 w-3" /> Sao chép</button></div>
        </div>;
      case 'code':
        return <div className="mt-4 rounded-xl border border-black/10 bg-[#f4f0e8] p-3">
          <pre className="max-h-32 overflow-x-auto whitespace-pre-wrap break-words text-[11px] leading-5 text-[#514b42]"><code>{resource.code}</code></pre>
          <button type="button" onClick={() => handleCopy(resource.code, 'đoạn mã')} className="paper-button mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white/65 px-2.5 py-1.5 text-[11px] text-[#655b4d] hover:bg-white">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} Sao chép mã</button>
        </div>;
    }
  };

  return <article
    onContextMenu={(event) => {
      event.preventDefault();
      setContextMenuOpen(true);
    }}
    className={`vault-resource-item paper-card group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[20px] border p-4 sm:p-5 ${resource.isPinned ? 'ring-2 ring-[#b99d6d]/35' : ''}`}
    style={{ backgroundColor: tone.color, borderColor: tone.border, color: tone.ink }}>
    {contextMenuOpen && (
      <div className="absolute right-3 top-12 z-20 w-40 rounded-xl border border-[#dcd3c3] bg-[#fffdf8]/95 p-1.5 shadow-xl backdrop-blur-md"
        role="menu" aria-label={`Thao tác cho ${resource.title}`}>
        {onDuplicate && <button type="button" role="menuitem" onClick={() => { onDuplicate(resource.id); setContextMenuOpen(false); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#625744] hover:bg-[#f1ece3]"><CopyPlus className="h-3.5 w-3.5" />Nhân đôi</button>}
        <button type="button" role="menuitem" onClick={() => { onToggleFavorite(resource.id); setContextMenuOpen(false); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#625744] hover:bg-[#f1ece3]"><Heart className="h-3.5 w-3.5" />{resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}</button>
        <button type="button" role="menuitem" onClick={() => { onEdit(resource); setContextMenuOpen(false); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#625744] hover:bg-[#f1ece3]"><Pencil className="h-3.5 w-3.5" />Chỉnh sửa</button>
        <button type="button" role="menuitem" onClick={() => { onDelete(resource.id); setContextMenuOpen(false); }}
          className="paper-button flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#a34e55] hover:bg-[#f7e6e3]"><Trash2 className="h-3.5 w-3.5" />Xóa</button>
      </div>
    )}
    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-black/[0.035]" />
    <div className="relative">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {onSelectionChange && (
            <input
              type="checkbox"
              checked={selected}
              onChange={(event) => onSelectionChange(resource.id, event.currentTarget.checked)}
              aria-label={`${selected ? 'Bỏ chọn' : 'Chọn'} ${resource.title}`}
              className="h-4 w-4 shrink-0 rounded border-[#b9ad99] accent-[#76634b]"
            />
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/45 px-2.5 py-1 text-[10px] font-semibold tracking-wide" style={{ color: typeMeta.color }}><TypeIcon className="h-3 w-3" />{resource.type === 'code' ? resource.language : typeMeta.label}</span>
          {collection && <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/40 px-2.5 py-1 text-[10px] opacity-80"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: collection.color }} /><span className="truncate">{collection.name}</span></span>}
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <button type="button" onClick={() => onTogglePin(resource.id)} className={`paper-button rounded-lg p-2 hover:bg-white/55 ${resource.isPinned ? 'text-[#98723b]' : 'opacity-50 hover:opacity-100'}`} title={resource.isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'} aria-label={resource.isPinned ? 'Bỏ ghim' : 'Ghim ghi chú'}><Pin className={`h-4 w-4 ${resource.isPinned ? 'fill-current' : ''}`} /></button>
          <button type="button" onClick={() => onToggleFavorite(resource.id)} className={`paper-button rounded-lg p-2 hover:bg-white/55 ${resource.isFavorite ? 'text-[#b45f68]' : 'opacity-50 hover:opacity-100'}`} title={resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'} aria-label={resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}><Heart className={`h-4 w-4 ${resource.isFavorite ? 'fill-current' : ''}`} /></button>
        </div>
      </div>
      <h3 className="mt-3 font-serif text-[17px] font-semibold leading-snug tracking-tight">{resource.title}</h3>
      {resource.description && <p className="mt-1.5 line-clamp-2 text-xs leading-5 opacity-70">{resource.description}</p>}
      {renderBody()}
    </div>
    <div className="relative mt-4 flex items-end justify-between gap-2 border-t border-black/[0.08] pt-3">
      <div className="flex min-w-0 flex-wrap gap-1.5">
        {resource.tags.slice(0, 3).map((tag) => <button key={tag} type="button" onClick={() => onTagClick(tag)} className="paper-button rounded-md bg-white/40 px-2 py-1 text-[10px] opacity-75 hover:bg-white/70 hover:opacity-100">#{tag}</button>)}
        {resource.tags.length > 3 && <span className="px-1 py-1 text-[10px] opacity-55">+{resource.tags.length - 3}</span>}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {onDuplicate && <button type="button" onClick={() => onDuplicate(resource.id)} className="paper-button rounded-lg p-2 opacity-60 hover:bg-white/60 hover:opacity-100" title="Nhân đôi" aria-label="Nhân đôi"><CopyPlus className="h-3.5 w-3.5" /></button>}
        <button type="button" onClick={() => onEdit(resource)} className="paper-button rounded-lg p-2 opacity-60 hover:bg-white/60 hover:opacity-100" title="Chỉnh sửa" aria-label="Chỉnh sửa"><Pencil className="h-3.5 w-3.5" /></button>
        <button type="button" onClick={() => onDelete(resource.id)} className="paper-button rounded-lg p-2 opacity-55 hover:bg-[#f5dede] hover:text-[#a34e55] hover:opacity-100" title="Xóa" aria-label="Xóa"><Trash2 className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  </article>;
}
