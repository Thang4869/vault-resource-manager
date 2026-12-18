import { Database, FolderPlus, Heart, Layers, Plus } from 'lucide-react';
import { ResourceFilter } from '../../domain/types';

interface MobileNavProps {
  filter: ResourceFilter;
  onFilterChange: (next: Partial<ResourceFilter>) => void;
  onOpenNewResource: () => void;
  onOpenNewCollection: () => void;
  onOpenBackup: () => void;
}

export function MobileNav({ filter, onFilterChange, onOpenNewResource, onOpenNewCollection, onOpenBackup }: MobileNavProps) {
  const allActive = !filter.favoritesOnly && !filter.pinnedOnly && (filter.type ?? 'all') === 'all';

  return (
    <nav
      aria-label="Điều hướng chính"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#e7e0d4] bg-[#fbf8f1]/95 backdrop-blur-xl safe-pb"
    >
      <div className="grid grid-cols-5 items-center px-2 pt-2 pb-1">
        <button
          type="button"
          onClick={() => onFilterChange({ type: 'all', favoritesOnly: false, pinnedOnly: false })}
          aria-pressed={allActive}
          className={`flex flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] ${allActive ? 'text-[var(--vault-accent)] font-semibold' : 'text-[var(--vault-muted)]'}`}
        >
          <Layers className="h-5 w-5" />
          <span>Tất cả</span>
        </button>
        <button
          type="button"
          onClick={() => onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })}
          aria-pressed={filter.favoritesOnly}
          className={`flex flex-col items-center justify-center gap-1 px-1 py-1.5 text-[10px] ${filter.favoritesOnly ? 'text-[var(--vault-accent)] font-semibold' : 'text-[var(--vault-muted)]'}`}
        >
          <Heart className="h-5 w-5" />
          <span>Yêu thích</span>
        </button>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenNewResource}
            aria-label="Thêm ghi chú"
            className="paper-button -mt-5 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[var(--vault-accent)] text-white shadow-lg"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>
        <button
          type="button"
          onClick={onOpenNewCollection}
          aria-label="Tạo bộ sưu tập"
          className="flex flex-col items-center justify-center gap-1.5 px-1 py-1.5 text-[10px] text-[var(--vault-muted)]"
        >
          <FolderPlus className="h-5 w-5" />
          <span>Bộ sưu tập</span>
        </button>
        <button
          type="button"
          onClick={onOpenBackup}
          aria-label="Mở sao lưu và khôi phục"
          className="flex flex-col items-center justify-center gap-1.5 px-1 py-1.5 text-[10px] text-[var(--vault-muted)]"
        >
          <Database className="h-5 w-5" />
          <span>Sao lưu</span>
        </button>
      </div>
    </nav>
  );
}
