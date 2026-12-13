import { useState } from 'react';
import { Plus, Search, SlidersHorizontal, Tag as TagIcon, X } from 'lucide-react';
import { SortOption, VaultResource } from './domain/types';
import { useVault } from './hooks/useVault';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ToastContainer } from './components/common/ToastContainer';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ResourceCard } from './components/resources/ResourceCard';
import { ResourceModal } from './components/resources/ResourceModal';
import { CollectionModal } from './components/collections/CollectionModal';
import { BackupModal } from './components/settings/BackupModal';

function VaultAppContent() {
  const {
    ready,
    isOnline,
    allResources,
    filteredResources,
    collections,
    filter,
    setFilter,
    toasts,
    pushToast,
    dismissToast,
    createResource,
    updateResource,
    deleteResource,
    toggleFavorite,
    togglePin,
    createCollection,
    deleteCollection,
    restoreBackup
  } = useVault();

  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<VaultResource | null>(null);
  const [collectionModalOpen, setCollectionModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);

  const collectionMap = new Map(collections.map((c) => [c.id, c]));

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex">
      <Sidebar
        resources={allResources}
        collections={collections}
        filter={filter}
        isOnline={isOnline}
        onFilterChange={(next) => setFilter((prev) => ({ ...prev, ...next }))}
        onOpenNewCollection={() => setCollectionModalOpen(true)}
        onDeleteCollection={deleteCollection}
        onOpenBackup={() => setBackupModalOpen(true)}
      />

      <main className="flex-1 min-w-0 pb-24 md:pb-8">
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-xl px-4 md:px-8 py-4 safe-pt">
          <div className="max-w-7xl mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 md:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 font-bold text-white">
                V
              </div>
              <div>
                <h1 className="text-base font-bold tracking-wider text-white">VAULT</h1>
                <p className="text-[11px] text-slate-400">
                  {allResources.length} tài nguyên • {isOnline ? 'Local-first' : 'Offline'}
                </p>
              </div>
            </div>

            <div className="flex-1 max-w-xl relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={filter.query ?? ''}
                onChange={(e) => setFilter((prev) => ({ ...prev, query: e.target.value }))}
                placeholder="Tìm kiếm link, mã màu, code, tag..."
                className="w-full rounded-xl border border-slate-800 bg-[#111827] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#111827] px-3 py-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                <select
                  value={filter.sortBy ?? 'pinned_newest'}
                  onChange={(e) =>
                    setFilter((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))
                  }
                  className="bg-transparent text-xs text-slate-200 focus:outline-none"
                >
                  <option value="pinned_newest" className="bg-[#111827]">Ghim & Mới nhất</option>
                  <option value="favorites_first" className="bg-[#111827]">Yêu thích trước</option>
                  <option value="newest" className="bg-[#111827]">Mới nhất</option>
                  <option value="oldest" className="bg-[#111827]">Cũ nhất</option>
                  <option value="title_asc" className="bg-[#111827]">Tên A–Z</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingResource(null);
                  setResourceModalOpen(true);
                }}
                className="hidden md:inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition"
              >
                <Plus className="h-4 w-4" />
                Thêm tài nguyên
              </button>
            </div>
          </div>

          {filter.tag && (
            <div className="max-w-7xl mx-auto mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-xs text-indigo-200">
                <TagIcon className="h-3 w-3" />
                Đang lọc theo #{filter.tag}
                <button
                  type="button"
                  onClick={() => setFilter((prev) => ({ ...prev, tag: null }))}
                  className="ml-1 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            </div>
          )}
        </header>

        <section className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          {!ready ? (
            <div className="py-20 text-center text-sm text-slate-400">Đang khởi tạo VAULT...</div>
          ) : filteredResources.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-800 bg-[#111827]/50 py-16 px-6 text-center">
              <p className="text-base font-medium text-slate-200">Chưa có tài nguyên phù hợp</p>
              <p className="mt-1 text-sm text-slate-400">
                Thử thay đổi bộ lọc hoặc nhấn nút thêm mới để lưu tài nguyên đầu tiên.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredResources.map((item) => (
                <ResourceCard
                  key={item.id}
                  resource={item}
                  collection={item.collectionId ? collectionMap.get(item.collectionId) : undefined}
                  onToggleFavorite={toggleFavorite}
                  onTogglePin={togglePin}
                  onEdit={(res) => {
                    setEditingResource(res);
                    setResourceModalOpen(true);
                  }}
                  onDelete={deleteResource}
                  onTagClick={(tag) => setFilter((prev) => ({ ...prev, tag }))}
                  onNotify={(msg) => pushToast('success', msg)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <MobileNav
        filter={filter}
        onFilterChange={(next) => setFilter((prev) => ({ ...prev, ...next }))}
        onOpenNewResource={() => {
          setEditingResource(null);
          setResourceModalOpen(true);
        }}
        onOpenNewCollection={() => setCollectionModalOpen(true)}
        onOpenBackup={() => setBackupModalOpen(true)}
      />

      <ResourceModal
        open={resourceModalOpen}
        editing={editingResource}
        collections={collections}
        defaultCollectionId={
          filter.collectionId && filter.collectionId !== 'all' && filter.collectionId !== 'uncategorized'
            ? filter.collectionId
            : null
        }
        onClose={() => setResourceModalOpen(false)}
        onCreate={async (input) => {
          await createResource(input);
        }}
        onUpdate={async (id, patch) => {
          await updateResource(id, patch);
        }}
      />

      <CollectionModal
        open={collectionModalOpen}
        onClose={() => setCollectionModalOpen(false)}
        onCreate={async (name, icon, color, desc) => {
          await createCollection(name, icon, color, desc);
        }}
      />

      <BackupModal
        open={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
        onRestore={restoreBackup}
        onNotify={pushToast}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <VaultAppContent />
    </ErrorBoundary>
  );
}
