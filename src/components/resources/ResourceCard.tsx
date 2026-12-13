import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Heart,
  Image as ImageIcon,
  Link2,
  Palette,
  Pencil,
  Pin,
  Trash2
} from 'lucide-react';
import { useState } from 'react';
import { Collection, VaultResource } from '../../domain/types';
import { ClipboardService } from '../../services/ClipboardService';
import { ColorUtils } from '../../utils/ColorUtils';

interface ResourceCardProps {
  resource: VaultResource;
  collection?: Collection;
  onToggleFavorite: (id: string) => void;
  onTogglePin: (id: string) => void;
  onEdit: (resource: VaultResource) => void;
  onDelete: (id: string) => void;
  onTagClick: (tag: string) => void;
  onNotify: (msg: string) => void;
}

export function ResourceCard({
  resource,
  collection,
  onToggleFavorite,
  onTogglePin,
  onEdit,
  onDelete,
  onTagClick,
  onNotify
}: ResourceCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string, label: string) => {
    const ok = await ClipboardService.copyText(text);
    if (ok) {
      setCopied(true);
      onNotify(`Đã sao chép ${label}`);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const renderTypeBadge = () => {
    const map = {
      link: { label: 'Link', icon: Link2, cls: 'bg-sky-500/10 text-sky-300 border-sky-500/20' },
      image: { label: 'Image', icon: ImageIcon, cls: 'bg-purple-500/10 text-purple-300 border-purple-500/20' },
      color: { label: 'Color', icon: Palette, cls: 'bg-pink-500/10 text-pink-300 border-pink-500/20' },
      text: { label: 'Text', icon: FileText, cls: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' },
      code: { label: resource.type === 'code' ? resource.language : 'Code', icon: Code2, cls: 'bg-amber-500/10 text-amber-300 border-amber-500/20' }
    };
    const cfg = map[resource.type];
    const Icon = cfg.icon;
    return (
      <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium ${cfg.cls}`}>
        <Icon className="h-3 w-3" />
        {cfg.label}
      </span>
    );
  };

  const renderBody = () => {
    switch (resource.type) {
      case 'link':
        return (
          <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-indigo-300 truncate">{resource.domain}</p>
              <p className="text-[11px] text-slate-400 truncate">{resource.url}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(resource.url, 'URL')}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
                title="Sao chép URL"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
                title="Mở liên kết"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <img
              src={resource.dataUrl}
              alt={resource.title}
              className="h-40 w-full object-cover"
              loading="lazy"
            />
          </div>
        );

      case 'color': {
        const textColor = ColorUtils.getContrastTextColor(resource.hex);
        return (
          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={() => handleCopy(resource.hex, resource.hex)}
              style={{ backgroundColor: resource.hex, color: textColor }}
              className="w-full h-24 rounded-xl flex flex-col items-center justify-center shadow-inner transition active:scale-[0.99]"
              title="Nhấn để sao chép HEX"
            >
              <span className="font-mono text-base font-bold tracking-wider">{resource.hex}</span>
              <span className="text-[11px] opacity-80">Nhấn để sao chép HEX</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleCopy(resource.rgb, 'RGB')}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-[11px] font-mono text-slate-300 hover:border-slate-700 hover:text-white truncate transition"
              >
                {resource.rgb}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(resource.hsl, 'HSL')}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-[11px] font-mono text-slate-300 hover:border-slate-700 hover:text-white truncate transition"
              >
                {resource.hsl}
              </button>
            </div>
          </div>
        );
      }

      case 'text':
        return (
          <div className="mt-3 rounded-xl border border-slate-800/80 bg-slate-900/50 p-3">
            <p className="text-xs text-slate-300 whitespace-pre-line line-clamp-4 leading-relaxed">
              {resource.content}
            </p>
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => handleCopy(resource.content, 'văn bản')}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition"
              >
                <Copy className="h-3 w-3" /> Sao chép
              </button>
            </div>
          </div>
        );

      case 'code':
        return (
          <div className="mt-3 rounded-xl border border-slate-800 bg-[#070B12] p-3 relative group">
            <pre className="text-[11px] font-mono text-cyan-200/90 overflow-x-auto max-h-32 leading-relaxed">
              <code>{resource.code}</code>
            </pre>
            <button
              type="button"
              onClick={() => handleCopy(resource.code, 'code snippet')}
              className="mt-2 inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 hover:text-white transition"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              Copy code
            </button>
          </div>
        );
    }
  };

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 ${
        resource.isPinned
          ? 'border-amber-500/35 bg-[#121A2B] shadow-lg shadow-amber-500/5'
          : 'border-slate-800/80 bg-[#111827]/90 hover:border-slate-700'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {renderTypeBadge()}
            {collection && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: collection.color }}
                />
                {collection.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onTogglePin(resource.id)}
              className={`rounded-lg p-1.5 transition ${
                resource.isPinned
                  ? 'text-amber-400 bg-amber-500/10'
                  : 'text-slate-500 hover:text-amber-300 hover:bg-slate-800'
              }`}
              title={resource.isPinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
            >
              <Pin className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(resource.id)}
              className={`rounded-lg p-1.5 transition ${
                resource.isFavorite
                  ? 'text-rose-400 bg-rose-500/10'
                  : 'text-slate-500 hover:text-rose-300 hover:bg-slate-800'
              }`}
              title={resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}
            >
              <Heart className={`h-4 w-4 ${resource.isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <h3 className="mt-2.5 text-sm font-semibold text-white line-clamp-1">{resource.title}</h3>
        {resource.description && (
          <p className="mt-1 text-xs text-slate-400 line-clamp-2">{resource.description}</p>
        )}

        {renderBody()}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/70 flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1 min-w-0">
          {resource.tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300 hover:bg-indigo-500/20 hover:text-indigo-300 transition"
            >
              #{tag}
            </button>
          ))}
          {resource.tags.length > 3 && (
            <span className="text-[11px] text-slate-500 px-1">+{resource.tags.length - 3}</span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(resource)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            title="Chỉnh sửa"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(resource.id)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-400 transition"
            title="Xóa"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
