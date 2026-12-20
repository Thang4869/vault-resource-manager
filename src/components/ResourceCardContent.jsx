import React from 'react';
import { Link2, FileText, Copy, Check, Pin, ExternalLink } from 'lucide-react';
import { normalizeUrl, getDomain } from '../utils/boardUtils.js';

export default function ResourceCardContent({ item, compact = false, copiedId, onCopy, onTogglePin }) {
    const isShortPill =
      (item.type === 'text' && !item.value && item.title.length <= 22) ||
      (item.type === 'color' && !item.note && item.title.length <= 16);

    if (isShortPill && compact) {
      return (
        <div
          className="flex items-center gap-2"
          title={item.type === 'color' ? 'Nhấp chuột phải để sao chép mã màu' : undefined}
          onContextMenu={item.type === 'color' ? (event) => {
            event.preventDefault();
            event.stopPropagation();
            onCopy(item, event);
          } : undefined}
        >
          {item.type === 'color' ? (
            <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15" style={{ background: item.value }} />
          ) : (
            <FileText className="h-3.5 w-3.5 shrink-0 opacity-65" />
          )}
          <span className="truncate text-[12px] font-medium">{item.title}</span>
        </div>
      );
    }

    if (item.type === 'color') {
      return (
        <div className="flex flex-col gap-1.5">
          <div
            className="flex h-10 w-full items-center justify-between rounded-xl px-2.5 text-white shadow-inner"
            style={{ background: item.value }}
          >
            <span className="font-mono text-[11px] font-semibold tracking-wide drop-shadow-sm">
              {item.value.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={(e) => onCopy(item, e)}
              className="rounded-lg bg-black/25 p-1 text-white transition hover:bg-black/40"
              title="Sao chép mã màu"
            >
              {copiedId === item.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </button>
          </div>
          <div className="flex items-center justify-between gap-2 px-0.5">
            <span className="truncate text-[12px] font-semibold">{item.title}</span>
            {item.note && <span className="truncate text-[10.5px] opacity-65">{item.note}</span>}
          </div>
        </div>
      );
    }

    if (item.type === 'link') {
      return (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-black/5">
                <Link2 className="h-3.5 w-3.5 opacity-75" />
              </span>
              <span className="truncate text-[12.5px] font-semibold">{item.title}</span>
            </div>
            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                onClick={(e) => onCopy(item, e)}
                className="rounded-md p-1 opacity-65 transition hover:bg-black/10 hover:opacity-100"
                title="Sao chép link"
              >
                {copiedId === item.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              </button>
              <a
                href={normalizeUrl(item.value)}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded-md p-1 opacity-65 transition hover:bg-black/10 hover:opacity-100"
                title="Mở link"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          <div className="truncate rounded-lg bg-black/5 px-2 py-1 font-mono text-[10.5px] opacity-75">
            {getDomain(item.value)}
          </div>
          {item.note && <p className="truncate text-[11px] opacity-70">{item.note}</p>}
        </div>
      );
    }

    // Text note
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <span className="line-clamp-2 text-[12.5px] font-semibold leading-snug">{item.title}</span>
          <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => onTogglePin(item.id, e)}
              className="rounded-md p-1 hover:bg-black/10"
              title="Ghim"
            >
              <Pin className="h-3 w-3" fill={item.pinned ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={(e) => onCopy(item, e)}
              className="rounded-md p-1 hover:bg-black/10"
              title="Sao chép"
            >
              {copiedId === item.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </button>
          </div>
        </div>
        {item.value && (
          <p className="line-clamp-3 text-[11.5px] leading-relaxed opacity-80">{item.value}</p>
        )}
      </div>
    );
  };
