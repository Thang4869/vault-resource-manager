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
  const allActive = !filter.favoritesOnly && (filter.type ?? 'all') === 'all';
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#e7e0d4] bg-[#fbf8f1]/95 backdrop-blur-xl safe-pb">
      <div className="grid grid-cols-5 items-center px-2 pt-2 pb-1">
        <button type="button" onClick={() => onFilterChange({ type: 'all', favoritesOnly: false, pinnedOnly: false })}
          className={`flex flex-col items-center gap-1 py-1.5 text-[10px] ${allActive ? 'text-[#67543b] font-semibold' : 'text-[#938a7d]'}`}>
          <Layers className="h-5 w-5" /><span>Tất cả</span>
        </button>
        <button type="button" onClick={() => onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })}
          className={`flex flex-col items-center gap-1 py-1.5 text-[10px] ${filter.favoritesOnly ? 'text-[#a45f64] font-semibold' : 'text-[#938a7d]'}`}>
          <Heart className="h-5 w-5" /><span>Yêu thích</span>
        </button>
        <div className="flex justify-center">
          <button type="button" onClick={onOpenNewResource} aria-label="Thêm ghi chú" className="paper-button -mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#76634b] text-white shadow-lg shadow-[#76634b]/20 hover:bg-[#62513d]">
            <Plus className="h-6 w-6" />
          </button>
        </div>
        <button type="button" onClick={onOpenNewCollection} className="flex flex-col items-center gap-1.5 py-1.5 text-[10px] text-[#938a7d]">
          <FolderPlus className="h-5 w-5" /><span>Bộ sưu tập</span>
        </button>
        <button type="button" onClick={onOpenBackup} className="flex flex-col items-center gap-1.5 py-1.5 text-[10px] text-[#938a7d]">
          <Database className="h-5 w-5" /><span>Sao lưu</span>
        </button>
      </div>
    </nav>
  );
}
