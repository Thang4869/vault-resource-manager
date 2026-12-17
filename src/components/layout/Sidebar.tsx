import { Bookmark, ChevronLeft, ChevronRight, Code2, Database, FileText, FolderPlus, Heart, Image as ImageIcon, Layers, Link2, Palette, Pencil, Pin, Trash2 } from 'lucide-react';
import { Collection, ResourceFilter, ResourceType, VaultResource } from '../../domain/types';

interface SidebarProps {
  resources: VaultResource[];
  collections: Collection[];
  filter: ResourceFilter;
  isOnline: boolean;
  onFilterChange: (next: Partial<ResourceFilter>) => void;
  onOpenNewCollection: () => void;
  onEditCollection: (collection: Collection) => void;
  onDeleteCollection: (id: string) => void;
  onOpenBackup: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

const TYPE_ITEMS: { id: ResourceType | 'all'; label: string; icon: typeof Layers }[] = [
  { id: 'all', label: 'Tất cả ghi chú', icon: Layers },
  { id: 'link', label: 'Liên kết', icon: Link2 },
  { id: 'image', label: 'Hình ảnh', icon: ImageIcon },
  { id: 'color', label: 'Bảng màu', icon: Palette },
  { id: 'text', label: 'Văn bản', icon: FileText },
  { id: 'code', label: 'Đoạn mã', icon: Code2 }
];

export function Sidebar({ resources, collections, filter, isOnline, onFilterChange, onOpenNewCollection, onEditCollection, onDeleteCollection, onOpenBackup, collapsed, onToggleCollapsed }: SidebarProps) {
  const countByType = (type: ResourceType | 'all') => type === 'all' ? resources.length : resources.filter((resource) => resource.type === type).length;
  const isAllActive = (filter.type ?? 'all') === 'all' && !filter.favoritesOnly && !filter.pinnedOnly;

  return (
    <aside aria-hidden={collapsed} className={`hidden md:flex md:flex-col border-r border-[var(--vault-line)] bg-[var(--vault-glass)] backdrop-blur-2xl h-screen sticky top-0 select-none transition-[width] duration-200 ${collapsed ? 'md:w-0 invisible overflow-hidden border-0' : 'md:w-[244px]'}`}>
      <div className={`pt-7 pb-6 border-b border-[var(--vault-line)] ${collapsed ? 'px-3' : 'px-6'}`}>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-[#e9dfcc] flex items-center justify-center text-[#5f503e] font-serif text-xl shadow-sm">v.</div>
          {!collapsed && <div><h1 className="text-lg font-semibold tracking-tight text-[var(--vault-ink)]">VAULT</h1><p className="text-[11px] text-[#948b7d]">your little idea desk</p></div>}
        </div>
        {!collapsed && <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#8c8478]">
          <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-[#86a88f]' : 'bg-[#d5a35f]'}`} />
          {isOnline ? 'Lưu trữ trên thiết bị' : 'Đang ngoại tuyến'}
        </div>}
        <button type="button" onClick={onToggleCollapsed}
          className="paper-button mt-3 hidden rounded-lg border border-[#e4dccf] bg-[var(--vault-glass-strong)] p-1.5 text-[#8b806f] md:block"
          aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}>
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-7">
        <section className="space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaa092]">Không gian của bạn</p>
          {TYPE_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.id === 'all' ? isAllActive : filter.type === item.id && !filter.favoritesOnly && !filter.pinnedOnly;
            return <button key={item.id} type="button" onClick={() => onFilterChange({ type: item.id, favoritesOnly: false, pinnedOnly: false })}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] transition-colors ${active ? 'bg-[var(--vault-accent-soft)] text-[var(--vault-ink)] font-semibold' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)] hover:text-[#39362f]'}`}>
              <span className="flex items-center gap-3"><Icon className="h-4 w-4 opacity-75" />{item.label}</span>
              <span className="text-[11px] tabular-nums text-[#aaa092]">{countByType(item.id)}</span>
            </button>;
          })}
        </section>

