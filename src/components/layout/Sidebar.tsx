import {
  Bookmark,
  Code2,
  Database,
  FileText,
  FolderPlus,
  Heart,
  Image as ImageIcon,
  Layers,
  Link2,
  Palette,
  Pin,
  Trash2,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Collection, ResourceFilter, ResourceType, VaultResource } from '../../domain/types';

interface SidebarProps {
  resources: VaultResource[];
  collections: Collection[];
  filter: ResourceFilter;
  isOnline: boolean;
  onFilterChange: (next: Partial<ResourceFilter>) => void;
  onOpenNewCollection: () => void;
  onDeleteCollection: (id: string) => void;
  onOpenBackup: () => void;
}

const TYPE_ITEMS: { id: ResourceType | 'all'; label: string; icon: typeof Layers }[] = [
  { id: 'all', label: 'Tất cả tài nguyên', icon: Layers },
  { id: 'link', label: 'Links', icon: Link2 },
  { id: 'image', label: 'Hình ảnh', icon: ImageIcon },
  { id: 'color', label: 'Mã màu HEX/RGB', icon: Palette },
  { id: 'text', label: 'Văn bản', icon: FileText },
  { id: 'code', label: 'Code Snippets', icon: Code2 }
];

export function Sidebar({
  resources,
  collections,
  filter,
  isOnline,
  onFilterChange,
  onOpenNewCollection,
  onDeleteCollection,
  onOpenBackup
}: SidebarProps) {
  const countByType = (type: ResourceType | 'all') =>
    type === 'all' ? resources.length : resources.filter((r) => r.type === type).length;

  const favCount = resources.filter((r) => r.isFavorite).length;
  const pinCount = resources.filter((r) => r.isPinned).length;

  return (
    <aside className="hidden md:flex md:w-72 md:flex-col border-r border-slate-800/80 bg-[#0D1320]/95 backdrop-blur-xl h-screen sticky top-0 select-none">
      <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800/70">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/25">
            <span className="text-lg font-bold text-white tracking-tight">V</span>
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wider text-white">VAULT</h1>
            <p className="text-[11px] text-slate-400">Personal Resource Manager</p>
          </div>
        </div>
        <span
          title={isOnline ? 'Trực tuyến (Local-first)' : 'Đang hoạt động Offline'}
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
            isOnline
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
          }`}
        >
          {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
          {isOnline ? 'Local' : 'Offline'}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Loại tài nguyên
          </p>
          {TYPE_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = (filter.type ?? 'all') === item.id && !filter.favoritesOnly && !filter.pinnedOnly;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onFilterChange({ type: item.id, favoritesOnly: false, pinnedOnly: false })
                }
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-indigo-500/15 text-indigo-300 font-medium border border-indigo-500/25'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 opacity-80" />
                  {item.label}
                </span>
                <span className="text-xs text-slate-500 font-mono">{countByType(item.id)}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Đánh dấu nhanh
          </p>
          <button
            type="button"
            onClick={() =>
              onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })
            }
            className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
              filter.favoritesOnly
                ? 'bg-rose-500/15 text-rose-300 font-medium border border-rose-500/25'
                : 'text-slate-300 hover:bg-slate-800/60 border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Heart className="h-4 w-4 text-rose-400" />
              Yêu thích
            </span>
            <span className="text-xs text-slate-500 font-mono">{favCount}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onFilterChange({ pinnedOnly: !filter.pinnedOnly, favoritesOnly: false, type: 'all' })
            }
            className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
              filter.pinnedOnly
                ? 'bg-amber-500/15 text-amber-300 font-medium border border-amber-500/25'
                : 'text-slate-300 hover:bg-slate-800/60 border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Pin className="h-4 w-4 text-amber-400" />
              Đã ghim
            </span>
            <span className="text-xs text-slate-500 font-mono">{pinCount}</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Collections
            </p>
            <button
              type="button"
              onClick={onOpenNewCollection}
              className="text-slate-400 hover:text-indigo-400 transition p-1 rounded-lg hover:bg-slate-800"
              title="Tạo Collection mới"
            >
              <FolderPlus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onFilterChange({ collectionId: 'all' })}
            className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
              (filter.collectionId ?? 'all') === 'all'
                ? 'bg-slate-800 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Bookmark className="h-4 w-4" />
              Mọi Collection
            </span>
          </button>

          {collections.map((col) => {
            const count = resources.filter((r) => r.collectionId === col.id).length;
            const active = filter.collectionId === col.id;
            return (
              <div
                key={col.id}
                className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-slate-800 text-white font-medium'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onFilterChange({ collectionId: col.id })}
                  className="flex-1 flex items-center gap-2.5 text-left truncate"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: col.color }}
                  />
                  <span className="truncate">{col.name}</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-500 font-mono">{count}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteCollection(col.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition p-0.5"
                    title="Xóa collection"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-slate-800/70">
        <button
          type="button"
          onClick={onOpenBackup}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-800/50 px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:border-indigo-500/40 transition"
        >
          <Database className="h-4 w-4 text-indigo-400" />
          Backup & Restore
        </button>
      </div>
    </aside>
  );
}
