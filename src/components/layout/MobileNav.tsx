import { Database, FolderPlus, Heart, Layers, Plus } from 'lucide-react';
import { ResourceFilter } from '../../domain/types';

interface MobileNavProps {
  filter: ResourceFilter;
  onFilterChange: (next: Partial<ResourceFilter>) => void;
  onOpenNewResource: () => void;
  onOpenNewCollection: () => void;
  onOpenBackup: () => void;
}

export function MobileNav({
  filter,
  onFilterChange,
  onOpenNewResource,
  onOpenNewCollection,
  onOpenBackup
}: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-800/90 bg-[#0D1320]/95 backdrop-blur-xl safe-pb">
      <div className="grid grid-cols-5 items-center px-2 pt-2">
        <button
          type="button"
          onClick={() => onFilterChange({ type: 'all', favoritesOnly: false, pinnedOnly: false })}
          className={`flex flex-col items-center gap-1 py-1 text-[11px] ${
            !filter.favoritesOnly && (filter.type ?? 'all') === 'all'
              ? 'text-indigo-400 font-medium'
              : 'text-slate-400'
          }`}
        >
          <Layers className="h-5 w-5" />
          <span>Tất cả</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })
          }
          className={`flex flex-col items-center gap-1 py-1 text-[11px] ${
            filter.favoritesOnly ? 'text-rose-400 font-medium' : 'text-slate-400'
          }`}
        >
          <Heart className="h-5 w-5" />
          <span>Yêu thích</span>
        </button>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenNewResource}
            aria-label="Thêm tài nguyên"
            className="flex h-12 w-12 -mt-5 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/35 active:scale-95 transition"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenNewCollection}
          className="flex flex-col items-center gap-1 py-1 text-[11px] text-slate-400 active:text-white"
        >
          <FolderPlus className="h-5 w-5" />
          <span>Thư mục</span>
        </button>

        <button
          type="button"
          onClick={onOpenBackup}
          className="flex flex-col items-center gap-1 py-1 text-[11px] text-slate-400 active:text-white"
        >
          <Database className="h-5 w-5" />
          <span>Sao lưu</span>
        </button>
      </div>
    </nav>
  );
}