        <section className="space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaa092]">Đánh dấu</p>
          <button type="button" onClick={() => onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors ${filter.favoritesOnly ? 'bg-[#f7e6e5] text-[#9c5c60]' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}`}>
            <Heart className="h-4 w-4" /> Yêu thích
            <span className="ml-auto text-[11px] tabular-nums text-[#aaa092]">{resources.filter((resource) => resource.isFavorite).length}</span>
          </button>
          <button type="button" onClick={() => onFilterChange({ pinnedOnly: !filter.pinnedOnly, favoritesOnly: false, type: 'all' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors ${filter.pinnedOnly ? 'bg-[#f8efd9] text-[#94733b]' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}`}>
            <Pin className="h-4 w-4" /> Đã ghim
            <span className="ml-auto text-[11px] tabular-nums text-[#aaa092]">{resources.filter((resource) => resource.isPinned).length}</span>
          </button>
        </section>

        <section className="space-y-1">
          <div className="flex items-center justify-between px-3 mb-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaa092]">Bộ sưu tập</p>
            <button type="button" onClick={onOpenNewCollection} className="paper-button rounded-lg p-1.5 text-[#8b806f] hover:bg-[#eee7da]" title="Tạo bộ sưu tập" aria-label="Tạo bộ sưu tập"><FolderPlus className="h-4 w-4" /></button>
          </div>
          <button type="button" onClick={() => onFilterChange({ collectionId: 'all' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] ${(filter.collectionId ?? 'all') === 'all' ? 'bg-[var(--vault-accent-soft)] text-[var(--vault-ink)] font-semibold' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}`}>
            <Bookmark className="h-4 w-4" /> Tất cả bộ sưu tập
          </button>
          <button type="button" onClick={() => onFilterChange({ collectionId: 'uncategorized' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] ${filter.collectionId === 'uncategorized' ? 'bg-[var(--vault-accent-soft)] text-[var(--vault-ink)] font-semibold' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}`}>
            <FileText className="h-4 w-4" /> Chưa phân loại
            <span className="ml-auto text-[11px] tabular-nums text-[#aaa092]">{resources.filter((resource) => resource.collectionId === null).length}</span>
          </button>
          {collections.map((collection) => {
            const count = resources.filter((resource) => resource.collectionId === collection.id).length;
            const active = filter.collectionId === collection.id;
            return <div key={collection.id} className={`group flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] ${active ? 'bg-[var(--vault-accent-soft)] text-[var(--vault-ink)]' : 'text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)]'}`}>
              <button type="button" onClick={() => onFilterChange({ collectionId: collection.id })} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="vault-collection-dot h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: collection.color }} />
                <span className="truncate">{collection.name}</span>
              </button>
              <span className="text-[11px] tabular-nums text-[#aaa092]">{count}</span>
              <button type="button" onClick={() => onEditCollection(collection)} className="rounded-md p-1 text-[#b0a798] opacity-0 transition hover:text-[#75634b] group-hover:opacity-100 focus:opacity-100" title="Sửa bộ sưu tập" aria-label={`Sửa bộ sưu tập ${collection.name}`}><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => onDeleteCollection(collection.id)} className="rounded-md p-1 text-[#b0a798] opacity-0 transition hover:text-[#b66a6a] group-hover:opacity-100 focus:opacity-100" title="Xóa bộ sưu tập" aria-label={`Xóa bộ sưu tập ${collection.name}`}><Trash2 className="h-3.5 w-3.5" /></button>
            </div>;
          })}
        </section>
      </div>

      <div className="p-4 border-t border-[var(--vault-line)]">
        <button type="button" onClick={onOpenBackup} className="paper-button w-full flex items-center justify-center gap-2 rounded-xl border border-[#e3dacb] bg-[var(--vault-glass-strong)] px-3 py-3 text-[13px] font-medium text-[#6c604f] hover:bg-white hover:shadow-sm">
          <Database className="h-4 w-4" /> Sao lưu & khôi phục
        </button>
      </div>
    </aside>
  );
}
