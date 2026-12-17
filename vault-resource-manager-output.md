# 📁 PROJECT EXPORT FOR LLMs

## 📊 Project Information

- **Project Name**: `vault-resource-manager`
- **Generated On**: 2026-12-17 09:22:08 (Asia/Saigon / GMT+07:00)
- **Total Files Processed**: 48
- **Export Tool**: Easy Whole Project to Single Text File for LLMs v1.1.0
- **Tool Author**: Jota / José Guilherme Pandolfi

### ⚙️ Export Configuration

| Setting | Value |
|---------|-------|
| Language | `en` |
| Max File Size | `1 MB` |
| Include Hidden Files | `false` |
| Output Format | `md` |

## 🌳 Project Structure

```
├── 📁 public/
│   ├── 📁 icons/
│   │   └── 📄 icon.svg (942 B)
│   └── 📄 manifest.webmanifest (443 B)
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 collections/
│   │   │   └── 📄 CollectionModal.tsx (3.64 KB)
│   │   ├── 📁 common/
│   │   │   ├── 📄 ErrorBoundary.tsx (1.64 KB)
│   │   │   └── 📄 ToastContainer.tsx (1.78 KB)
│   │   ├── 📁 layout/
│   │   │   ├── 📄 MobileNav.tsx (2.3 KB)
│   │   │   └── 📄 Sidebar.tsx (7.21 KB)
│   │   ├── 📁 resources/
│   │   │   ├── 📄 ResourceCard.tsx (8.67 KB)
│   │   │   └── 📄 ResourceModal.tsx (12.53 KB)
│   │   └── 📁 settings/
│   │       └── 📄 BackupModal.tsx (7.82 KB)
│   ├── 📁 constants/
│   │   └── 📄 paperTones.ts (950 B)
│   ├── 📁 domain/
│   │   ├── 📄 errors.ts (1.49 KB)
│   │   ├── 📄 ResourceFactory.ts (2.25 KB)
│   │   └── 📄 types.ts (3.33 KB)
│   ├── 📁 hooks/
│   │   ├── 📄 useVault.ts (4.74 KB)
│   │   └── 📄 useWorkspacePreferences.ts (2.24 KB)
│   ├── 📁 infrastructure/
│   │   └── 📁 db/
│   │       ├── 📄 DexieRepositories.ts (2.93 KB)
│   │       ├── 📄 IRepository.ts (286 B)
│   │       └── 📄 VaultDatabase.ts (958 B)
│   ├── 📁 services/
│   │   ├── 📄 BackupService.ts (5.48 KB)
│   │   ├── 📄 ClipboardService.ts (708 B)
│   │   ├── 📄 CollectionService.ts (2.33 KB)
│   │   ├── 📄 ResourceService.ts (7.07 KB)
│   │   ├── 📄 SeedService.ts (3.64 KB)
│   │   └── 📄 ServiceContainer.ts (1.53 KB)
│   ├── 📁 tests/
│   │   ├── 📄 BackupService.test.ts (4.35 KB)
│   │   ├── 📄 CanvasLayoutUtils.test.ts (928 B)
│   │   ├── 📄 ColorUtils.test.ts (944 B)
│   │   ├── 📄 ResourceService.test.ts (3.34 KB)
│   │   ├── 📄 ResourceValidator.test.ts (3.38 KB)
│   │   ├── 📄 setup.ts (30 B)
│   │   └── 📄 WorkspacePreferences.test.ts (1.99 KB)
│   ├── 📁 utils/
│   │   ├── 📄 CanvasLayoutUtils.ts (1.3 KB)
│   │   ├── 📄 ChecksumUtils.ts (720 B)
│   │   └── 📄 ColorUtils.ts (2.67 KB)
│   ├── 📁 validators/
│   │   ├── 📄 BackupValidator.ts (6.46 KB)
│   │   ├── 📄 ImageDataUrlValidator.ts (1.94 KB)
│   │   └── 📄 ResourceValidator.ts (4.81 KB)
│   ├── 📄 App.tsx (24.18 KB)
│   ├── 📄 index.css (5.26 KB)
│   └── 📄 main.tsx (236 B)
├── 📄 index.html (1.04 KB)
├── 📄 package.json (1 KB)
├── 📄 postcss.config.js (79 B)
├── 📄 tailwind.config.js (649 B)
├── 📄 tsconfig.json (562 B)
├── 📄 tsconfig.node.json (213 B)
└── 📄 vite.config.ts (1.38 KB)
```

## 📑 Table of Contents

**Project Files:**

- [📄 src/components/collections/CollectionModal.tsx](#📄-src-components-collections-collectionmodal-tsx)
- [📄 src/components/common/ErrorBoundary.tsx](#📄-src-components-common-errorboundary-tsx)
- [📄 src/components/common/ToastContainer.tsx](#📄-src-components-common-toastcontainer-tsx)
- [📄 src/components/layout/MobileNav.tsx](#📄-src-components-layout-mobilenav-tsx)
- [📄 src/components/layout/Sidebar.tsx](#📄-src-components-layout-sidebar-tsx)
- [📄 src/components/resources/ResourceCard.tsx](#📄-src-components-resources-resourcecard-tsx)
- [📄 src/components/resources/ResourceModal.tsx](#📄-src-components-resources-resourcemodal-tsx)
- [📄 src/components/settings/BackupModal.tsx](#📄-src-components-settings-backupmodal-tsx)
- [📄 src/constants/paperTones.ts](#📄-src-constants-papertones-ts)
- [📄 src/domain/errors.ts](#📄-src-domain-errors-ts)
- [📄 src/domain/ResourceFactory.ts](#📄-src-domain-resourcefactory-ts)
- [📄 src/domain/types.ts](#📄-src-domain-types-ts)
- [📄 src/hooks/useVault.ts](#📄-src-hooks-usevault-ts)
- [📄 src/hooks/useWorkspacePreferences.ts](#📄-src-hooks-useworkspacepreferences-ts)
- [📄 src/infrastructure/db/DexieRepositories.ts](#📄-src-infrastructure-db-dexierepositories-ts)
- [📄 src/infrastructure/db/IRepository.ts](#📄-src-infrastructure-db-irepository-ts)
- [📄 src/infrastructure/db/VaultDatabase.ts](#📄-src-infrastructure-db-vaultdatabase-ts)
- [📄 src/services/BackupService.ts](#📄-src-services-backupservice-ts)
- [📄 src/services/ClipboardService.ts](#📄-src-services-clipboardservice-ts)
- [📄 src/services/CollectionService.ts](#📄-src-services-collectionservice-ts)
- [📄 src/services/ResourceService.ts](#📄-src-services-resourceservice-ts)
- [📄 src/services/SeedService.ts](#📄-src-services-seedservice-ts)
- [📄 src/services/ServiceContainer.ts](#📄-src-services-servicecontainer-ts)
- [📄 src/tests/BackupService.test.ts](#📄-src-tests-backupservice-test-ts)
- [📄 src/tests/CanvasLayoutUtils.test.ts](#📄-src-tests-canvaslayoututils-test-ts)
- [📄 src/tests/ColorUtils.test.ts](#📄-src-tests-colorutils-test-ts)
- [📄 src/tests/ResourceService.test.ts](#📄-src-tests-resourceservice-test-ts)
- [📄 src/tests/ResourceValidator.test.ts](#📄-src-tests-resourcevalidator-test-ts)
- [📄 src/tests/setup.ts](#📄-src-tests-setup-ts)
- [📄 src/tests/WorkspacePreferences.test.ts](#📄-src-tests-workspacepreferences-test-ts)
- [📄 src/utils/CanvasLayoutUtils.ts](#📄-src-utils-canvaslayoututils-ts)
- [📄 src/utils/ChecksumUtils.ts](#📄-src-utils-checksumutils-ts)
- [📄 src/utils/ColorUtils.ts](#📄-src-utils-colorutils-ts)
- [📄 src/validators/BackupValidator.ts](#📄-src-validators-backupvalidator-ts)
- [📄 src/validators/ImageDataUrlValidator.ts](#📄-src-validators-imagedataurlvalidator-ts)
- [📄 src/validators/ResourceValidator.ts](#📄-src-validators-resourcevalidator-ts)
- [📄 src/App.tsx](#📄-src-app-tsx)
- [📄 src/index.css](#📄-src-index-css)
- [📄 src/main.tsx](#📄-src-main-tsx)
- [📄 index.html](#📄-index-html)
- [📄 package.json](#📄-package-json)
- [📄 postcss.config.js](#📄-postcss-config-js)
- [📄 tailwind.config.js](#📄-tailwind-config-js)
- [📄 tsconfig.json](#📄-tsconfig-json)
- [📄 tsconfig.node.json](#📄-tsconfig-node-json)
- [📄 vite.config.ts](#📄-vite-config-ts)

---

## 📈 Project Statistics

| Metric | Count |
|--------|-------|
| Total Files | 48 |
| Total Directories | 18 |
| Text Files | 46 |
| Binary Files | 2 |
| Total Size | 154.16 KB |

### 📄 File Types Distribution

| Extension | Count |
|-----------|-------|
| `.ts` | 29 |
| `.tsx` | 10 |
| `.json` | 3 |
| `.js` | 2 |
| `.svg` | 1 |
| `.webmanifest` | 1 |
| `.css` | 1 |
| `.html` | 1 |

## 💻 File Code Contents

## 🚫 Binary/Excluded Files

The following files were not included in the text content:

- `public/icons/icon.svg`

## 🚫 Binary/Excluded Files

The following files were not included in the text content:

- `public/manifest.webmanifest`

### <a id="📄-src-components-collections-collectionmodal-tsx"></a>📄 `src/components/collections/CollectionModal.tsx`

**File Info:**
- **Size**: 3.64 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/collections/CollectionModal.tsx`
- **Relative Path**: `src/components/collections`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `d7251ddbbae1c4afa045d45ec6871f6b`
- **SHA256**: `6c8409683ba93f355483c2bdb14fcc8f7e63208b065efd54e19df258667f297d`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useState } from 'react';
import { X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';

interface CollectionModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, icon: string, color: string, description?: string) => Promise<void>;
}

const PRESET_COLORS = ['#d9b96f', '#d68d91', '#83aa91', '#8da9c0', '#aa96c5', '#d49b70'];

export function CollectionModal({ open, onClose, onCreate }: CollectionModalProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      await onCreate(name, 'folder', color, description);
      setName('');
      setDescription('');
      onClose();
    } catch (err) {
      if (err instanceof ValidationError) setError(err.fieldErrors.name || err.message);
      else setError('Không thể tạo bộ sưu tập.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#302b24]/35 p-0 backdrop-blur-[3px] md:items-center md:p-4">
      <div className="w-full max-w-md rounded-t-[28px] border border-[#e7e0d4] bg-[#fffdf8] p-6 shadow-2xl safe-pb md:rounded-[28px]">
        <div className="flex items-center justify-between border-b border-[#eee8dd] pb-4">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a69a87]">Sắp xếp ý tưởng</p><h2 className="mt-1 font-serif text-xl font-semibold text-[#494235]">Bộ sưu tập mới</h2></div>
          <button type="button" onClick={onClose} className="paper-button rounded-xl p-2 text-[#938a7d] hover:bg-[#f1ece3]" aria-label="Đóng"><X className="h-5 w-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div><label className="mb-1.5 block text-xs font-medium text-[#756b5d]">Tên bộ sưu tập *</label><input autoFocus type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ví dụ: Cảm hứng giao diện..." className="paper-control w-full rounded-xl px-3.5 py-3 text-sm" />{error && <p role="alert" className="mt-1 text-xs text-[#b45e62]">{error}</p>}</div>
          <fieldset><legend className="mb-2 block text-xs font-medium text-[#756b5d]">Màu nhận diện</legend><div className="flex flex-wrap gap-3">{PRESET_COLORS.map((preset) => <button key={preset} type="button" onClick={() => setColor(preset)} aria-label={`Chọn màu ${preset}`} aria-pressed={color === preset} style={{ backgroundColor: preset }} className={`h-9 w-9 rounded-full border border-black/5 transition ${color === preset ? 'ring-2 ring-[#77634a] ring-offset-2 ring-offset-[#fffdf8]' : ''}`} />)}</div></fieldset>
          <div><label className="mb-1.5 block text-xs font-medium text-[#756b5d]">Mô tả · tùy chọn</label><input type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Một vài từ về bộ sưu tập..." className="paper-control w-full rounded-xl px-3.5 py-3 text-sm" /></div>
          <div className="flex justify-end gap-2 border-t border-[#eee8dd] pt-4"><button type="button" onClick={onClose} className="paper-button rounded-xl px-4 py-3 text-sm text-[#7d7468] hover:bg-[#f1ece3]">Hủy</button><button type="submit" className="paper-button rounded-xl bg-[#76634b] px-5 py-3 text-sm font-medium text-white hover:bg-[#62513d]">Tạo bộ sưu tập</button></div>
        </form>
      </div>
    </div>
  );
}

```

---

### <a id="📄-src-components-common-errorboundary-tsx"></a>📄 `src/components/common/ErrorBoundary.tsx`

**File Info:**
- **Size**: 1.64 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/common/ErrorBoundary.tsx`
- **Relative Path**: `src/components/common`
- **Created**: 2026-12-13 13:10:36 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `e631ca761c6a6fd612d8077f8abb758b`
- **SHA256**: `e904f441c6245fbeaea277f49e7460376280627c34eb0f7e55463b39dce747fb`
- **Encoding**: UTF-8

**File code content:**

```typescript
import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false, message: '' };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Đã xảy ra lỗi không mong muốn.' };
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090D16] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-rose-500/30 bg-[#111827] p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold text-white">Đã xảy ra sự cố giao diện</h2>
            <p className="mt-2 text-sm text-slate-400">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition"
            >
              <RotateCcw className="h-4 w-4" />
              Tải lại VAULT
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

```

---

### <a id="📄-src-components-common-toastcontainer-tsx"></a>📄 `src/components/common/ToastContainer.tsx`

**File Info:**
- **Size**: 1.78 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/common/ToastContainer.tsx`
- **Relative Path**: `src/components/common`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `35a324dccc3938c2b98e9a25d6ac3db3`
- **SHA256**: `4590e8575cb130f7f12d8d60ed59589ea147105a2a23656b15296a4a265a1d6e`
- **Encoding**: ASCII

**File code content:**

```typescript
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const TOAST_STYLES = {
  success: { container: 'border-[#cbdccf] bg-[#f0f6ef] text-[#405d48]', icon: 'text-[#72947a]' },
  error: { container: 'border-[#edcfca] bg-[#fbefec] text-[#8f4f49]', icon: 'text-[#b86e66]' },
  info: { container: 'border-[#d7dfdf] bg-[#f0f5f4] text-[#50696a]', icon: 'text-[#769395]' }
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div aria-live="polite" aria-relevant="additions" className="fixed bottom-24 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 md:bottom-5">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];
        const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;
        return (
          <div key={toast.id} role={toast.type === 'error' ? 'alert' : 'status'}
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg shadow-[#524430]/10 backdrop-blur-md ${style.container}`}>
            <Icon className={`h-4 w-4 shrink-0 ${style.icon}`} />
            <span className="min-w-0 flex-1 leading-snug">{toast.message}</span>
            <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Đóng thông báo"
              className="paper-button rounded-lg p-1 opacity-60 hover:bg-black/5 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

```

---

### <a id="📄-src-components-layout-mobilenav-tsx"></a>📄 `src/components/layout/MobileNav.tsx`

**File Info:**
- **Size**: 2.3 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/layout/MobileNav.tsx`
- **Relative Path**: `src/components/layout`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `ccc8f91b3e928c9bc51a4ea029cdee2d`
- **SHA256**: `90618d61f61d5d407b380bb3dfbeb81331a17da8d6696a5861224b637adc3b64`
- **Encoding**: ASCII

**File code content:**

```typescript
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

```

---

### <a id="📄-src-components-layout-sidebar-tsx"></a>📄 `src/components/layout/Sidebar.tsx`

**File Info:**
- **Size**: 7.21 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/layout/Sidebar.tsx`
- **Relative Path**: `src/components/layout`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `2c4fca020961a8fd6905d6461c9a87a2`
- **SHA256**: `f3283bb086895fcac3a15ec8196f3f9434ad7c251eb5be6be8fedae8c984c03b`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { Bookmark, Code2, Database, FileText, FolderPlus, Heart, Image as ImageIcon, Layers, Link2, Palette, Pin, Trash2 } from 'lucide-react';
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
  { id: 'all', label: 'Tất cả ghi chú', icon: Layers },
  { id: 'link', label: 'Liên kết', icon: Link2 },
  { id: 'image', label: 'Hình ảnh', icon: ImageIcon },
  { id: 'color', label: 'Bảng màu', icon: Palette },
  { id: 'text', label: 'Văn bản', icon: FileText },
  { id: 'code', label: 'Đoạn mã', icon: Code2 }
];

export function Sidebar({ resources, collections, filter, isOnline, onFilterChange, onOpenNewCollection, onDeleteCollection, onOpenBackup }: SidebarProps) {
  const countByType = (type: ResourceType | 'all') => type === 'all' ? resources.length : resources.filter((resource) => resource.type === type).length;
  const isAllActive = (filter.type ?? 'all') === 'all' && !filter.favoritesOnly && !filter.pinnedOnly;

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col border-r border-[#e7e0d4] bg-[#fbf8f1]/90 h-screen sticky top-0 select-none">
      <div className="px-6 pt-7 pb-6 border-b border-[#e7e0d4]">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-[#e9dfcc] flex items-center justify-center text-[#5f503e] font-serif text-xl shadow-sm">v.</div>
          <div><h1 className="text-lg font-semibold tracking-tight text-[#38362f]">VAULT</h1><p className="text-[11px] text-[#948b7d]">your little idea desk</p></div>
        </div>
        <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#8c8478]">
          <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-[#86a88f]' : 'bg-[#d5a35f]'}`} />
          {isOnline ? 'Lưu trữ trên thiết bị' : 'Đang ngoại tuyến'}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-7">
        <section className="space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaa092]">Không gian của bạn</p>
          {TYPE_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.id === 'all' ? isAllActive : filter.type === item.id && !filter.favoritesOnly && !filter.pinnedOnly;
            return <button key={item.id} type="button" onClick={() => onFilterChange({ type: item.id, favoritesOnly: false, pinnedOnly: false })}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] transition-colors ${active ? 'bg-[#eee7da] text-[#554936] font-semibold' : 'text-[#777064] hover:bg-[#f0ece4] hover:text-[#39362f]'}`}>
              <span className="flex items-center gap-3"><Icon className="h-4 w-4 opacity-75" />{item.label}</span>
              <span className="text-[11px] tabular-nums text-[#aaa092]">{countByType(item.id)}</span>
            </button>;
          })}
        </section>

        <section className="space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaa092]">Đánh dấu</p>
          <button type="button" onClick={() => onFilterChange({ favoritesOnly: !filter.favoritesOnly, pinnedOnly: false, type: 'all' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors ${filter.favoritesOnly ? 'bg-[#f7e6e5] text-[#9c5c60]' : 'text-[#777064] hover:bg-[#f0ece4]'}`}>
            <Heart className="h-4 w-4" /> Yêu thích
            <span className="ml-auto text-[11px] tabular-nums text-[#aaa092]">{resources.filter((resource) => resource.isFavorite).length}</span>
          </button>
          <button type="button" onClick={() => onFilterChange({ pinnedOnly: !filter.pinnedOnly, favoritesOnly: false, type: 'all' })}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors ${filter.pinnedOnly ? 'bg-[#f8efd9] text-[#94733b]' : 'text-[#777064] hover:bg-[#f0ece4]'}`}>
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
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] ${(filter.collectionId ?? 'all') === 'all' ? 'bg-[#eee7da] text-[#554936] font-semibold' : 'text-[#777064] hover:bg-[#f0ece4]'}`}>
            <Bookmark className="h-4 w-4" /> Tất cả bộ sưu tập
          </button>
          {collections.map((collection) => {
            const count = resources.filter((resource) => resource.collectionId === collection.id).length;
            const active = filter.collectionId === collection.id;
            return <div key={collection.id} className={`group flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] ${active ? 'bg-[#eee7da] text-[#554936]' : 'text-[#777064] hover:bg-[#f0ece4]'}`}>
              <button type="button" onClick={() => onFilterChange({ collectionId: collection.id })} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: collection.color }} />
                <span className="truncate">{collection.name}</span>
              </button>
              <span className="text-[11px] tabular-nums text-[#aaa092]">{count}</span>
              <button type="button" onClick={() => onDeleteCollection(collection.id)} className="rounded-md p-1 text-[#b0a798] opacity-0 transition hover:text-[#b66a6a] group-hover:opacity-100 focus:opacity-100" title="Xóa bộ sưu tập" aria-label={`Xóa bộ sưu tập ${collection.name}`}><Trash2 className="h-3.5 w-3.5" /></button>
            </div>;
          })}
        </section>
      </div>

      <div className="p-4 border-t border-[#e7e0d4]">
        <button type="button" onClick={onOpenBackup} className="paper-button w-full flex items-center justify-center gap-2 rounded-xl border border-[#e3dacb] bg-[#fffdf8] px-3 py-3 text-[13px] font-medium text-[#6c604f] hover:bg-white hover:shadow-sm">
          <Database className="h-4 w-4" /> Sao lưu & khôi phục
        </button>
      </div>
    </aside>
  );
}

```

---

### <a id="📄-src-components-resources-resourcecard-tsx"></a>📄 `src/components/resources/ResourceCard.tsx`

**File Info:**
- **Size**: 8.67 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/resources/ResourceCard.tsx`
- **Relative Path**: `src/components/resources`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `767d70ffc0ac8e1be55cf169fcbf65cb`
- **SHA256**: `cb57e934ddd42ceaa60719eebbe9fd4ac4cdef8b13eb41b7e5ab85fe4032df06`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { Check, Code2, Copy, ExternalLink, FileText, Heart, Image as ImageIcon, Link2, Palette, Pencil, Pin, Trash2 } from 'lucide-react';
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
}

const TYPE_META = {
  link: { label: 'Liên kết', icon: Link2, color: '#66849a' },
  image: { label: 'Hình ảnh', icon: ImageIcon, color: '#8a739c' },
  color: { label: 'Màu sắc', icon: Palette, color: '#b16e78' },
  text: { label: 'Ghi chú', icon: FileText, color: '#6d927b' },
  code: { label: 'Đoạn mã', icon: Code2, color: '#a07c50' }
};

export function ResourceCard({ resource, collection, onToggleFavorite, onTogglePin, onEdit, onDelete, onTagClick, onNotify }: ResourceCardProps) {
  const [copied, setCopied] = useState(false);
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

  return <article className={`vault-resource-item paper-card group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[20px] border p-4 sm:p-5 ${resource.isPinned ? 'ring-2 ring-[#b99d6d]/35' : ''}`}
    style={{ backgroundColor: tone.color, borderColor: tone.border, color: tone.ink }}>
    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-black/[0.035]" />
    <div className="relative">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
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
        <button type="button" onClick={() => onEdit(resource)} className="paper-button rounded-lg p-2 opacity-60 hover:bg-white/60 hover:opacity-100" title="Chỉnh sửa" aria-label="Chỉnh sửa"><Pencil className="h-3.5 w-3.5" /></button>
        <button type="button" onClick={() => onDelete(resource.id)} className="paper-button rounded-lg p-2 opacity-55 hover:bg-[#f5dede] hover:text-[#a34e55] hover:opacity-100" title="Xóa" aria-label="Xóa"><Trash2 className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  </article>;
}

```

---

### <a id="📄-src-components-resources-resourcemodal-tsx"></a>📄 `src/components/resources/ResourceModal.tsx`

**File Info:**
- **Size**: 12.53 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/resources/ResourceModal.tsx`
- **Relative Path**: `src/components/resources`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `24c8a20e4ec132cb3b5f50f6d7da5aa2`
- **SHA256**: `a012ccb4b2cc9f5dbf9843ff6687a20263ae6b88d36cdec7915848f4ccda47be`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { ValidationError } from '../../domain/errors';
import { Collection, CreateResourceInput, PaperTone, ResourceType, UpdateResourceInput, VaultResource } from '../../domain/types';
import { ColorUtils } from '../../utils/ColorUtils';
import { ResourceValidator } from '../../validators/ResourceValidator';
import { PAPER_TONES } from '../../constants/paperTones';

interface ResourceModalProps {
  open: boolean; editing: VaultResource | null; collections: Collection[]; defaultCollectionId?: string | null;
  onClose: () => void; onCreate: (input: CreateResourceInput) => Promise<void>;
  onUpdate: (id: string, patch: UpdateResourceInput) => Promise<void>;
}
const CODE_LANGUAGES = ['typescript', 'javascript', 'python', 'html', 'css', 'sql', 'json', 'bash', 'swift', 'csharp'];
const fieldClass = 'paper-control w-full rounded-xl px-3.5 py-3 text-sm';
const labelClass = 'mb-1.5 block text-xs font-medium text-[#756b5d]';

export function ResourceModal({ open, editing, collections, defaultCollectionId, onClose, onCreate, onUpdate }: ResourceModalProps) {
  const [type, setType] = useState<ResourceType>('link');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [url, setUrl] = useState('');
  const [colorInput, setColorInput] = useState('#6366F1');
  const [content, setContent] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [dataUrl, setDataUrl] = useState('');
  const [mimeType, setMimeType] = useState('image/png');
  const [sizeBytes, setSizeBytes] = useState(0);
  const [paperTone, setPaperTone] = useState<PaperTone>('paper');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (editing) {
      setType(editing.type); setTitle(editing.title); setDescription(editing.description ?? '');
      setCollectionId(editing.collectionId ?? ''); setTagsInput(editing.tags.join(', '));
      setUrl(editing.type === 'link' ? editing.url : '');
      setColorInput(editing.type === 'color' ? editing.hex : '#6366F1');
      setContent(editing.type === 'text' ? editing.content : '');
      setCode(editing.type === 'code' ? editing.code : '');
      setLanguage(editing.type === 'code' ? editing.language : 'typescript');
      setDataUrl(editing.type === 'image' ? editing.dataUrl : '');
      setMimeType(editing.type === 'image' ? editing.mimeType : 'image/png');
      setSizeBytes(editing.type === 'image' ? editing.sizeBytes : 0);
      setPaperTone(editing.paperTone ?? 'paper');
    } else {
      setType('link'); setTitle(''); setDescription(''); setCollectionId(defaultCollectionId ?? '');
      setTagsInput(''); setUrl(''); setColorInput('#6366F1'); setContent(''); setCode('');
      setLanguage('typescript'); setDataUrl(''); setMimeType('image/png'); setSizeBytes(0);
      setPaperTone('paper');
    }
  }, [open, editing, defaultCollectionId]);

  if (!open) return null;
  const parsedColor = ColorUtils.parse(colorInput);

  const handleImageUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setErrors((previous) => ({ ...previous, dataUrl: 'Chỉ hỗ trợ tệp hình ảnh.' })); return; }
    if (file.size > ResourceValidator.MAX_IMAGE_BYTES) { setErrors((previous) => ({ ...previous, dataUrl: 'Ảnh tối đa 5 MB.' })); return; }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setDataUrl(reader.result); setMimeType(file.type); setSizeBytes(file.size);
      if (!title.trim()) setTitle(file.name.replace(/\.[^.]+$/, ''));
      setErrors((previous) => { const next = { ...previous }; delete next.dataUrl; return next; });
    };
    reader.onerror = () => setErrors((previous) => ({ ...previous, dataUrl: 'Không thể đọc tệp ảnh.' }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true); setErrors({});
    const tags = tagsInput.split(',').map((tag) => tag.trim()).filter(Boolean);
    try {
      if (editing) {
        await onUpdate(editing.id, {
          title, description, collectionId: collectionId || null, tags, paperTone,
          url: type === 'link' ? url : undefined, colorInput: type === 'color' ? colorInput : undefined,
          content: type === 'text' ? content : undefined, code: type === 'code' ? code : undefined,
          language: type === 'code' ? language : undefined, dataUrl: type === 'image' ? dataUrl : undefined,
          mimeType: type === 'image' ? mimeType : undefined, sizeBytes: type === 'image' ? sizeBytes : undefined
        });
      } else {
        await onCreate({ type, title, description, collectionId: collectionId || null, tags, paperTone, url, colorInput, content, code, language, dataUrl, mimeType, sizeBytes });
      }
      onClose();
    } catch (error) {
      if (error instanceof ValidationError) setErrors(error.fieldErrors);
      else setErrors({ form: error instanceof Error ? error.message : 'Không thể lưu ghi chú.' });
    } finally { setSubmitting(false); }
  };

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#302b24]/35 p-0 backdrop-blur-[3px] md:items-center md:p-4">
    <div className="max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-t-[28px] border border-[#e7e0d4] bg-[#fffdf8] p-5 shadow-2xl safe-pb md:rounded-[28px] md:p-7">
      <div className="flex items-center justify-between border-b border-[#eee8dd] pb-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a69a87]">Một điều muốn lưu lại</p><h2 className="mt-1 font-serif text-xl font-semibold text-[#494235]">{editing ? 'Chỉnh sửa ghi chú' : 'Tạo ghi chú mới'}</h2></div>
        <button type="button" onClick={onClose} className="paper-button rounded-xl p-2 text-[#938a7d] hover:bg-[#f1ece3]" aria-label="Đóng"><X className="h-5 w-5" /></button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        {!editing && <div className="grid grid-cols-5 gap-1 rounded-2xl bg-[#f3eee5] p-1">
          {(['link', 'image', 'color', 'text', 'code'] as ResourceType[]).map((item) => <button key={item} type="button" onClick={() => { setType(item); setErrors({}); }}
            className={`paper-button rounded-xl py-2.5 text-[11px] font-medium capitalize sm:text-xs ${type === item ? 'bg-[#fffdf8] text-[#594a36] shadow-sm' : 'text-[#948a7b] hover:text-[#554936]'}`}>
            {{ link: 'Link', image: 'Ảnh', color: 'Màu', text: 'Note', code: 'Code' }[item]}
          </button>)}
        </div>}

        <div><label className={labelClass}>Tiêu đề *</label><input type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Điều bạn muốn ghi nhớ..." className={fieldClass} />{errors.title && <p className="mt-1 text-xs text-[#b45e62]">{errors.title}</p>}</div>
        {type === 'link' && <div><label className={labelClass}>Đường dẫn *</label><input type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" className={fieldClass} />{errors.url && <p className="mt-1 text-xs text-[#b45e62]">{errors.url}</p>}</div>}
        {type === 'color' && <div><label className={labelClass}>Mã màu (HEX hoặc RGB) *</label><div className="flex items-center gap-3"><input type="color" value={parsedColor?.hex ?? '#6366F1'} onChange={(event) => setColorInput(event.target.value.toUpperCase())} className="h-12 w-14 cursor-pointer rounded-xl border border-[#e4dccf] bg-white p-1" /><input type="text" value={colorInput} onChange={(event) => setColorInput(event.target.value)} placeholder="#6366F1 hoặc rgb(99, 102, 241)" className={`${fieldClass} font-mono`} /></div>{parsedColor && <p className="mt-2 text-[11px] font-mono text-[#938a7d]">{parsedColor.hex} · {parsedColor.rgb} · {parsedColor.hsl}</p>}{errors.colorInput && <p className="mt-1 text-xs text-[#b45e62]">{errors.colorInput}</p>}</div>}
        {type === 'image' && <div><label className={labelClass}>Hình ảnh · lưu offline, tối đa 5 MB *</label><label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9cfbf] bg-[#f8f5ee] p-4 transition hover:border-[#b8a486]">{dataUrl ? <img src={dataUrl} alt="Xem trước ảnh" className="max-h-44 rounded-xl object-contain" /> : <div className="flex flex-col items-center gap-2 text-[#958a7a]"><Upload className="h-6 w-6" /><span className="text-xs">Chọn ảnh từ thiết bị</span></div>}<input type="file" accept="image/*" className="sr-only" onChange={(event) => handleImageUpload(event.target.files?.[0])} /></label>{errors.dataUrl && <p className="mt-1 text-xs text-[#b45e62]">{errors.dataUrl}</p>}</div>}
        {type === 'text' && <div><label className={labelClass}>Nội dung *</label><textarea rows={5} value={content} onChange={(event) => setContent(event.target.value)} placeholder="Một ý tưởng, prompt hay điều cần nhớ..." className={`${fieldClass} resize-y leading-6`} />{errors.content && <p className="mt-1 text-xs text-[#b45e62]">{errors.content}</p>}</div>}
        {type === 'code' && <div className="space-y-3"><div><label className={labelClass}>Ngôn ngữ</label><select value={language} onChange={(event) => setLanguage(event.target.value)} className={fieldClass}>{CODE_LANGUAGES.map((item) => <option key={item} value={item}>{item}</option>)}</select></div><div><label className={labelClass}>Đoạn mã *</label><textarea rows={6} value={code} onChange={(event) => setCode(event.target.value)} placeholder="Dán đoạn mã tại đây..." className={`${fieldClass} resize-y font-mono text-xs leading-5`} />{errors.code && <p className="mt-1 text-xs text-[#b45e62]">{errors.code}</p>}</div></div>}

        <fieldset><legend className={labelClass}>Chọn màu giấy</legend><div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PAPER_TONES.map((tone) => <button key={tone.id} type="button" onClick={() => setPaperTone(tone.id)} aria-label={tone.label} aria-pressed={paperTone === tone.id}
            className={`paper-button flex min-h-[62px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[10px] font-medium ${paperTone === tone.id ? 'border-[#8d795b] ring-2 ring-[#b8a486]/30' : 'border-black/5'}`}
            style={{ backgroundColor: tone.color, color: tone.ink }}><span className="h-3 w-3 rounded-full border border-black/10" style={{ backgroundColor: tone.color }} />{tone.label}</button>)}
        </div></fieldset>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label className={labelClass}>Bộ sưu tập</label><select value={collectionId} onChange={(event) => setCollectionId(event.target.value)} className={fieldClass}><option value="">Chưa phân loại</option>{collections.map((collection) => <option key={collection.id} value={collection.id}>{collection.name}</option>)}</select></div>
          <div><label className={labelClass}>Thẻ · cách nhau bằng dấu phẩy</label><input type="text" value={tagsInput} onChange={(event) => setTagsInput(event.target.value)} placeholder="ui, react, ý tưởng" className={fieldClass} /></div>
        </div>
        <div><label className={labelClass}>Mô tả ngắn · không bắt buộc</label><input type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Thêm một chút ngữ cảnh..." className={fieldClass} /></div>
        {errors.form && <p role="alert" className="rounded-xl bg-[#f9e7e5] px-3 py-2 text-xs text-[#a34e55]">{errors.form}</p>}
        <div className="flex justify-end gap-2 border-t border-[#eee8dd] pt-4">
          <button type="button" onClick={onClose} className="paper-button rounded-xl px-4 py-3 text-sm text-[#7d7468] hover:bg-[#f1ece3]">Hủy</button>
          <button type="submit" disabled={submitting} className="paper-button rounded-xl bg-[#76634b] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#62513d] disabled:cursor-wait disabled:opacity-60">{submitting ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Lưu ghi chú'}</button>
        </div>
      </form>
    </div>
  </div>;
}

```

---

### <a id="📄-src-components-settings-backupmodal-tsx"></a>📄 `src/components/settings/BackupModal.tsx`

**File Info:**
- **Size**: 7.82 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/components/settings/BackupModal.tsx`
- **Relative Path**: `src/components/settings`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `5f1270d2245572558a3de531068391b2`
- **SHA256**: `1d4e7dcbc3120682f09878d58453aead17d1a07d9cce5013a5b3e5738a895134`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useState } from 'react';
import { Download, FileCode2, ShieldCheck, Upload, X } from 'lucide-react';
import { RestoreMode, RestoreReport } from '../../domain/types';
import { vaultServices } from '../../services/ServiceContainer';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  onRestore: (rawJson: string, mode: RestoreMode) => Promise<RestoreReport>;
  onNotify: (type: 'success' | 'error' | 'info', msg: string) => void;
}

export function BackupModal({ open, onClose, onRestore, onNotify }: BackupModalProps) {
  const [mode, setMode] = useState<RestoreMode>('merge');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    // Delay revocation so Safari has time to begin the download.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleExportJson = async () => {
    setBusy(true);
    try {
      const payload = await vaultServices.backupService.exportBackup();
      const dateStr = new Date().toISOString().slice(0, 10);
      triggerDownload(JSON.stringify(payload, null, 2), `vault-backup-${dateStr}.json`, 'application/json');
      onNotify('success', 'Đã xuất tệp sao lưu JSON kèm mã kiểm tra toàn vẹn.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Lỗi khi xuất sao lưu.');
    } finally {
      setBusy(false);
    }
  };

  const handleExportCss = async () => {
    setBusy(true);
    try {
      const css = await vaultServices.backupService.exportColorsAsCss();
      triggerDownload(css, 'vault-colors.css', 'text/css');
      onNotify('success', 'Đã xuất bảng màu sang CSS Variables.');
    } catch {
      onNotify('error', 'Không thể xuất CSS.');
    } finally {
      setBusy(false);
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      await onRestore(await file.text(), mode);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tệp sao lưu không hợp lệ.');
    } finally {
      setBusy(false);
    }
  };

  const buttonClass = 'paper-button inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-medium disabled:cursor-wait disabled:opacity-50';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#302b24]/35 p-0 backdrop-blur-[3px] md:items-center md:p-4">
      <section role="dialog" aria-modal="true" aria-labelledby="backup-modal-title"
        className="max-h-[94dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-[#e7e0d4] bg-[#fffdf8] p-5 shadow-2xl safe-pb md:rounded-[28px] md:p-7">
        <header className="flex items-center justify-between border-b border-[#eee8dd] pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a69a87]">Giữ an toàn những điều đã lưu</p>
            <h2 id="backup-modal-title" className="mt-1 flex items-center gap-2 font-serif text-xl font-semibold text-[#494235]">
              <ShieldCheck className="h-5 w-5 text-[#82977d]" /> Sao lưu & khôi phục
            </h2>
          </div>
          <button type="button" onClick={onClose} disabled={busy} aria-label="Đóng cửa sổ sao lưu"
            className="paper-button rounded-xl p-2 text-[#938a7d] hover:bg-[#f1ece3] disabled:opacity-40"><X className="h-5 w-5" /></button>
        </header>

        <div className="mt-5 space-y-4">
          <section className="rounded-2xl border border-[#e9e1d5] bg-[#faf7f0] p-4">
            <h3 className="font-serif text-base font-semibold text-[#514838]">Xuất dữ liệu</h3>
            <p className="mt-1.5 text-xs leading-5 text-[#8d8375]">
              Dữ liệu được lưu trên thiết bị (IndexedDB). Tạo bản sao lưu JSON định kỳ để chuyển dữ liệu giữa iPhone và máy tính.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button type="button" disabled={busy} onClick={handleExportJson}
                className={`${buttonClass} bg-[#76634b] text-white hover:bg-[#62513d]`}>
                <Download className="h-4 w-4" /> Tải bản sao lưu JSON
              </button>
              <button type="button" disabled={busy} onClick={handleExportCss}
                className={`${buttonClass} border border-[#e3dacb] bg-[#fffdf8] text-[#6c604f] hover:bg-white`}>
                <FileCode2 className="h-4 w-4" /> Xuất bảng màu CSS
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e9e1d5] bg-[#faf7f0] p-4">
            <h3 className="font-serif text-base font-semibold text-[#514838]">Khôi phục dữ liệu</h3>
            <p className="mt-1.5 text-xs leading-5 text-[#8d8375]">Chọn cách xử lý dữ liệu hiện có trước khi nhập bản sao lưu.</p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button type="button" disabled={busy} onClick={() => setMode('merge')} aria-pressed={mode === 'merge'}
                className={`paper-button rounded-xl border px-3 py-3 text-left transition ${mode === 'merge' ? 'border-[#9b8767] bg-[#eee7da] text-[#594a36] ring-2 ring-[#b8a486]/20' : 'border-[#e5ddcf] bg-[#fffdf8] text-[#847b6e] hover:bg-white'}`}>
                <span className="block text-xs font-semibold">Gộp dữ liệu</span>
                <span className="mt-1 block text-[11px] leading-4 opacity-75">Giữ ghi chú hiện tại, chỉ thêm mục mới.</span>
              </button>
              <button type="button" disabled={busy} onClick={() => setMode('replace')} aria-pressed={mode === 'replace'}
                className={`paper-button rounded-xl border px-3 py-3 text-left transition ${mode === 'replace' ? 'border-[#c58b82] bg-[#f8e9e5] text-[#8d514b] ring-2 ring-[#c58b82]/20' : 'border-[#e5ddcf] bg-[#fffdf8] text-[#847b6e] hover:bg-white'}`}>
                <span className="block text-xs font-semibold">Thay thế toàn bộ</span>
                <span className="mt-1 block text-[11px] leading-4 opacity-75">Thay dữ liệu hiện tại bằng bản sao lưu.</span>
              </button>
            </div>
            {mode === 'replace' && <p className="mt-3 rounded-xl bg-[#f8e9e5] px-3 py-2 text-[11px] leading-5 text-[#94564f]">Lưu ý: dữ liệu hiện tại sẽ bị thay thế. VAULT sẽ tạo snapshot an toàn trước khi khôi phục.</p>}
            <label className={`paper-button mt-4 flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#cfc3b1] bg-[#fffdf8] px-4 py-4 text-xs font-medium text-[#76664f] hover:border-[#a99472] hover:bg-white ${busy ? 'pointer-events-none opacity-50' : ''}`}>
              <Upload className="h-4 w-4" />
              <span>{busy ? 'Đang xử lý...' : 'Chọn tệp vault-backup-*.json'}</span>
              <input type="file" accept=".json,application/json" disabled={busy} className="sr-only"
                onChange={(event) => { void handleImportFile(event.target.files?.[0]); event.currentTarget.value = ''; }} />
            </label>
            {error && <p role="alert" className="mt-3 rounded-xl bg-[#f8e9e5] px-3 py-2 text-xs leading-5 text-[#a34e55]">{error}</p>}
          </section>
        </div>
      </section>
    </div>
  );
}

```

---

### <a id="📄-src-constants-papertones-ts"></a>📄 `src/constants/paperTones.ts`

**File Info:**
- **Size**: 950 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/constants/paperTones.ts`
- **Relative Path**: `src/constants`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `5a22bfb09971c30566681565335797e3`
- **SHA256**: `5a24a36ff1784d7e18c03f2dbb6a3573ab09b0b9aaa20cd6d40111358dbe1684`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { PaperTone } from '../domain/types';

export interface PaperToneOption {
  id: PaperTone;
  label: string;
  color: string;
  ink: string;
  border: string;
}

export const PAPER_TONES: PaperToneOption[] = [
  { id: 'paper', label: 'Giấy kem', color: '#F7F2E8', ink: '#39362F', border: '#E9E0D1' },
  { id: 'butter', label: 'Vàng nhạt', color: '#FFF1C9', ink: '#51432A', border: '#F1DFAE' },
  { id: 'blush', label: 'Hồng phấn', color: '#FBE4E4', ink: '#573B40', border: '#EFCFD1' },
  { id: 'mint', label: 'Xanh mint', color: '#E2F1E7', ink: '#344A3D', border: '#C9E1D1' },
  { id: 'lilac', label: 'Tím lavender', color: '#ECE7F8', ink: '#463E59', border: '#D9D0EC' },
  { id: 'sky', label: 'Xanh trời', color: '#E2EFF8', ink: '#354957', border: '#C9DFEC' }
];

export function getPaperTone(tone?: PaperTone): PaperToneOption {
  return PAPER_TONES.find((option) => option.id === tone) ?? PAPER_TONES[0];
}

```

---

### <a id="📄-src-domain-errors-ts"></a>📄 `src/domain/errors.ts`

**File Info:**
- **Size**: 1.49 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/domain/errors.ts`
- **Relative Path**: `src/domain`
- **Created**: 2026-12-13 13:09:54 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `6d7ee652bae7d844120228159272ec77`
- **SHA256**: `9ad4905bd1f68942a0fb859c4eac4573126e9faa939b50f3ebc3eae8d6b66089`
- **Encoding**: UTF-8

**File code content:**

```typescript
export class VaultError extends Error {
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, code = 'VAULT_ERROR', details?: unknown) {
    super(message);
    this.name = 'VaultError';
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends VaultError {
  public readonly fieldErrors: Record<string, string>;

  constructor(message: string, fieldErrors: Record<string, string> = {}) {
    super(message, 'VALIDATION_ERROR', fieldErrors);
    this.name = 'ValidationError';
    this.fieldErrors = fieldErrors;
  }
}

export class StorageError extends VaultError {
  constructor(message: string, details?: unknown) {
    super(message, 'STORAGE_ERROR', details);
    this.name = 'StorageError';
  }
}

export class QuotaExceededError extends StorageError {
  constructor(message = 'Dung lượng lưu trữ trình duyệt đã đầy. Hãy xóa bớt hình ảnh lớn hoặc xuất bản sao lưu.') {
    super(message);
    this.name = 'QuotaExceededError';
  }
}

export class NotFoundError extends VaultError {
  constructor(entity: string, id: string) {
    super(`${entity} (${id}) không tồn tại hoặc đã bị xóa.`, 'NOT_FOUND');
    this.name = 'NotFoundError';
  }
}

export class ImportExportError extends VaultError {
  constructor(message: string, details?: unknown) {
    super(message, 'IMPORT_EXPORT_ERROR', details);
    this.name = 'ImportExportError';
  }
}

```

---

### <a id="📄-src-domain-resourcefactory-ts"></a>📄 `src/domain/ResourceFactory.ts`

**File Info:**
- **Size**: 2.25 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/domain/ResourceFactory.ts`
- **Relative Path**: `src/domain`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `93d617abd86092d6dc579d7741fa7df8`
- **SHA256**: `6c3ff5593271fcd86bc9741bcb80ef80acd475c9c5f7c04ea24b28317e9a55a9`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { ValidationError } from '../domain/errors';
import { CreateResourceInput, VaultResource } from '../domain/types';
import { ColorUtils } from '../utils/ColorUtils';
import { ResourceValidator } from '../validators/ResourceValidator';

export class ResourceFactory {
  public static generateId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    return `vault_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  public static create(input: CreateResourceInput): VaultResource {
    const validation = ResourceValidator.validateCreate(input);
    if (!validation.valid) throw new ValidationError('Dữ liệu tài nguyên không hợp lệ.', validation.errors);

    const now = Date.now();
    const base = {
      id: this.generateId(),
      title: input.title.trim(),
      description: input.description?.trim() || undefined,
      collectionId: input.collectionId ?? null,
      tags: ResourceValidator.sanitizeTags(input.tags),
      isFavorite: Boolean(input.isFavorite),
      isPinned: Boolean(input.isPinned),
      paperTone: input.paperTone ?? 'paper',
      createdAt: now,
      updatedAt: now
    };

    switch (input.type) {
      case 'link': {
        const cleanUrl = (input.url ?? '').trim();
        const domain = new URL(cleanUrl).hostname.replace(/^www\./, '');
        return { ...base, type: 'link', url: cleanUrl, domain };
      }
      case 'image':
        return { ...base, type: 'image', dataUrl: input.dataUrl ?? '', mimeType: input.mimeType || 'image/png', width: input.width, height: input.height, sizeBytes: input.sizeBytes ?? 0 };
      case 'color': {
        const parsed = ColorUtils.parse(input.colorInput ?? '');
        if (!parsed) throw new ValidationError('Mã màu không hợp lệ.', { colorInput: 'Mã màu không hợp lệ.' });
        return { ...base, type: 'color', hex: parsed.hex, rgb: parsed.rgb, hsl: parsed.hsl };
      }
      case 'text':
        return { ...base, type: 'text', content: (input.content ?? '').trim() };
      case 'code':
        return { ...base, type: 'code', code: input.code ?? '', language: (input.language ?? 'typescript').trim().toLowerCase() };
    }
  }
}

```

---

### <a id="📄-src-domain-types-ts"></a>📄 `src/domain/types.ts`

**File Info:**
- **Size**: 3.33 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/domain/types.ts`
- **Relative Path**: `src/domain`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `6924fac44c31ebaca904944bb2b52ebd`
- **SHA256**: `f93e716699051ff972c184aeed1e988786b6c3a81212eb9e88ca4207faf96bd2`
- **Encoding**: ASCII

**File code content:**

```typescript
export type ResourceType = 'link' | 'image' | 'color' | 'text' | 'code';
export type PaperTone = 'paper' | 'butter' | 'blush' | 'mint' | 'lilac' | 'sky';
export type SortOption = 'pinned_newest' | 'newest' | 'oldest' | 'title_asc' | 'favorites_first';

export interface BaseResource {
  id: string;
  type: ResourceType;
  title: string;
  description?: string;
  collectionId: string | null;
  tags: string[];
  isFavorite: boolean;
  isPinned: boolean;
  paperTone?: PaperTone;
  createdAt: number;
  updatedAt: number;
}
export interface LinkResource extends BaseResource { type: 'link'; url: string; domain: string; }
export interface ImageResource extends BaseResource { type: 'image'; dataUrl: string; mimeType: string; width?: number; height?: number; sizeBytes: number; }
export interface ColorResource extends BaseResource { type: 'color'; hex: string; rgb: string; hsl: string; }
export interface TextResource extends BaseResource { type: 'text'; content: string; }
export interface CodeResource extends BaseResource { type: 'code'; code: string; language: string; }
export type VaultResource = LinkResource | ImageResource | ColorResource | TextResource | CodeResource;

export interface Collection {
  id: string; name: string; icon: string; color: string; description?: string; createdAt: number; updatedAt: number;
}
export interface Tag { name: string; color?: string; createdAt: number; }
export interface ResourceFilter {
  query?: string; type?: ResourceType | 'all'; collectionId?: string | 'all' | 'uncategorized';
  tag?: string | null; favoritesOnly?: boolean; pinnedOnly?: boolean; sortBy?: SortOption;
}
export interface CreateResourceInput {
  type: ResourceType; title: string; description?: string; collectionId?: string | null;
  tags?: string[]; isFavorite?: boolean; isPinned?: boolean; paperTone?: PaperTone;
  url?: string; dataUrl?: string; mimeType?: string; width?: number; height?: number;
  sizeBytes?: number; colorInput?: string; content?: string; code?: string; language?: string;
}
export interface UpdateResourceInput {
  title?: string; description?: string; collectionId?: string | null; tags?: string[];
  isFavorite?: boolean; isPinned?: boolean; paperTone?: PaperTone;
  url?: string; dataUrl?: string; mimeType?: string; width?: number; height?: number;
  sizeBytes?: number; colorInput?: string; content?: string; code?: string; language?: string;
}
export interface ValidationResult { valid: boolean; errors: Record<string, string>; }
export interface VaultBackupPayload {
  app: 'VAULT'; schemaVersion: number; exportedAt: number; checksum: string;
  data: { resources: VaultResource[]; collections: Collection[]; tags: Tag[]; };
}
export type RestoreMode = 'merge' | 'replace';
export interface RestoreReport {
  mode: RestoreMode; resourcesImported: number; collectionsImported: number;
  tagsImported: number; skippedDuplicates: number; snapshotCreatedAt: number;
}


export type WorkspaceDensity = 'comfortable' | 'compact';
export type ResourceViewMode = 'list' | 'compact-list' | 'grid' | 'cards' | 'masonry' | 'tiles' | 'table' | 'strip' | 'board';

export interface WorkspacePreferences {
  key: 'workspace';
  density: WorkspaceDensity;
  viewMode: ResourceViewMode;
  arrangeMode: boolean;
  resourceOrder: string[];
  canvasPositions: Record<string, { x: number; y: number }>;
}

```

---

### <a id="📄-src-hooks-usevault-ts"></a>📄 `src/hooks/useVault.ts`

**File Info:**
- **Size**: 4.74 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/hooks/useVault.ts`
- **Relative Path**: `src/hooks`
- **Created**: 2026-12-13 13:10:58 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `aaf49bf43c680486a85953b9155dd51c`
- **SHA256**: `74b156e65cc9010f61de49257fc9a4fb824dca5ff9f0e83fa7ef548b7157258b`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';
import {
  CreateResourceInput,
  ResourceFilter,
  RestoreMode,
  UpdateResourceInput
} from '../domain/types';
import { vaultServices } from '../services/ServiceContainer';
import { ToastMessage } from '../components/common/ToastContainer';

export function useVault() {
  const [filter, setFilter] = useState<ResourceFilter>({
    query: '',
    type: 'all',
    collectionId: 'all',
    tag: null,
    favoritesOnly: false,
    pinnedOnly: false,
    sortBy: 'pinned_newest'
  });

  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [ready, setReady] = useState(false);

  const pushToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    let active = true;
    vaultServices.seedService
      .seedIfEmpty()
      .catch((err) => {
        console.error('Seed error:', err);
      })
      .finally(() => {
        if (active) setReady(true);
      });

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      active = false;
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const allResources = useLiveQuery(() => defaultVaultDb.resources.toArray(), [], []);
  const collections = useLiveQuery(
    () => defaultVaultDb.collections.orderBy('createdAt').toArray(),
    [],
    []
  );
  const tags = useLiveQuery(() => defaultVaultDb.tags.orderBy('name').toArray(), [], []);

  const filteredResources = useMemo(
    () => vaultServices.resourceService.filterAndSort(allResources, filter),
    [allResources, filter]
  );

  const createResource = useCallback(
    async (input: CreateResourceInput) => {
      const created = await vaultServices.resourceService.create(input);
      pushToast('success', `Đã lưu "${created.title}" vào VAULT.`);
      return created;
    },
    [pushToast]
  );

  const updateResource = useCallback(
    async (id: string, patch: UpdateResourceInput) => {
      const updated = await vaultServices.resourceService.update(id, patch);
      pushToast('success', `Đã cập nhật "${updated.title}".`);
      return updated;
    },
    [pushToast]
  );

  const deleteResource = useCallback(
    async (id: string) => {
      await vaultServices.resourceService.remove(id);
      pushToast('info', 'Đã xóa tài nguyên.');
    },
    [pushToast]
  );

  const toggleFavorite = useCallback(async (id: string) => {
    await vaultServices.resourceService.toggleFavorite(id);
  }, []);

  const togglePin = useCallback(async (id: string) => {
    await vaultServices.resourceService.togglePin(id);
  }, []);

  const createCollection = useCallback(
    async (name: string, icon: string, color: string, description?: string) => {
      const col = await vaultServices.collectionService.create(name, icon, color, description);
      pushToast('success', `Đã tạo collection "${col.name}".`);
      return col;
    },
    [pushToast]
  );

  const deleteCollection = useCallback(
    async (id: string) => {
      await vaultServices.collectionService.remove(id);
      setFilter((prev) => (prev.collectionId === id ? { ...prev, collectionId: 'all' } : prev));
      pushToast('info', 'Đã xóa collection (tài nguyên bên trong vẫn được giữ lại).');
    },
    [pushToast]
  );

  const restoreBackup = useCallback(
    async (rawJson: string, mode: RestoreMode) => {
      const report = await vaultServices.backupService.restoreBackup(rawJson, mode);
      pushToast(
        'success',
        `Khôi phục thành công ${report.resourcesImported} tài nguyên và ${report.collectionsImported} collections.`
      );
      return report;
    },
    [pushToast]
  );

  return {
    ready,
    isOnline,
    allResources,
    filteredResources,
    collections,
    tags,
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
  };
}

```

---

### <a id="📄-src-hooks-useworkspacepreferences-ts"></a>📄 `src/hooks/useWorkspacePreferences.ts`

**File Info:**
- **Size**: 2.24 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/hooks/useWorkspacePreferences.ts`
- **Relative Path**: `src/hooks`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `cc4832b4cd27d45662e2a9e9bf8d3002`
- **SHA256**: `3313274e9142f47a5bc78195274dbbfdcc0fad64ffeac5414d4e58508701c6d1`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { WorkspaceDensity, WorkspacePreferences, ResourceViewMode } from '../domain/types';
import { defaultVaultDb } from '../infrastructure/db/VaultDatabase';

const DEFAULT_PREFERENCES: WorkspacePreferences = {
  key: 'workspace',
  density: 'comfortable',
  viewMode: 'cards',
  arrangeMode: false,
  resourceOrder: [],
  canvasPositions: {}
};

export function useWorkspacePreferences() {
  const stored = useLiveQuery(
    () => defaultVaultDb.preferences.get('workspace'),
    [],
    undefined
  );

  const preferences: WorkspacePreferences = stored
    ? { ...DEFAULT_PREFERENCES, ...stored }
    : DEFAULT_PREFERENCES;

  const updatePreferences = useCallback(
    async (patch: Partial<Omit<WorkspacePreferences, 'key'>>) => {
      const current = await defaultVaultDb.preferences.get('workspace');
      await defaultVaultDb.preferences.put({
        ...DEFAULT_PREFERENCES,
        ...current,
        ...patch
      });
    },
    []
  );

  const setDensity = useCallback(
    (density: WorkspaceDensity) => updatePreferences({ density }),
    [updatePreferences]
  );

  const setViewMode = useCallback(
    (viewMode: ResourceViewMode) => updatePreferences({ viewMode }),
    [updatePreferences]
  );

  const setResourceOrder = useCallback(
    (resourceOrder: string[]) => updatePreferences({ resourceOrder }),
    [updatePreferences]
  );
  const setCanvasPosition = useCallback(
    async (resourceId: string, position: { x: number; y: number }) => {
      const current = await defaultVaultDb.preferences.get('workspace');
      await updatePreferences({ canvasPositions: { ...(current?.canvasPositions ?? {}), [resourceId]: position } });
    },
    [updatePreferences]
  );
  const setCanvasPositions = useCallback(
    (canvasPositions: WorkspacePreferences['canvasPositions']) => updatePreferences({ canvasPositions }),
    [updatePreferences]
  );
  const setArrangeMode = useCallback(
    (arrangeMode: boolean) => updatePreferences({ arrangeMode }),
    [updatePreferences]
  );
  return { preferences, setDensity, setViewMode, setResourceOrder, setCanvasPosition, setCanvasPositions, setArrangeMode };
}

```

---

### <a id="📄-src-infrastructure-db-dexierepositories-ts"></a>📄 `src/infrastructure/db/DexieRepositories.ts`

**File Info:**
- **Size**: 2.93 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/infrastructure/db/DexieRepositories.ts`
- **Relative Path**: `src/infrastructure/db`
- **Created**: 2026-12-13 13:10:18 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `08e88830b17a7c1142dc0997291dfab1`
- **SHA256**: `c0d7b9e2ab7ed5840779968e52078508a2e29dbf0f1b29fb76ff751cc5fd7eba`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { Table } from 'dexie';
import { QuotaExceededError, StorageError } from '../../domain/errors';
import { Collection, Tag, VaultResource } from '../../domain/types';
import { IRepository } from './IRepository';
import { VaultDatabase } from './VaultDatabase';

abstract class BaseDexieRepository<T, TKey = string> implements IRepository<T, TKey> {
  protected abstract get table(): Table<T, TKey>;

  protected wrapError(err: unknown, action: string): never {
    if (err instanceof Error && err.name === 'QuotaExceededError') {
      throw new QuotaExceededError();
    }
    throw new StorageError(`Lỗi lưu trữ khi ${action}.`, err);
  }

  public async findById(id: TKey): Promise<T | undefined> {
    try {
      return await this.table.get(id);
    } catch (err) {
      this.wrapError(err, 'tìm kiếm bản ghi');
    }
  }

  public async findAll(): Promise<T[]> {
    try {
      return await this.table.toArray();
    } catch (err) {
      this.wrapError(err, 'tải danh sách bản ghi');
    }
  }

  public async save(entity: T): Promise<T> {
    try {
      await this.table.put(entity);
      return entity;
    } catch (err) {
      this.wrapError(err, 'lưu bản ghi');
    }
  }

  public async saveMany(entities: T[]): Promise<void> {
    try {
      if (entities.length === 0) return;
      await this.table.bulkPut(entities);
    } catch (err) {
      this.wrapError(err, 'lưu hàng loạt');
    }
  }

  public async delete(id: TKey): Promise<void> {
    try {
      await this.table.delete(id);
    } catch (err) {
      this.wrapError(err, 'xóa bản ghi');
    }
  }

  public async clear(): Promise<void> {
    try {
      await this.table.clear();
    } catch (err) {
      this.wrapError(err, 'xóa toàn bộ bảng');
    }
  }

  public async count(): Promise<number> {
    try {
      return await this.table.count();
    } catch (err) {
      this.wrapError(err, 'đếm bản ghi');
    }
  }
}

export class DexieResourceRepository extends BaseDexieRepository<VaultResource, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<VaultResource, string> {
    return this.db.resources;
  }

  public async unassignCollection(collectionId: string): Promise<void> {
    try {
      await this.db.resources
        .where('collectionId')
        .equals(collectionId)
        .modify({ collectionId: null, updatedAt: Date.now() });
    } catch (err) {
      this.wrapError(err, 'gỡ liên kết collection');
    }
  }
}

export class DexieCollectionRepository extends BaseDexieRepository<Collection, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<Collection, string> {
    return this.db.collections;
  }
}

export class DexieTagRepository extends BaseDexieRepository<Tag, string> {
  constructor(private readonly db: VaultDatabase) {
    super();
  }

  protected get table(): Table<Tag, string> {
    return this.db.tags;
  }
}

```

---

### <a id="📄-src-infrastructure-db-irepository-ts"></a>📄 `src/infrastructure/db/IRepository.ts`

**File Info:**
- **Size**: 286 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/infrastructure/db/IRepository.ts`
- **Relative Path**: `src/infrastructure/db`
- **Created**: 2026-12-13 13:10:12 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `dbbd4b060502c78f75100a794998612b`
- **SHA256**: `5c9bf1d6baa29421b6522fd07105af98c2c72849656629ebcd943a5973243d91`
- **Encoding**: ASCII

**File code content:**

```typescript
export interface IRepository<T, TKey = string> {
  findById(id: TKey): Promise<T | undefined>;
  findAll(): Promise<T[]>;
  save(entity: T): Promise<T>;
  saveMany(entities: T[]): Promise<void>;
  delete(id: TKey): Promise<void>;
  clear(): Promise<void>;
  count(): Promise<number>;
}

```

---

### <a id="📄-src-infrastructure-db-vaultdatabase-ts"></a>📄 `src/infrastructure/db/VaultDatabase.ts`

**File Info:**
- **Size**: 958 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/infrastructure/db/VaultDatabase.ts`
- **Relative Path**: `src/infrastructure/db`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `d37428f72d21aec24086f999954542d2`
- **SHA256**: `68b24715a23a0fd73a251562719df62e560c8f631fe8012331ee34274d2d1619`
- **Encoding**: ASCII

**File code content:**

```typescript
import Dexie, { Table } from 'dexie';
import { Collection, Tag, VaultResource, WorkspacePreferences } from '../../domain/types';

export class VaultDatabase extends Dexie {
  public resources!: Table<VaultResource, string>;
  public collections!: Table<Collection, string>;
  public tags!: Table<Tag, string>;
  public preferences!: Table<WorkspacePreferences, string>;

  constructor(dbName = 'VaultResourceManagerDB') {
    super(dbName);
    this.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
    this.version(2).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt',
      preferences: '&key'
    });
  }
}

export const defaultVaultDb = new VaultDatabase();

```

---

### <a id="📄-src-services-backupservice-ts"></a>📄 `src/services/BackupService.ts`

**File Info:**
- **Size**: 5.48 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/BackupService.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-13 20:37:41 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:37:41 (Asia/Saigon / GMT+07:00)
- **MD5**: `75db91ad5acfd1084cdf787d2d084962`
- **SHA256**: `ab5071cd32c4f47de1b2db9a18d9e6ef00aa0597608a63dcb5d652bc3785550a`
- **Encoding**: ASCII

**File code content:**

```typescript
import {
  Collection,
  RestoreMode,
  RestoreReport,
  Tag,
  VaultBackupPayload,
  VaultResource
} from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ChecksumUtils } from '../utils/ChecksumUtils';
import { BackupValidator } from '../validators/BackupValidator';

export class BackupService {
  private static readonly SNAPSHOT_KEY = 'vault_pre_restore_snapshot';

  constructor(
    private readonly resourceRepo: IRepository<VaultResource>,
    private readonly collectionRepo: IRepository<Collection>,
    private readonly tagRepo: IRepository<Tag>,
    private readonly db: VaultDatabase
  ) {}

  public async exportBackup(): Promise<VaultBackupPayload> {
    const [resources, collections, tags] = await Promise.all([
      this.resourceRepo.findAll(),
      this.collectionRepo.findAll(),
      this.tagRepo.findAll()
    ]);
    const data = { resources, collections, tags };
    return {
      app: 'VAULT',
      schemaVersion: BackupValidator.CURRENT_SCHEMA_VERSION,
      exportedAt: Date.now(),
      checksum: ChecksumUtils.compute(data),
      data
    };
  }

  public async exportColorsAsCss(): Promise<string> {
    const resources = await this.resourceRepo.findAll();
    const colors = resources.filter((resource) => resource.type === 'color');
    const lines = colors.map((color) => {
      const slug = color.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'color';
      return `  --vault-${slug}: ${color.hex}; /* ${color.rgb} */`;
    });
    return `:root {\n${lines.join('\n')}\n}\n`;
  }

  public async restoreBackup(rawJson: string, mode: RestoreMode = 'merge'): Promise<RestoreReport> {
    if (mode !== 'merge' && mode !== 'replace') {
      throw new Error('Chế độ khôi phục không được hỗ trợ.');
    }
    const payload = BackupValidator.validateAndParse(rawJson);

    // Prepare the optional safety snapshot before any destructive operation.
    const snapshot = await this.exportBackup();
    const snapshotCreatedAt = Date.now();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(BackupService.SNAPSHOT_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // A browser quota failure must not break the atomic database transaction.
    }

    return this.db.transaction(
      'rw',
      this.db.resources,
      this.db.collections,
      this.db.tags,
      async () => {
        const validCollectionIds = new Set(payload.data.collections.map((collection) => collection.id));

        if (mode === 'replace') {
          const cleanedResources = payload.data.resources.map((resource) => ({
            ...resource,
            collectionId: resource.collectionId && validCollectionIds.has(resource.collectionId)
              ? resource.collectionId
              : null
          }));
          await Promise.all([
            this.resourceRepo.clear(),
            this.collectionRepo.clear(),
            this.tagRepo.clear()
          ]);
          await Promise.all([
            this.collectionRepo.saveMany(payload.data.collections),
            this.resourceRepo.saveMany(cleanedResources),
            this.tagRepo.saveMany(payload.data.tags)
          ]);
          return {
            mode,
            resourcesImported: cleanedResources.length,
            collectionsImported: payload.data.collections.length,
            tagsImported: payload.data.tags.length,
            skippedDuplicates: 0,
            snapshotCreatedAt
          };
        }

        const [existingResources, existingCollections, existingTags] = await Promise.all([
          this.resourceRepo.findAll(),
          this.collectionRepo.findAll(),
          this.tagRepo.findAll()
        ]);
        const existingResourceIds = new Set(existingResources.map((resource) => resource.id));
        const existingCollectionIds = new Set(existingCollections.map((collection) => collection.id));
        const existingTagNames = new Set(existingTags.map((tag) => tag.name));
        const newCollections = payload.data.collections.filter((collection) => !existingCollectionIds.has(collection.id));
        const allCollectionIds = new Set([...existingCollectionIds, ...newCollections.map((collection) => collection.id)]);
        const newResources = payload.data.resources
          .filter((resource) => !existingResourceIds.has(resource.id))
          .map((resource) => ({
            ...resource,
            collectionId: resource.collectionId && allCollectionIds.has(resource.collectionId)
              ? resource.collectionId
              : null
          }));
        const newTags = payload.data.tags.filter((tag) => !existingTagNames.has(tag.name));
        const skippedDuplicates =
          payload.data.resources.length - newResources.length +
          payload.data.collections.length - newCollections.length +
          payload.data.tags.length - newTags.length;

        await Promise.all([
          this.collectionRepo.saveMany(newCollections),
          this.resourceRepo.saveMany(newResources),
          this.tagRepo.saveMany(newTags)
        ]);
        return {
          mode,
          resourcesImported: newResources.length,
          collectionsImported: newCollections.length,
          tagsImported: newTags.length,
          skippedDuplicates,
          snapshotCreatedAt
        };
      }
    );
  }
}

```

---

### <a id="📄-src-services-clipboardservice-ts"></a>📄 `src/services/ClipboardService.ts`

**File Info:**
- **Size**: 708 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/ClipboardService.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-13 13:10:24 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `ac7040f504f6134068a6c0a88f9f1c26`
- **SHA256**: `2d779cec008b8f2599c0a5033808d0587ad4b410ed3ea20b948afab34f5493f5`
- **Encoding**: ASCII

**File code content:**

```typescript
export class ClipboardService {
  public static async copyText(text: string): Promise<boolean> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

```

---

### <a id="📄-src-services-collectionservice-ts"></a>📄 `src/services/CollectionService.ts`

**File Info:**
- **Size**: 2.33 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/CollectionService.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-13 13:10:24 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `87887d023535d74d013f57141d4fc3c1`
- **SHA256**: `f68d82ffde89ad0d7d74d89fadd3f059492f55e9f02b870801caf157ec34309d`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { NotFoundError, ValidationError } from '../domain/errors';
import { ResourceFactory } from '../domain/ResourceFactory';
import { Collection } from '../domain/types';
import { DexieResourceRepository } from '../infrastructure/db/DexieRepositories';
import { IRepository } from '../infrastructure/db/IRepository';

export class CollectionService {
  constructor(
    private readonly collectionRepo: IRepository<Collection>,
    private readonly resourceRepo: DexieResourceRepository
  ) {}

  public async create(name: string, icon = 'folder', color = '#6366F1', description?: string): Promise<Collection> {
    const cleanName = name.trim();
    if (!cleanName) {
      throw new ValidationError('Tên collection không được để trống.', { name: 'Vui lòng nhập tên.' });
    }
    if (cleanName.length > 60) {
      throw new ValidationError('Tên collection tối đa 60 ký tự.', { name: 'Tối đa 60 ký tự.' });
    }

    const now = Date.now();
    const collection: Collection = {
      id: ResourceFactory.generateId(),
      name: cleanName,
      icon,
      color,
      description: description?.trim() || undefined,
      createdAt: now,
      updatedAt: now
    };
    return this.collectionRepo.save(collection);
  }

  public async update(id: string, patch: Partial<Pick<Collection, 'name' | 'icon' | 'color' | 'description'>>): Promise<Collection> {
    const existing = await this.collectionRepo.findById(id);
    if (!existing) throw new NotFoundError('Collection', id);

    const nextName = patch.name !== undefined ? patch.name.trim() : existing.name;
    if (!nextName) {
      throw new ValidationError('Tên collection không được để trống.', { name: 'Vui lòng nhập tên.' });
    }

    const updated: Collection = {
      ...existing,
      name: nextName,
      icon: patch.icon ?? existing.icon,
      color: patch.color ?? existing.color,
      description: patch.description !== undefined ? patch.description.trim() || undefined : existing.description,
      updatedAt: Date.now()
    };
    return this.collectionRepo.save(updated);
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.collectionRepo.findById(id);
    if (!existing) throw new NotFoundError('Collection', id);
    await this.resourceRepo.unassignCollection(id);
    await this.collectionRepo.delete(id);
  }
}

```

---

### <a id="📄-src-services-resourceservice-ts"></a>📄 `src/services/ResourceService.ts`

**File Info:**
- **Size**: 7.07 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/ResourceService.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `d5d339595b864bc8f95a50bda02d7b07`
- **SHA256**: `77bf9f6cd0b79384ead344a90fe0fd7013139ec5d3ef9741da25b416c1d1230c`
- **Encoding**: ASCII

**File code content:**

```typescript
import { NotFoundError, ValidationError } from '../domain/errors';
import { ResourceFactory } from '../domain/ResourceFactory';
import { CreateResourceInput, ResourceFilter, SortOption, Tag, UpdateResourceInput, VaultResource } from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { ColorUtils } from '../utils/ColorUtils';
import { ResourceValidator } from '../validators/ResourceValidator';

export class ResourceService {
  constructor(private readonly resourceRepo: IRepository<VaultResource>, private readonly tagRepo: IRepository<Tag>) {}

  public async create(input: CreateResourceInput): Promise<VaultResource> {
    const resource = ResourceFactory.create(input);
    await this.resourceRepo.save(resource);
    await this.syncTags(resource.tags);
    return resource;
  }

  public async update(id: string, patch: UpdateResourceInput): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);

    const existingImage = existing.type === 'image'
      ? { dataUrl: existing.dataUrl, mimeType: existing.mimeType, sizeBytes: existing.sizeBytes }
      : undefined;
    const validation = ResourceValidator.validateUpdate(existing.type, patch, existingImage);
    if (!validation.valid) throw new ValidationError('Cập nhật tài nguyên không hợp lệ.', validation.errors);

    const now = Date.now();
    const cleanTags = patch.tags !== undefined ? ResourceValidator.sanitizeTags(patch.tags) : existing.tags;
    const baseUpdated = {
      ...existing,
      title: patch.title !== undefined ? patch.title.trim() : existing.title,
      description: patch.description !== undefined ? patch.description.trim() || undefined : existing.description,
      collectionId: patch.collectionId !== undefined ? patch.collectionId : existing.collectionId,
      tags: cleanTags,
      isFavorite: patch.isFavorite !== undefined ? patch.isFavorite : existing.isFavorite,
      isPinned: patch.isPinned !== undefined ? patch.isPinned : existing.isPinned,
      paperTone: patch.paperTone ?? existing.paperTone ?? 'paper',
      updatedAt: now
    };

    let updated: VaultResource;
    switch (existing.type) {
      case 'link': {
        const nextUrl = patch.url !== undefined ? patch.url.trim() : existing.url;
        const domain = new URL(nextUrl).hostname.replace(/^www\./, '');
        updated = { ...baseUpdated, type: 'link', url: nextUrl, domain };
        break;
      }
      case 'image':
        updated = { ...baseUpdated, type: 'image', dataUrl: patch.dataUrl ?? existing.dataUrl, mimeType: patch.mimeType ?? existing.mimeType, width: patch.width ?? existing.width, height: patch.height ?? existing.height, sizeBytes: patch.sizeBytes ?? existing.sizeBytes };
        break;
      case 'color': {
        if (patch.colorInput !== undefined) {
          const parsed = ColorUtils.parse(patch.colorInput);
          if (!parsed) throw new ValidationError('Mã màu không hợp lệ.', { colorInput: 'Mã màu không hợp lệ.' });
          updated = { ...baseUpdated, type: 'color', hex: parsed.hex, rgb: parsed.rgb, hsl: parsed.hsl };
        } else {
          updated = { ...baseUpdated, type: 'color', hex: existing.hex, rgb: existing.rgb, hsl: existing.hsl };
        }
        break;
      }
      case 'text':
        updated = { ...baseUpdated, type: 'text', content: patch.content !== undefined ? patch.content.trim() : existing.content };
        break;
      case 'code':
        updated = { ...baseUpdated, type: 'code', code: patch.code !== undefined ? patch.code : existing.code, language: patch.language !== undefined ? patch.language.trim().toLowerCase() : existing.language };
        break;
    }

    await this.resourceRepo.save(updated);
    if (patch.tags !== undefined) await this.syncTags(cleanTags);
    return updated;
  }

  public async toggleFavorite(id: string): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    return this.resourceRepo.save({ ...existing, isFavorite: !existing.isFavorite, updatedAt: Date.now() });
  }

  public async togglePin(id: string): Promise<VaultResource> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    return this.resourceRepo.save({ ...existing, isPinned: !existing.isPinned, updatedAt: Date.now() });
  }

  public async remove(id: string): Promise<void> {
    const existing = await this.resourceRepo.findById(id);
    if (!existing) throw new NotFoundError('Tài nguyên', id);
    await this.resourceRepo.delete(id);
  }

  public filterAndSort(items: VaultResource[], filter: ResourceFilter): VaultResource[] {
    const q = (filter.query ?? '').trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (filter.type && filter.type !== 'all' && item.type !== filter.type) return false;
      if (filter.favoritesOnly && !item.isFavorite) return false;
      if (filter.pinnedOnly && !item.isPinned) return false;
      if (filter.collectionId && filter.collectionId !== 'all') {
        if (filter.collectionId === 'uncategorized') {
          if (item.collectionId !== null) return false;
        } else if (item.collectionId !== filter.collectionId) return false;
      }
      if (filter.tag && !item.tags.includes(filter.tag)) return false;
      if (q) {
        const haystack = [item.title, item.description ?? '', ...item.tags,
          item.type === 'link' ? `${item.url} ${item.domain}` : '',
          item.type === 'color' ? `${item.hex} ${item.rgb} ${item.hsl}` : '',
          item.type === 'text' ? item.content : '',
          item.type === 'code' ? `${item.language} ${item.code}` : ''
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    return this.sortResources(filtered, filter.sortBy ?? 'pinned_newest');
  }

  private sortResources(items: VaultResource[], sortBy: SortOption): VaultResource[] {
    return [...items].sort((a, b) => {
      if (sortBy === 'pinned_newest') {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      }
      if (sortBy === 'favorites_first') {
        if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      }
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'title_asc') return a.title.localeCompare(b.title, 'vi');
      return b.updatedAt - a.updatedAt;
    });
  }

  private async syncTags(tags: string[]): Promise<void> {
    if (tags.length === 0) return;
    const now = Date.now();
    const existing = await this.tagRepo.findAll();
    const existingSet = new Set(existing.map((tag) => tag.name));
    const missing = tags.filter((name) => !existingSet.has(name)).map((name) => ({ name, createdAt: now }));
    if (missing.length > 0) await this.tagRepo.saveMany(missing);
  }
}

```

---

### <a id="📄-src-services-seedservice-ts"></a>📄 `src/services/SeedService.ts`

**File Info:**
- **Size**: 3.64 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/SeedService.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-13 13:10:36 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `4101c58f6c3f167392cd784e1c3c9701`
- **SHA256**: `9e7d214c096e7bf0c47d528f070cb7f3398cf6a641ef73517c806bee88996f51`
- **Encoding**: ASCII

**File code content:**

```typescript
import { Collection, VaultResource } from '../domain/types';
import { IRepository } from '../infrastructure/db/IRepository';
import { CollectionService } from './CollectionService';
import { ResourceService } from './ResourceService';

export class SeedService {
  private static readonly SEEDED_KEY = 'vault_initial_seeded_v1';

  constructor(
    private readonly resourceRepo: IRepository<VaultResource>,
    private readonly collectionRepo: IRepository<Collection>,
    private readonly resourceService: ResourceService,
    private readonly collectionService: CollectionService
  ) {}

  public async seedIfEmpty(): Promise<void> {
    const [resCount, colCount] = await Promise.all([
      this.resourceRepo.count(),
      this.collectionRepo.count()
    ]);

    if (resCount > 0 || colCount > 0) return;

    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem(SeedService.SEEDED_KEY)) {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    const designCol = await this.collectionService.create('Design System', 'palette', '#6366F1', 'Màu sắc, UI/UX và tài liệu thiết kế');
    const devCol = await this.collectionService.create('Engineering & Snippets', 'code', '#06B6D4', 'Code snippets, cấu hình và tài liệu kỹ thuật');
    const readingCol = await this.collectionService.create('Đọc & Tham khảo', 'bookmark', '#F59E0B', 'Bài viết, công cụ và ghi chú nhanh');

    await this.resourceService.create({
      type: 'color',
      title: 'Indigo Primary',
      description: 'Màu nhấn chính cho nút bấm và trạng thái active trong VAULT.',
      collectionId: designCol.id,
      tags: ['brand', 'ui', 'primary'],
      isFavorite: true,
      isPinned: true,
      colorInput: '#6366F1'
    });

    await this.resourceService.create({
      type: 'color',
      title: 'Cyber Cyan Accent',
      description: 'Màu phụ cho badge trạng thái offline & PWA sync.',
      collectionId: designCol.id,
      tags: ['accent', 'dark-mode'],
      isFavorite: false,
      colorInput: 'rgb(6, 182, 212)'
    });

    await this.resourceService.create({
      type: 'code',
      title: 'Dexie.js Transaction Pattern',
      description: 'Đảm bảo toàn vẹn dữ liệu khi ghi nhiều bảng cùng lúc trong IndexedDB.',
      collectionId: devCol.id,
      tags: ['typescript', 'dexie', 'indexeddb'],
      isFavorite: true,
      isPinned: true,
      language: 'typescript',
      code: `await db.transaction('rw', db.resources, db.tags, async () => {\n  await db.resources.put(resource);\n  await db.tags.bulkPut(tags);\n});`
    });

    await this.resourceService.create({
      type: 'link',
      title: 'Tailwind CSS Documentation',
      description: 'Tài liệu tra cứu utility classes và responsive breakpoints.',
      collectionId: devCol.id,
      tags: ['css', 'docs', 'frontend'],
      isFavorite: true,
      url: 'https://tailwindcss.com/docs'
    });

    await this.resourceService.create({
      type: 'text',
      title: 'Checklist cài đặt PWA trên iPhone',
      description: 'Hướng dẫn thêm VAULT vào màn hình chính iOS để dùng như app native.',
      collectionId: readingCol.id,
      tags: ['ios', 'pwa', 'checklist'],
      content: '1. Mở VAULT bằng Safari trên iPhone.\n2. Nhấn nút Chia sẻ (Share) ở thanh dưới.\n3. Chọn "Thêm vào MH chính" (Add to Home Screen).\n4. Mở từ biểu tượng ngoài màn hình chính để dùng toàn màn hình và offline.'
    });

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SeedService.SEEDED_KEY, '1');
      }
    } catch {
      // Ignore
    }
  }
}

```

---

### <a id="📄-src-services-servicecontainer-ts"></a>📄 `src/services/ServiceContainer.ts`

**File Info:**
- **Size**: 1.53 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/services/ServiceContainer.ts`
- **Relative Path**: `src/services`
- **Created**: 2026-12-13 20:37:41 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:37:41 (Asia/Saigon / GMT+07:00)
- **MD5**: `12a071837a72f76bf4a052e42b927f3f`
- **SHA256**: `98d25247d2cfc6b71ad4613de9dede3c4a8b9a9cd55caba87e332ee9d211dc1d`
- **Encoding**: ASCII

**File code content:**

```typescript
import {
  DexieCollectionRepository,
  DexieResourceRepository,
  DexieTagRepository
} from '../infrastructure/db/DexieRepositories';
import { defaultVaultDb, VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { BackupService } from './BackupService';
import { CollectionService } from './CollectionService';
import { ResourceService } from './ResourceService';
import { SeedService } from './SeedService';

export class ServiceContainer {
  public readonly resourceRepo: DexieResourceRepository;
  public readonly collectionRepo: DexieCollectionRepository;
  public readonly tagRepo: DexieTagRepository;
  public readonly resourceService: ResourceService;
  public readonly collectionService: CollectionService;
  public readonly backupService: BackupService;
  public readonly seedService: SeedService;

  constructor(db: VaultDatabase = defaultVaultDb) {
    this.resourceRepo = new DexieResourceRepository(db);
    this.collectionRepo = new DexieCollectionRepository(db);
    this.tagRepo = new DexieTagRepository(db);

    this.resourceService = new ResourceService(this.resourceRepo, this.tagRepo);
    this.collectionService = new CollectionService(this.collectionRepo, this.resourceRepo);
    this.backupService = new BackupService(this.resourceRepo, this.collectionRepo, this.tagRepo, db);
    this.seedService = new SeedService(
      this.resourceRepo,
      this.collectionRepo,
      this.resourceService,
      this.collectionService
    );
  }
}

export const vaultServices = new ServiceContainer();

```

---

### <a id="📄-src-tests-backupservice-test-ts"></a>📄 `src/tests/BackupService.test.ts`

**File Info:**
- **Size**: 4.35 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/BackupService.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `adc67e02adfe0f1553b75aa0a96ccc82`
- **SHA256**: `49bfb4c39eedbf4347d318e6a0bd3626741684c907a3bbaf07ca19b5cf1f5eff`
- **Encoding**: ASCII

**File code content:**

```typescript
import { beforeEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ServiceContainer } from '../services/ServiceContainer';
import { ImportExportError } from '../domain/errors';
import { ChecksumUtils } from '../utils/ChecksumUtils';

describe('BackupService', () => {
  let services: ServiceContainer;

  beforeEach(async () => {
    const db = new VaultDatabase(`VaultTestBackup_${Math.random().toString(36).slice(2)}`);
    services = new ServiceContainer(db);
  });

  it('exports with checksum and restores in merge and replace modes', async () => {
    const col = await services.collectionService.create('Design', 'palette', '#6366F1');
    await services.resourceService.create({
      type: 'color',
      title: 'Brand Blue',
      colorInput: '#3B82F6',
      collectionId: col.id,
      tags: ['brand']
    });
    const exported = await services.backupService.exportBackup();
    const json = JSON.stringify(exported);
    await services.resourceService.create({ type: 'text', title: 'Local Note', content: 'Keep me on merge' });

    const mergeReport = await services.backupService.restoreBackup(json, 'merge');
    expect(mergeReport.skippedDuplicates).toBeGreaterThanOrEqual(1);
    expect(await services.resourceRepo.count()).toBe(2);

    const replaceReport = await services.backupService.restoreBackup(json, 'replace');
    expect(replaceReport.resourcesImported).toBe(1);
    expect(await services.resourceRepo.count()).toBe(1);
  });

  it('rejects tampered backup payloads via checksum verification', async () => {
    const exported = await services.backupService.exportBackup();
    exported.data.collections.push({
      id: 'tampered', name: 'Tampered', icon: 'folder', color: '#000000',
      createdAt: 1, updatedAt: 1
    });
    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'merge')
    ).rejects.toThrow(ImportExportError);
  });

  it('rejects image backups whose declared byte size does not match decoded data', async () => {
    await services.resourceService.create({
      type: 'image',
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    });
    const exported = await services.backupService.exportBackup();
    const imageResource = exported.data.resources[0];
    if (imageResource.type !== 'image') {
      throw new Error('Expected exported image resource.');
    }
    imageResource.sizeBytes = 4;
    exported.checksum = ChecksumUtils.compute(exported.data);

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'replace')
    ).rejects.toThrow(ImportExportError);
    expect(await services.resourceRepo.count()).toBe(1);
  });

  it('rejects missing checksums and malformed records before writing', async () => {
    const exported = await services.backupService.exportBackup();
    await expect(
      services.backupService.restoreBackup(JSON.stringify({ ...exported, checksum: '' }), 'replace')
    ).rejects.toThrow(ImportExportError);

    const malformedData = {
      ...exported.data,
      resources: [{ id: 'bad', type: 'link', title: '', tags: [] }]
    };
    const malformed = {
      ...exported,
      data: malformedData,
      checksum: ChecksumUtils.compute(malformedData)
    };
    await expect(
      services.backupService.restoreBackup(JSON.stringify(malformed), 'replace')
    ).rejects.toThrow(ImportExportError);
    expect(await services.resourceRepo.count()).toBe(0);
  });

  it('rolls back a replace restore when any table write fails', async () => {
    await services.resourceService.create({
      type: 'text', title: 'Existing local data', content: 'Must survive failed restore'
    });
    const before = await services.resourceRepo.findAll();
    const exported = await services.backupService.exportBackup();
    const originalSaveMany = services.tagRepo.saveMany.bind(services.tagRepo);
    services.tagRepo.saveMany = async () => {
      throw new Error('simulated tag write failure');
    };

    await expect(
      services.backupService.restoreBackup(JSON.stringify(exported), 'replace')
    ).rejects.toThrow();

    services.tagRepo.saveMany = originalSaveMany;
    expect(await services.resourceRepo.findAll()).toEqual(before);
  });
});

```

---

### <a id="📄-src-tests-canvaslayoututils-test-ts"></a>📄 `src/tests/CanvasLayoutUtils.test.ts`

**File Info:**
- **Size**: 928 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/CanvasLayoutUtils.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `95022e2a835f522a46cd8c7dd13870c3`
- **SHA256**: `bd31a0f0dfec7ddf432cd216d391585bdd6b9e796a817331accf344d73bd930e`
- **Encoding**: ASCII

**File code content:**

```typescript
import { describe, expect, it } from 'vitest';
import { CanvasLayoutUtils } from '../utils/CanvasLayoutUtils';

describe('CanvasLayoutUtils', () => {
  it('snaps positions to the layout grid and clamps horizontal bounds', () => {
    expect(CanvasLayoutUtils.findAvailablePosition({ x: 987, y: 31 }, [], 680)).toEqual({ x: 680, y: 32 });
  });

  it('moves overlapping notes to the next available canvas row', () => {
    const occupied = [{ x: 16, y: 16 }, { x: 16, y: 496 }];
    expect(CanvasLayoutUtils.findAvailablePosition({ x: 16, y: 16 }, occupied, 680)).toEqual({ x: 16, y: 976 });
  });

  it('creates stable three-column default positions', () => {
    expect(CanvasLayoutUtils.getDefaultPosition(0)).toEqual({ x: 16, y: 16 });
    expect(CanvasLayoutUtils.getDefaultPosition(2)).toEqual({ x: 646, y: 16 });
    expect(CanvasLayoutUtils.getDefaultPosition(3)).toEqual({ x: 16, y: 496 });
  });
});

```

---

### <a id="📄-src-tests-colorutils-test-ts"></a>📄 `src/tests/ColorUtils.test.ts`

**File Info:**
- **Size**: 944 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/ColorUtils.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-13 13:11:54 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `5b8d588a171963e1584005e8ff12a6b7`
- **SHA256**: `06ed014339b52b4d930144149a460eeccd3abb405f0391479cda177637498db3`
- **Encoding**: ASCII

**File code content:**

```typescript
import { describe, expect, it } from 'vitest';
import { ColorUtils } from '../utils/ColorUtils';

describe('ColorUtils', () => {
  it('parses 6-digit and 3-digit HEX values', () => {
    const c1 = ColorUtils.parse('#6366f1');
    expect(c1?.hex).toBe('#6366F1');
    expect(c1?.rgb).toBe('rgb(99, 102, 241)');

    const c2 = ColorUtils.parse('#0af');
    expect(c2?.hex).toBe('#00AAFF');
    expect(c2?.rgb).toBe('rgb(0, 170, 255)');
  });

  it('parses valid RGB values and rejects out-of-range values', () => {
    const valid = ColorUtils.parse('rgb(16, 185, 129)');
    expect(valid?.hex).toBe('#10B981');

    expect(ColorUtils.parse('rgb(300, 0, 0)')).toBeNull();
    expect(ColorUtils.parse('not-a-color')).toBeNull();
  });

  it('chooses accessible contrast text color', () => {
    expect(ColorUtils.getContrastTextColor('#FFFFFF')).toBe('#0F172A');
    expect(ColorUtils.getContrastTextColor('#090D16')).toBe('#F8FAFC');
  });
});

```

---

### <a id="📄-src-tests-resourceservice-test-ts"></a>📄 `src/tests/ResourceService.test.ts`

**File Info:**
- **Size**: 3.34 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/ResourceService.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `70126cb19be7bd4d2be4223f06581401`
- **SHA256**: `e1aa3778fe0619d1b2d1289f3d05f175a6fb6789b9d8331c8c936364bdc7d9bf`
- **Encoding**: ASCII

**File code content:**

```typescript
import { beforeEach, describe, expect, it } from 'vitest';
import { ValidationError } from '../domain/errors';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';
import { ServiceContainer } from '../services/ServiceContainer';

describe('ResourceService', () => {
  let services: ServiceContainer;

  beforeEach(() => {
    const db = new VaultDatabase(`VaultTestRes_${Math.random().toString(36).slice(2)}`);
    services = new ServiceContainer(db);
  });

  it('creates, filters, toggles favorite/pin, and preserves items when collection is deleted', async () => {
    const col = await services.collectionService.create('Engineering', 'code', '#06B6D4');
    const item = await services.resourceService.create({
      type: 'code',
      title: 'Debounce Hook',
      code: 'export const useDebounce = () => {};',
      language: 'typescript',
      collectionId: col.id,
      tags: ['react', 'hooks']
    });

    await services.resourceService.toggleFavorite(item.id);
    await services.resourceService.togglePin(item.id);

    const all = await services.resourceRepo.findAll();
    const favs = services.resourceService.filterAndSort(all, {
      favoritesOnly: true,
      query: 'debounce'
    });
    expect(favs).toHaveLength(1);
    expect(favs[0].isPinned).toBe(true);

    // Safe collection delete keeps the resource as uncategorized
    await services.collectionService.remove(col.id);
    const afterDelete = await services.resourceRepo.findById(item.id);
    expect(afterDelete?.collectionId).toBeNull();
  });

  it('rejects an image update with forged size metadata without changing stored data', async () => {
    const image = await services.resourceService.create({
      type: 'image',
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    });

    await expect(
      services.resourceService.update(image.id, { sizeBytes: 4 })
    ).rejects.toThrow(ValidationError);

    const stored = await services.resourceRepo.findById(image.id);
    expect(stored?.type).toBe('image');
    if (stored?.type === 'image') {
      expect(stored.sizeBytes).toBe(5);
      expect(stored.dataUrl).toBe('data:image/png;base64,aGVsbG8=');
    }
  });
 
  it('persists a selected paper tone and allows changing it', async () => {
    const item = await services.resourceService.create({
      type: 'text',
      title: 'Design inspiration',
      content: 'Warm paper UI',
      paperTone: 'mint'
    });

    expect(item.paperTone).toBe('mint');

    const updated = await services.resourceService.update(item.id, { paperTone: 'blush' });
    expect(updated.paperTone).toBe('blush');

    const stored = await services.resourceRepo.findById(item.id);
    expect(stored?.paperTone).toBe('blush');
  });

  it('assigns the default paper tone when updating a legacy record without one', async () => {
    const item = await services.resourceService.create({
      type: 'text',
      title: 'Legacy note',
      content: 'Created before paper colors'
    });
    const legacyItem = { ...item };
    delete legacyItem.paperTone;
    await services.resourceRepo.save(legacyItem);

    const updated = await services.resourceService.update(item.id, { title: 'Updated legacy note' });
    expect(updated.paperTone).toBe('paper');
  });
});

```

---

### <a id="📄-src-tests-resourcevalidator-test-ts"></a>📄 `src/tests/ResourceValidator.test.ts`

**File Info:**
- **Size**: 3.38 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/ResourceValidator.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `e1afa7a49aac91b83558a607c20b69e4`
- **SHA256**: `bf617689b3ef21d0374bbf5806e79d82021bbe27aeb57a3788b83bf23a2db01a`
- **Encoding**: ASCII

**File code content:**

```typescript
import { describe, expect, it } from 'vitest';
import { ResourceValidator } from '../validators/ResourceValidator';

describe('ResourceValidator', () => {
  it('rejects empty title and invalid link protocol', () => {
    const result = ResourceValidator.validateCreate({
      type: 'link',
      title: '   ',
      url: 'javascript:alert(1)'
    });
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBeDefined();
    expect(result.errors.url).toBeDefined();
  });

  it('accepts valid link, color, and code resources', () => {
    expect(
      ResourceValidator.validateCreate({
        type: 'link',
        title: 'Vite Docs',
        url: 'https://vitejs.dev'
      }).valid
    ).toBe(true);

    expect(
      ResourceValidator.validateCreate({
        type: 'color',
        title: 'Emerald',
        colorInput: '#10B981'
      }).valid
    ).toBe(true);

    expect(
      ResourceValidator.validateCreate({
        type: 'code',
        title: 'Hello',
        code: 'console.log("hi")',
        language: 'typescript'
      }).valid
    ).toBe(true);
  });

  it('accepts an image only when MIME, Base64, and actual byte size match', () => {
    const validImage = {
      type: 'image' as const,
      title: 'Tiny PNG',
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    };
    expect(ResourceValidator.validateCreate(validImage).valid).toBe(true);
    expect(ResourceValidator.validateCreate({ ...validImage, sizeBytes: 4 }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, mimeType: 'image/jpeg' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, dataUrl: 'data:image/png;base64,%%%=' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, dataUrl: 'data:image/png;base64,' }).valid).toBe(false);
    expect(ResourceValidator.validateCreate({ ...validImage, mimeType: 'image/svg+xml' }).valid).toBe(false);
  });

  it('rejects image payloads larger than the actual 5 MB limit', () => {
    const oversizedEncoded = 'A'.repeat(Math.ceil((ResourceValidator.MAX_IMAGE_BYTES + 1) / 3) * 4);
    const result = ResourceValidator.validateCreate({
      type: 'image',
      title: 'Oversized',
      dataUrl: `data:image/png;base64,${oversizedEncoded}`,
      mimeType: 'image/png',
      sizeBytes: 0
    });
    expect(result.valid).toBe(false);
    expect(result.errors.dataUrl).toBeDefined();
  });

  it('validates partial image updates against the existing image metadata', () => {
    const existingImage = {
      dataUrl: 'data:image/png;base64,aGVsbG8=',
      mimeType: 'image/png',
      sizeBytes: 5
    };
    expect(ResourceValidator.validateUpdate('image', { title: 'Renamed' }, existingImage).valid).toBe(true);
    expect(ResourceValidator.validateUpdate('image', { sizeBytes: 4 }, existingImage).valid).toBe(false);
    expect(ResourceValidator.validateUpdate('image', { dataUrl: 'data:image/jpeg;base64,aGVsbG8=' }, existingImage).valid).toBe(false);
    expect(ResourceValidator.validateUpdate('image', { mimeType: 'image/jpeg' }, existingImage).valid).toBe(false);
  });

  it('sanitizes and deduplicates tags', () => {
    const tags = ResourceValidator.sanitizeTags(['#UI', 'ui', ' React ', '', 'Design']);
    expect(tags).toEqual(['ui', 'react', 'design']);
  });
});

```

---

### <a id="📄-src-tests-setup-ts"></a>📄 `src/tests/setup.ts`

**File Info:**
- **Size**: 30 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/setup.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-13 13:11:54 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:18 (Asia/Saigon / GMT+07:00)
- **MD5**: `2d3ebd7c25e0cbfae87f06e6dc5d64dd`
- **SHA256**: `b49fd5d5843c0fc5362222331c9848c9bc0f56fbe08dccadc27b9c227b9875d9`
- **Encoding**: ASCII

**File code content:**

```typescript
import 'fake-indexeddb/auto';

```

---

### <a id="📄-src-tests-workspacepreferences-test-ts"></a>📄 `src/tests/WorkspacePreferences.test.ts`

**File Info:**
- **Size**: 1.99 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/tests/WorkspacePreferences.test.ts`
- **Relative Path**: `src/tests`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `f0dd48f115facdf782593e3f33c3b8a5`
- **SHA256**: `871aa261681cf98f08e8af8e8bd606021c25d9e37f927acb1d74695c7718c8e7`
- **Encoding**: ASCII

**File code content:**

```typescript
import Dexie from 'dexie';
import { afterEach, describe, expect, it } from 'vitest';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';

const databases: VaultDatabase[] = [];

afterEach(async () => {
  await Promise.all(databases.splice(0).map(async (database) => {
    database.close();
    await database.delete();
  }));
});

describe('VaultDatabase workspace preferences', () => {
  it('persists density, view mode, ordering, and canvas positions', async () => {
    const db = new VaultDatabase('VaultWorkspacePreferencesTest');
    databases.push(db);
    await db.open();

    const preferences = {
      key: 'workspace' as const,
      density: 'compact' as const,
      viewMode: 'board' as const,
      arrangeMode: true,
      resourceOrder: ['resource-a', 'resource-b'],
      canvasPositions: { 'resource-a': { x: 120, y: 240 } }
    };
    await db.preferences.put(preferences);

    expect(await db.preferences.get('workspace')).toEqual(preferences);
  });

  it('upgrades a version 1 database without losing existing resources', async () => {
    const name = 'VaultWorkspaceMigrationTest';
    const legacy = new Dexie(name);
    legacy.version(1).stores({
      resources: 'id, type, collectionId, isFavorite, isPinned, createdAt, updatedAt, *tags',
      collections: 'id, name, createdAt',
      tags: 'name, createdAt'
    });
    await legacy.open();
    await legacy.table('resources').put({
      id: 'legacy-resource',
      type: 'text',
      title: 'Keep this note',
      collectionId: null,
      tags: [],
      isFavorite: false,
      isPinned: false,
      createdAt: 1,
      updatedAt: 1,
      content: 'Existing local data'
    });
    legacy.close();

    const upgraded = new VaultDatabase(name);
    databases.push(upgraded);
    await upgraded.open();

    expect((await upgraded.resources.get('legacy-resource'))?.title).toBe('Keep this note');
    expect(await upgraded.preferences.count()).toBe(0);
  });
});

```

---

### <a id="📄-src-utils-canvaslayoututils-ts"></a>📄 `src/utils/CanvasLayoutUtils.ts`

**File Info:**
- **Size**: 1.3 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/utils/CanvasLayoutUtils.ts`
- **Relative Path**: `src/utils`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `745770ea6f6b643b57cd1a8a653db571`
- **SHA256**: `127cb487830dfa96737407b968ca6fe7aa6e4f2d4345a751556749dcc54545e8`
- **Encoding**: ASCII

**File code content:**

```typescript
export interface CanvasPosition {
  x: number;
  y: number;
}

export class CanvasLayoutUtils {
  private static readonly GRID_SIZE = 16;
  private static readonly ITEM_WIDTH = 296;
  private static readonly ITEM_HEIGHT = 460;
  private static readonly ROW_STEP = 480;

  static getDefaultPosition(index: number): CanvasPosition {
    const safeIndex = Math.max(0, index);
    return {
      x: 16 + (safeIndex % 3) * 315,
      y: 16 + Math.floor(safeIndex / 3) * this.ROW_STEP
    };
  }

  static findAvailablePosition(
    requested: CanvasPosition,
    occupied: CanvasPosition[],
    maxX: number
  ): CanvasPosition {
    const snap = (value: number) => Math.round(value / this.GRID_SIZE) * this.GRID_SIZE;
    const candidate = {
      x: Math.max(0, Math.min(snap(requested.x), Math.max(0, maxX))),
      y: Math.max(0, snap(requested.y))
    };
    const overlaps = () => occupied.some((other) =>
      candidate.x < other.x + this.ITEM_WIDTH &&
      candidate.x + this.ITEM_WIDTH > other.x &&
      candidate.y < other.y + this.ITEM_HEIGHT &&
      candidate.y + this.ITEM_HEIGHT > other.y
    );

    let attempts = 0;
    while (overlaps() && attempts <= occupied.length * 2) {
      candidate.y += this.ROW_STEP;
      attempts += 1;
    }
    return candidate;
  }
}

```

---

### <a id="📄-src-utils-checksumutils-ts"></a>📄 `src/utils/ChecksumUtils.ts`

**File Info:**
- **Size**: 720 B
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/utils/ChecksumUtils.ts`
- **Relative Path**: `src/utils`
- **Created**: 2026-12-13 13:10:00 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `b0433929dc726418bbb3e12368532fa0`
- **SHA256**: `4caf28bb00e397f174d5621eb64711b97062971f917b081f150b407d5e2c964b`
- **Encoding**: ASCII

**File code content:**

```typescript
export class ChecksumUtils {
  /**
   * Deterministic FNV-1a 32-bit hash encoded in hex for offline backup integrity verification.
   */
  public static compute(payload: unknown): string {
    const serialized = JSON.stringify(payload);
    let hash = 0x811c9dc5;
    for (let i = 0; i < serialized.length; i += 1) {
      hash ^= serialized.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  public static verify(payload: unknown, expectedChecksum: string): boolean {
    if (!expectedChecksum || typeof expectedChecksum !== 'string') {
      return false;
    }
    return this.compute(payload) === expectedChecksum.trim().toLowerCase();
  }
}

```

---

### <a id="📄-src-utils-colorutils-ts"></a>📄 `src/utils/ColorUtils.ts`

**File Info:**
- **Size**: 2.67 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/utils/ColorUtils.ts`
- **Relative Path**: `src/utils`
- **Created**: 2026-12-13 13:09:58 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `a5add64cb2da47ee3ea96e55e8d8b4dc`
- **SHA256**: `023daec9365ff1079b2ab9855d8912253cad96321a4ca35d9eee0b6cb57afca8`
- **Encoding**: ASCII

**File code content:**

```typescript
export interface ParsedColor {
  hex: string;
  rgb: string;
  hsl: string;
  r: number;
  g: number;
  b: number;
}

export class ColorUtils {
  private static readonly HEX_REGEX = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  private static readonly RGB_REGEX =
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i;

  public static parse(input: string): ParsedColor | null {
    const trimmed = input.trim();
    if (!trimmed) return null;

    const hexMatch = trimmed.match(this.HEX_REGEX);
    if (hexMatch) {
      let raw = hexMatch[1];
      if (raw.length === 3) {
        raw = raw
          .split('')
          .map((ch) => ch + ch)
          .join('');
      }
      const r = parseInt(raw.slice(0, 2), 16);
      const g = parseInt(raw.slice(2, 4), 16);
      const b = parseInt(raw.slice(4, 6), 16);
      return this.fromRgbValues(r, g, b);
    }

    const rgbMatch = trimmed.match(this.RGB_REGEX);
    if (rgbMatch) {
      const r = Number(rgbMatch[1]);
      const g = Number(rgbMatch[2]);
      const b = Number(rgbMatch[3]);
      if (r > 255 || g > 255 || b > 255) return null;
      return this.fromRgbValues(r, g, b);
    }

    return null;
  }

  public static fromRgbValues(r: number, g: number, b: number): ParsedColor {
    const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
    const cr = clamp(r);
    const cg = clamp(g);
    const cb = clamp(b);

    const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
    const hex = `#${toHex(cr)}${toHex(cg)}${toHex(cb)}`;
    const rgb = `rgb(${cr}, ${cg}, ${cb})`;
    const hsl = this.rgbToHslString(cr, cg, cb);

    return { hex, rgb, hsl, r: cr, g: cg, b: cb };
  }

  public static rgbToHslString(r: number, g: number, b: number): string {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;

    if (max === min) {
      return `hsl(0, 0%, ${Math.round(l * 100)}%)`;
    }

    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = 0;

    if (max === rn) {
      h = (gn - bn) / d + (gn < bn ? 6 : 0);
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h /= 6;

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  }

  public static getContrastTextColor(hex: string): '#0F172A' | '#F8FAFC' {
    const parsed = this.parse(hex);
    if (!parsed) return '#F8FAFC';
    const luminance = (0.299 * parsed.r + 0.587 * parsed.g + 0.114 * parsed.b) / 255;
    return luminance > 0.62 ? '#0F172A' : '#F8FAFC';
  }
}

```

---

### <a id="📄-src-validators-backupvalidator-ts"></a>📄 `src/validators/BackupValidator.ts`

**File Info:**
- **Size**: 6.46 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/validators/BackupValidator.ts`
- **Relative Path**: `src/validators`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `cf3e93c2aadf939078a2a9a40dbb7247`
- **SHA256**: `42da7f494b65a18947cf75d2a2f881e5431047c60877bc61f95e13a866532c11`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { ImportExportError } from '../domain/errors';
import { Collection, Tag, VaultBackupPayload, VaultResource } from '../domain/types';
import { ChecksumUtils } from '../utils/ChecksumUtils';
import { ImageDataUrlValidator } from './ImageDataUrlValidator';

export class BackupValidator {
  public static readonly CURRENT_SCHEMA_VERSION = 1;
  public static readonly MAX_BACKUP_BYTES = 50 * 1024 * 1024;
  public static readonly MAX_RECORDS = 10_000;

  public static validateAndParse(rawJson: string): VaultBackupPayload {
    if (typeof rawJson !== 'string' || rawJson.length === 0) {
      throw new ImportExportError('Tệp sao lưu đang trống.');
    }
    if (new TextEncoder().encode(rawJson).byteLength > this.MAX_BACKUP_BYTES) {
      throw new ImportExportError('Tệp sao lưu vượt quá giới hạn 50 MB.');
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      throw new ImportExportError('Tệp sao lưu không phải định dạng JSON hợp lệ.');
    }
    if (!this.isRecord(parsed)) {
      throw new ImportExportError('Cấu trúc dữ liệu sao lưu không hợp lệ.');
    }

    if (parsed.app !== 'VAULT') {
      throw new ImportExportError('Tệp JSON này không thuộc ứng dụng VAULT.');
    }
    if (
      !Number.isInteger(parsed.schemaVersion) ||
      typeof parsed.schemaVersion !== 'number' ||
      parsed.schemaVersion < 1 ||
      parsed.schemaVersion > this.CURRENT_SCHEMA_VERSION
    ) {
      throw new ImportExportError(`Phiên bản schema (${String(parsed.schemaVersion)}) không được hỗ trợ.`);
    }
    if (!this.isFiniteNumber(parsed.exportedAt) || !this.isRecord(parsed.data)) {
      throw new ImportExportError('Metadata hoặc dữ liệu trong tệp sao lưu không hợp lệ.');
    }

    const { resources, collections, tags } = parsed.data;
    if (!Array.isArray(resources) || !Array.isArray(collections) || !Array.isArray(tags)) {
      throw new ImportExportError('Tệp sao lưu phải có đủ resources, collections và tags.');
    }
    if (resources.length + collections.length + tags.length > this.MAX_RECORDS) {
      throw new ImportExportError(`Bản sao lưu vượt quá giới hạn ${this.MAX_RECORDS} bản ghi.`);
    }
    if (!resources.every((item) => this.isValidResource(item))) {
      throw new ImportExportError('Một hoặc nhiều tài nguyên trong bản sao lưu không hợp lệ.');
    }
    if (!collections.every((item) => this.isValidCollection(item))) {
      throw new ImportExportError('Một hoặc nhiều collection trong bản sao lưu không hợp lệ.');
    }
    if (!tags.every((item) => this.isValidTag(item))) {
      throw new ImportExportError('Một hoặc nhiều tag trong bản sao lưu không hợp lệ.');
    }
    if (typeof parsed.checksum !== 'string' || !parsed.checksum.trim()) {
      throw new ImportExportError('Bản sao lưu thiếu checksum để xác minh tính toàn vẹn.');
    }
    if (!ChecksumUtils.verify(parsed.data, parsed.checksum)) {
      throw new ImportExportError('Kiểm tra checksum thất bại: tệp sao lưu có thể đã bị chỉnh sửa hoặc hỏng.');
    }

    return {
      app: 'VAULT',
      schemaVersion: parsed.schemaVersion,
      exportedAt: parsed.exportedAt,
      checksum: parsed.checksum,
      data: {
        resources: resources as VaultResource[],
        collections: collections as Collection[],
        tags: tags as Tag[]
      }
    };
  }

  private static isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private static isFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
  }

  private static hasBaseResourceFields(value: unknown): value is Record<string, unknown> {
    if (!this.isRecord(value)) return false;
    return (
      typeof value.id === 'string' && value.id.length > 0 &&
      typeof value.title === 'string' && value.title.trim().length > 0 && value.title.length <= 140 &&
      (value.description === undefined || typeof value.description === 'string') &&
      (value.collectionId === null || typeof value.collectionId === 'string') &&
      Array.isArray(value.tags) && value.tags.every((tag) => typeof tag === 'string' && tag.length <= 32) &&
      typeof value.isFavorite === 'boolean' && typeof value.isPinned === 'boolean' &&
      this.isFiniteNumber(value.createdAt) && this.isFiniteNumber(value.updatedAt)
    );
  }

  private static isValidResource(value: unknown): value is VaultResource {
    if (!this.hasBaseResourceFields(value)) return false;
    switch (value.type) {
      case 'link': {
        if (typeof value.url !== 'string' || typeof value.domain !== 'string') return false;
        try {
          const url = new URL(value.url);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      }
      case 'image': {
        return ImageDataUrlValidator.validate(
          value.dataUrl,
          value.mimeType,
          value.sizeBytes
        ) === null;
      }
      case 'color':
        return typeof value.hex === 'string' && /^#[0-9a-f]{6}$/i.test(value.hex) &&
          typeof value.rgb === 'string' && typeof value.hsl === 'string';
      case 'text':
        return typeof value.content === 'string';
      case 'code':
        return typeof value.code === 'string' && typeof value.language === 'string' && value.language.length > 0;
      default:
        return false;
    }
  }

  private static isValidCollection(value: unknown): value is Collection {
    return this.isRecord(value) &&
      typeof value.id === 'string' && value.id.length > 0 &&
      typeof value.name === 'string' && value.name.trim().length > 0 && value.name.length <= 60 &&
      typeof value.icon === 'string' && typeof value.color === 'string' &&
      (value.description === undefined || typeof value.description === 'string') &&
      this.isFiniteNumber(value.createdAt) && this.isFiniteNumber(value.updatedAt);
  }

  private static isValidTag(value: unknown): value is Tag {
    return this.isRecord(value) &&
      typeof value.name === 'string' && value.name.trim().length > 0 && value.name.length <= 32 &&
      (value.color === undefined || typeof value.color === 'string') &&
      this.isFiniteNumber(value.createdAt);
  }
}

```

---

### <a id="📄-src-validators-imagedataurlvalidator-ts"></a>📄 `src/validators/ImageDataUrlValidator.ts`

**File Info:**
- **Size**: 1.94 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/validators/ImageDataUrlValidator.ts`
- **Relative Path**: `src/validators`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `6a69599616b1a0d9a0f849b864711180`
- **SHA256**: `62caaf30cc4547b64b35c5bb7823d5acc72d1ea951c1cca8a6d2ca7ac41aecb9`
- **Encoding**: UTF-8

**File code content:**

```typescript
export class ImageDataUrlValidator {
  public static readonly MAX_IMAGE_BYTES = 5 * 1024 * 1024;

  private static readonly ALLOWED_MIME_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/bmp',
    'image/avif'
  ]);

  public static validate(
    dataUrl: unknown,
    mimeType: unknown,
    sizeBytes: unknown
  ): string | null {
    if (typeof mimeType !== 'string' || !this.ALLOWED_MIME_TYPES.has(mimeType)) {
      return 'Định dạng ảnh không được hỗ trợ.';
    }

    if (typeof dataUrl !== 'string') {
      return 'Dữ liệu ảnh không hợp lệ.';
    }

    const prefix = `data:${mimeType};base64,`;
    if (!dataUrl.startsWith(prefix)) {
      return 'MIME type không khớp với dữ liệu ảnh.';
    }

    const encoded = dataUrl.slice(prefix.length);
    if (encoded.length === 0 || encoded.length % 4 !== 0) {
      return 'Dữ liệu Base64 của ảnh không hợp lệ.';
    }

    const paddingBytes = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0;
    const body = paddingBytes > 0 ? encoded.slice(0, -paddingBytes) : encoded;
    const expectedRemainder = paddingBytes === 2 ? 2 : paddingBytes === 1 ? 3 : 0;
    if (
      body.length === 0 ||
      body.length % 4 !== expectedRemainder ||
      !/^[A-Za-z0-9+/]+$/.test(body)
    ) {
      return 'Dữ liệu Base64 của ảnh không hợp lệ.';
    }

    const decodedBytes = (encoded.length / 4) * 3 - paddingBytes;
    if (decodedBytes <= 0 || decodedBytes > this.MAX_IMAGE_BYTES) {
      return 'Kích thước ảnh phải lớn hơn 0 và không vượt quá 5 MB.';
    }

    if (
      typeof sizeBytes !== 'number' ||
      !Number.isSafeInteger(sizeBytes) ||
      sizeBytes !== decodedBytes
    ) {
      return 'Kích thước ảnh khai báo không khớp với dữ liệu thực tế.';
    }

    return null;
  }
}

```

---

### <a id="📄-src-validators-resourcevalidator-ts"></a>📄 `src/validators/ResourceValidator.ts`

**File Info:**
- **Size**: 4.81 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `src/validators/ResourceValidator.ts`
- **Relative Path**: `src/validators`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `9a0af4432b77eaff5e3d6c7063724873`
- **SHA256**: `7065cf82527343e5005d96bc0735dba5acdb0569234e364b5b31f60c47fc56ae`
- **Encoding**: ASCII

**File code content:**

```typescript
import { CreateResourceInput, UpdateResourceInput, ValidationResult, VaultResource } from '../domain/types';
import { ColorUtils } from '../utils/ColorUtils';
import { ImageDataUrlValidator } from './ImageDataUrlValidator';

export class ResourceValidator {
  public static readonly MAX_TITLE_LENGTH = 140;
  public static readonly MAX_IMAGE_BYTES = ImageDataUrlValidator.MAX_IMAGE_BYTES;

  public static sanitizeTags(tags: string[] | undefined): string[] {
    if (!tags || !Array.isArray(tags)) return [];
    const seen = new Set<string>();
    const result: string[] = [];
    for (const raw of tags) {
      const cleaned = raw.trim().toLowerCase().replace(/^#+/, '').slice(0, 32);
      if (cleaned && !seen.has(cleaned)) {
        seen.add(cleaned);
        result.push(cleaned);
      }
    }
    return result;
  }

  public static isValidHttpUrl(value: string): boolean {
    try {
      const url = new URL(value.trim());
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }

  public static validateCreate(input: CreateResourceInput): ValidationResult {
    const errors: Record<string, string> = {};
    const title = (input.title ?? '').trim();

    if (!title) {
      errors.title = 'Vui lòng nhập tiêu đề tài nguyên.';
    } else if (title.length > this.MAX_TITLE_LENGTH) {
      errors.title = `Tiêu đề tối đa ${this.MAX_TITLE_LENGTH} ký tự.`;
    }

    switch (input.type) {
      case 'link': {
        const url = (input.url ?? '').trim();
        if (!url) {
          errors.url = 'Vui lòng nhập đường dẫn URL.';
        } else if (!this.isValidHttpUrl(url)) {
          errors.url = 'URL phải bắt đầu bằng http:// hoặc https:// hợp lệ.';
        }
        break;
      }
      case 'image': {
        const imageError = ImageDataUrlValidator.validate(
          input.dataUrl,
          input.mimeType ?? 'image/png',
          input.sizeBytes ?? 0
        );
        if (imageError) errors.dataUrl = imageError;
        break;
      }
      case 'color': {
        const colorInput = (input.colorInput ?? '').trim();
        if (!colorInput) {
          errors.colorInput = 'Vui lòng nhập mã màu HEX (#6366F1) hoặc RGB (rgb(99, 102, 241)).';
        } else if (!ColorUtils.parse(colorInput)) {
          errors.colorInput = 'Mã màu không hợp lệ. Hỗ trợ #RGB, #RRGGBB hoặc rgb(r, g, b).';
        }
        break;
      }
      case 'text': {
        if (!(input.content ?? '').trim()) {
          errors.content = 'Nội dung văn bản không được để trống.';
        }
        break;
      }
      case 'code': {
        if (!(input.code ?? '').trim()) {
          errors.code = 'Đoạn mã code snippet không được để trống.';
        }
        break;
      }
      default:
        errors.type = 'Loại tài nguyên không được hỗ trợ.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }

  public static validateUpdate(
    type: CreateResourceInput['type'],
    input: UpdateResourceInput,
    existingImage?: Pick<Extract<VaultResource, { type: 'image' }>, 'dataUrl' | 'mimeType' | 'sizeBytes'>
  ): ValidationResult {
    const errors: Record<string, string> = {};

    if (input.title !== undefined) {
      const title = input.title.trim();
      if (!title) {
        errors.title = 'Tiêu đề không được để trống.';
      } else if (title.length > this.MAX_TITLE_LENGTH) {
        errors.title = `Tiêu đề tối đa ${this.MAX_TITLE_LENGTH} ký tự.`;
      }
    }

    if (type === 'link' && input.url !== undefined && !this.isValidHttpUrl(input.url)) {
      errors.url = 'URL phải bắt đầu bằng http:// hoặc https:// hợp lệ.';
    }

    if (type === 'image' && (
      input.dataUrl !== undefined ||
      input.mimeType !== undefined ||
      input.sizeBytes !== undefined
    )) {
      const imageError = ImageDataUrlValidator.validate(
        input.dataUrl ?? existingImage?.dataUrl,
        input.mimeType ?? existingImage?.mimeType,
        input.sizeBytes ?? existingImage?.sizeBytes
      );
      if (imageError) errors.dataUrl = imageError;
    }

    if (type === 'color' && input.colorInput !== undefined && !ColorUtils.parse(input.colorInput)) {
      errors.colorInput = 'Mã màu HEX hoặc RGB không hợp lệ.';
    }

    if (type === 'text' && input.content !== undefined && !input.content.trim()) {
      errors.content = 'Nội dung văn bản không được để trống.';
    }

    if (type === 'code' && input.code !== undefined && !input.code.trim()) {
      errors.code = 'Đoạn mã code snippet không được để trống.';
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }
}

```

---

### <a id="📄-src-app-tsx"></a>📄 `src/App.tsx`

**File Info:**
- **Size**: 24.18 KB
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/App.tsx`
- **Relative Path**: `src`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `39c6a03182636e4b162be091788e1d4b`
- **SHA256**: `e1d796467c5935d614b7efec492cc890cc2e9bd7be6ad592983376fd3ee94f92`
- **Encoding**: ASCII

**File code content:**

```typescript
import { useRef, useState } from 'react';
import { Plus, Search, SlidersHorizontal, Tag as TagIcon, X } from 'lucide-react';
import { ResourceViewMode, SortOption, VaultResource } from './domain/types';
import { useWorkspacePreferences } from './hooks/useWorkspacePreferences';
import { CanvasLayoutUtils } from './utils/CanvasLayoutUtils';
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
    ready, isOnline, allResources, filteredResources, collections, filter, setFilter,
    toasts, pushToast, dismissToast, createResource, updateResource, deleteResource,
    toggleFavorite, togglePin, createCollection, deleteCollection, restoreBackup
  } = useVault();

  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<VaultResource | null>(null);
  const [collectionModalOpen, setCollectionModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const { preferences, setDensity, setViewMode, setResourceOrder, setCanvasPosition, setCanvasPositions, setArrangeMode } = useWorkspacePreferences();
  const [draggedResourceId, setDraggedResourceId] = useState<string | null>(null);
  const [canvasPointerDrag, setCanvasPointerDrag] = useState<{ resourceId: string; pointerId: number; startX: number; startY: number; originX: number; originY: number; x: number; y: number } | null>(null);
  const [previousLayout, setPreviousLayout] = useState<{ order: string[]; positions: Record<string, { x: number; y: number }> } | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const viewOptions: Array<{ id: ResourceViewMode; label: string }> = [
    { id: 'list', label: 'List' }, { id: 'compact-list', label: 'Compact' },
    { id: 'grid', label: 'Grid' }, { id: 'cards', label: 'Cards' },
    { id: 'masonry', label: 'Masonry' }, { id: 'tiles', label: 'Tiles' },
    { id: 'table', label: 'Table' }, { id: 'strip', label: 'Strip' }, { id: 'board', label: 'Board' }
  ];
  const viewClasses: Record<ResourceViewMode, string> = {
    list: 'grid grid-cols-1 gap-3', 'compact-list': 'grid grid-cols-1 gap-1.5',
    grid: 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3',
    cards: 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3',
    masonry: 'vault-masonry columns-1 gap-4 sm:columns-2 xl:columns-3',
    tiles: 'grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5',
    table: 'vault-table-view',
    strip: 'vault-strip-view flex gap-3 overflow-x-auto pb-2',
    board: 'vault-board relative min-h-[720px] min-w-[980px]'
  };
  const collectionMap = new Map(collections.map((collection) => [collection.id, collection]));
  const resourceOrderIndex = new Map(preferences.resourceOrder.map((id, index) => [id, index]));
  const orderedResources = [...filteredResources].sort((left, right) =>
    (resourceOrderIndex.get(left.id) ?? Number.MAX_SAFE_INTEGER) - (resourceOrderIndex.get(right.id) ?? Number.MAX_SAFE_INTEGER)
  );
  const moveResource = (resourceId: string, targetId: string) => {
    if (resourceId === targetId) return;
    const nextOrder = orderedResources.map((resource) => resource.id);
    const from = nextOrder.indexOf(resourceId);
    const to = nextOrder.indexOf(targetId);
    if (from < 0 || to < 0) return;
    setPreviousLayout({ order: preferences.resourceOrder, positions: preferences.canvasPositions });
    nextOrder.splice(to, 0, nextOrder.splice(from, 1)[0]);
    void setResourceOrder(nextOrder);
  };
  const getDefaultCanvasPosition = (resourceId: string) => {
    const index = allResources.findIndex((resource) => resource.id === resourceId);
    return CanvasLayoutUtils.getDefaultPosition(index);
  };

  const moveCanvasItem = (resourceId: string, x: number, y: number) => {
    setPreviousLayout({ order: preferences.resourceOrder, positions: preferences.canvasPositions });
    const maxX = boardRef.current ? Math.max(0, boardRef.current.clientWidth - 300) : Math.max(0, x);
    const occupied = allResources
      .filter((resource) => resource.id !== resourceId)
      .map((resource) => preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id));
    const position = CanvasLayoutUtils.findAvailablePosition({ x, y }, occupied, maxX);
    void setCanvasPosition(resourceId, position);
  };

  const canvasHeight = Math.max(720, ...orderedResources.map((resource) =>
    (preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id )).y + 480
  ));
  const undoLayout = () => {
    if (!previousLayout) return;
    void setResourceOrder(previousLayout.order);
    void setCanvasPositions(previousLayout.positions);
    setPreviousLayout(null);
  };

  const openNewResource = () => { setEditingResource(null); setResourceModalOpen(true); };

  return (
    <div className="vault-app min-h-screen flex bg-[#f5f1e8] text-[#38362f]" data-density={preferences.density} data-view-mode={preferences.viewMode}>
      <Sidebar resources={allResources} collections={collections} filter={filter} isOnline={isOnline}
        onFilterChange={(next) => setFilter((previous) => ({ ...previous, ...next }))}
        onOpenNewCollection={() => setCollectionModalOpen(true)} onDeleteCollection={deleteCollection}
        onOpenBackup={() => setBackupModalOpen(true)} />

      <main className="min-w-0 flex-1 pb-24 md:pb-10">
        <header className="safe-pt sticky top-0 z-30 border-b border-[#e7e0d4]/80 bg-[#f5f1e8]/90 px-4 py-4 backdrop-blur-xl md:px-9">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-3 md:justify-start">
              <div className="md:hidden"><p className="font-serif text-xl font-semibold tracking-tight text-[#494235]">VAULT</p><p className="text-[11px] text-[#9a9183]">{allResources.length} mảnh ý tưởng của bạn</p></div>
              <div className="relative min-w-0 flex-1 sm:max-w-xl">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a39a8c]" />
                <input type="search" value={filter.query ?? ''} onChange={(event) => setFilter((previous) => ({ ...previous, query: event.target.value }))}
                  placeholder="Tìm một ý tưởng, đường dẫn, màu sắc..." aria-label="Tìm kiếm ghi chú" className="paper-control w-full rounded-2xl py-3 pl-10 pr-4 text-sm" />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-[#e4dccf] bg-[#fffdf8]/75 p-1" role="group" aria-label="Chế độ xem ghi chú">
                {viewOptions.map((option) => <button key={option.id} type="button" onClick={() => void setViewMode(option.id)}
                  aria-pressed={preferences.viewMode === option.id}
                  className={preferences.viewMode === option.id ? 'paper-button shrink-0 rounded-lg bg-[#eae1d2] px-2.5 py-2 text-[11px] font-medium text-[#51432f] shadow-sm' : 'paper-button shrink-0 rounded-lg px-2.5 py-2 text-[11px] font-medium text-[#8c8171] hover:bg-[#f3eee5]'}>
                  {option.label}
                </button>)}
              </div>
              <button type="button" onClick={() => void setArrangeMode(!preferences.arrangeMode)}
                aria-pressed={preferences.arrangeMode}
                className={preferences.arrangeMode ? 'paper-button rounded-xl bg-[#eae1d2] px-3 py-2.5 text-[11px] font-medium text-[#51432f]' : 'paper-button rounded-xl border border-[#e4dccf] bg-[#fffdf8]/80 px-3 py-2.5 text-[11px] font-medium text-[#756b5d]'}>
                {preferences.arrangeMode ? 'Xong sắp xếp' : 'Sắp xếp'}
              </button>
              {previousLayout && <button type="button" onClick={undoLayout} className="paper-button rounded-xl border border-[#e4dccf] bg-[#fffdf8]/80 px-3 py-2.5 text-[11px] font-medium text-[#756b5d]">Undo</button>}
              <button type="button" onClick={() => void setDensity(preferences.density === 'compact' ? 'comfortable' : 'compact')}
                aria-pressed={preferences.density === 'compact'} aria-label="Đổi mật độ giao diện"
                className="paper-button rounded-xl border border-[#e4dccf] bg-[#fffdf8]/80 px-3 py-2.5 text-[11px] font-medium text-[#756b5d]">
                {preferences.density === 'compact' ? 'Thoáng' : 'Gọn'}
              </button>
              <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#e4dccf] bg-[#fffdf8]/80 px-3 py-2.5 sm:flex-none">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#938a7d]" />
                <select value={filter.sortBy ?? 'pinned_newest'} onChange={(event) => setFilter((previous) => ({ ...previous, sortBy: event.target.value as SortOption }))}
                  aria-label="Sắp xếp ghi chú" className="min-w-0 flex-1 bg-transparent text-xs text-[#625a4f] outline-none">
                  <option value="pinned_newest">Ghim & mới nhất</option><option value="favorites_first">Yêu thích trước</option>
                  <option value="newest">Mới cập nhật</option><option value="oldest">Cũ nhất</option><option value="title_asc">Tên A–Z</option>
                </select>
              </label>
              <button type="button" onClick={openNewResource} className="paper-button hidden items-center gap-2 rounded-xl bg-[#76634b] px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#62513d] sm:inline-flex">
                <Plus className="h-4 w-4" /> Ghi chú mới
              </button>
            </div>
          </div>
          {filter.tag && <div className="mx-auto mt-3 flex max-w-7xl items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#eee7da] px-3 py-1.5 text-xs text-[#6c604f]">
              <TagIcon className="h-3 w-3" />#{filter.tag}
              <button type="button" onClick={() => setFilter((previous) => ({ ...previous, tag: null }))} className="rounded-full p-0.5 hover:bg-[#e2d8c7]" aria-label="Bỏ lọc tag"><X className="h-3.5 w-3.5" /></button>
            </span>
          </div>}
        </header>

        <section className="mx-auto max-w-7xl px-4 py-7 md:px-9 md:py-9">
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a79b89]">Góc nhỏ của bạn</p>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#484237] md:text-3xl">
                {filter.favoritesOnly ? 'Những điều yêu thích' : filter.pinnedOnly ? 'Ghi chú đã ghim' : 'Tất cả ghi chú'}
              </h2>
              <p className="mt-1 text-xs text-[#92897b]">{filteredResources.length} ghi chú</p>
            </div>
            <span className="hidden rounded-full border border-[#e5ddcf] bg-[#fffdf8]/70 px-3 py-1.5 text-[11px] text-[#958b7c] sm:inline-flex">{isOnline ? 'Được lưu trên thiết bị' : 'Đang ngoại tuyến'}</span>
          </div>

          {!ready ? <div className="paper-surface rounded-3xl px-6 py-20 text-center text-sm text-[#8e8578]">Đang chuẩn bị góc ghi chú...</div>
            : filteredResources.length === 0 ? <div className="paper-surface rounded-3xl border-dashed px-6 py-16 text-center md:py-20">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eee7da] text-[#8a775d]"><Plus className="h-6 w-6" /></div>
              <h3 className="font-serif text-xl font-semibold text-[#514838]">{allResources.length === 0 ? 'Bắt đầu từ một tờ giấy trắng' : 'Chưa tìm thấy ghi chú'}</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#918779]">{allResources.length === 0 ? 'Lưu lại một ý tưởng, đường dẫn, màu sắc hoặc đoạn mã mà bạn muốn giữ bên mình.' : 'Thử từ khóa khác hoặc thay đổi bộ lọc để tìm lại nội dung.'}</p>
              {allResources.length === 0 && <button type="button" onClick={openNewResource} className="paper-button mt-6 inline-flex items-center gap-2 rounded-xl bg-[#76634b] px-5 py-3 text-sm font-medium text-white hover:bg-[#62513d]"><Plus className="h-4 w-4" />Tạo ghi chú đầu tiên</button>}
            </div> : preferences.viewMode === 'board' ? <div className="overflow-auto rounded-2xl border border-[#e7e0d4] bg-[#f0eadf]/70 p-3">
              <div ref={boardRef} className={viewClasses.board} style={{ minHeight: canvasHeight }} onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const resourceId = draggedResourceId ?? event.dataTransfer.getData('text/plain');
                  if (!resourceId || !boardRef.current) return;
                  const bounds = boardRef.current.getBoundingClientRect();
                  moveCanvasItem(resourceId, event.clientX - bounds.left - 120, event.clientY - bounds.top - 20);
                  setDraggedResourceId(null);
                }}>
                {orderedResources.map((resource) => {
                  const position = preferences.canvasPositions[resource.id] ?? getDefaultCanvasPosition(resource.id);
                  return <div key={resource.id} draggable={preferences.arrangeMode}
                    onDragStart={(event) => { setDraggedResourceId(resource.id); event.dataTransfer.setData('text/plain', resource.id); }}
                    onDragEnd={() => setDraggedResourceId(null)}
                    onKeyDown={(event) => {
                      if (!preferences.arrangeMode || !event.altKey) return;
                      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
                        event.preventDefault();
                        const delta = event.key === 'ArrowLeft' ? [-24, 0] : event.key === 'ArrowRight' ? [24, 0] : event.key === 'ArrowUp' ? [0, -24] : [0, 24];
                        moveCanvasItem(resource.id, position.x + delta[0], position.y + delta[1]);
                      }
                    }}
                    tabIndex={preferences.arrangeMode ? 0 : -1}
                    aria-label={preferences.arrangeMode ? resource.title + ', dùng Alt và phím mũi tên để di chuyển' : resource.title}
                    className="absolute w-[280px] cursor-grab active:cursor-grabbing"
                    style={{ left: canvasPointerDrag?.resourceId === resource.id ? canvasPointerDrag.x : position.x, top: canvasPointerDrag?.resourceId === resource.id ? canvasPointerDrag.y : position.y }}>
                    {preferences.arrangeMode && <button type="button" aria-label={`Di chuyển ${resource.title}`}
                      className="vault-canvas-drag-handle mb-1 rounded-md border border-[#d8cdbb] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]"
                      onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        setCanvasPointerDrag({ resourceId: resource.id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: position.x, originY: position.y, x: position.x, y: position.y });
                      }}
                      onPointerMove={(event) => setCanvasPointerDrag((current) => current && current.resourceId === resource.id && current.pointerId === event.pointerId
                        ? { ...current, x: current.originX + event.clientX - current.startX, y: current.originY + event.clientY - current.startY }
                        : current)}
                      onPointerUp={(event) => {
                        if (canvasPointerDrag?.resourceId === resource.id && canvasPointerDrag.pointerId === event.pointerId) {
                          moveCanvasItem(resource.id, canvasPointerDrag.x, canvasPointerDrag.y);
                        }
                        setCanvasPointerDrag(null);
                      }}
                      onPointerCancel={() => setCanvasPointerDrag(null)}>Kéo để di chuyển</button>}
                    <ResourceCard resource={resource} collection={resource.collectionId ? collectionMap.get(resource.collectionId) : undefined}
                      onToggleFavorite={toggleFavorite} onTogglePin={togglePin}
                      onEdit={(selected) => { setEditingResource(selected); setResourceModalOpen(true); }}
                      onDelete={deleteResource} onTagClick={(tag) => setFilter((previous) => ({ ...previous, tag }))}
                      onNotify={(message) => pushToast('success', message)} />
                  </div>;
                })}
              </div>
            </div> : preferences.viewMode === 'table' ? <div className="vault-table-view overflow-x-auto rounded-2xl border border-[#e7e0d4] bg-[#fffdf8]/90">
              <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                <thead className="border-b border-[#e7e0d4] bg-[#f4efe6] text-[10px] uppercase tracking-wide text-[#8b806f]">
                  <tr><th scope="col" className="px-4 py-3">Tên tài nguyên</th><th scope="col" className="px-4 py-3">Loại</th><th scope="col" className="px-4 py-3">Bộ sưu tập</th><th scope="col" className="px-4 py-3">Tags</th><th scope="col" className="px-4 py-3">Thao tác</th></tr>
                </thead>
                <tbody className="divide-y divide-[#eee8dd]">
                  {orderedResources.map((resource) => <tr key={resource.id} className="hover:bg-[#f8f4ec]">
                    <td className="max-w-[240px] truncate px-4 py-3 font-medium text-[#514838]">{resource.title}</td>
                    <td className="px-4 py-3 capitalize text-[#817767]">{resource.type}</td>
                    <td className="px-4 py-3 text-[#817767]">{resource.collectionId ? collectionMap.get(resource.collectionId)?.name ?? '—' : '—'}</td>
                    <td className="max-w-[180px] truncate px-4 py-3 text-[#817767]">{resource.tags.join(', ') || '—'}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <button type="button" onClick={() => void toggleFavorite(resource.id)} className="mr-2 rounded-md px-2 py-1 text-[#8b7250] hover:bg-[#eee7da]" aria-label={resource.isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}>{resource.isFavorite ? '♥' : '♡'}</button>
                      <button type="button" onClick={() => void togglePin(resource.id)} className="mr-2 rounded-md px-2 py-1 text-[#8b7250] hover:bg-[#eee7da]">{resource.isPinned ? 'Bỏ ghim' : 'Ghim'}</button>
                      <button type="button" onClick={() => { setEditingResource(resource); setResourceModalOpen(true); }} className="rounded-md px-2 py-1 text-[#75634b] hover:bg-[#eee7da]">Sửa</button>
                      <button type="button" onClick={() => void deleteResource(resource.id)} className="rounded-md px-2 py-1 text-[#a35f5f] hover:bg-[#f6e5e2]">Xóa</button>
                    </td>
                  </tr>)}
                </tbody>
              </table>
            </div> : <div className={viewClasses[preferences.viewMode]}>
              {orderedResources.map((resource) => <div key={resource.id} className={preferences.viewMode === 'masonry' ? 'vault-masonry-item' : preferences.viewMode === 'strip' ? 'vault-strip-item' : ''}
                draggable={preferences.arrangeMode && !['strip', 'masonry'].includes(preferences.viewMode)}
                onDragStart={(event) => { setDraggedResourceId(resource.id); event.dataTransfer.setData('text/plain', resource.id); }}
                onDragOver={(event) => { if (preferences.arrangeMode) event.preventDefault(); }}
                onDrop={(event) => {
                  event.preventDefault();
                  const draggedId = draggedResourceId ?? event.dataTransfer.getData('text/plain');
                  if (draggedId) moveResource(draggedId, resource.id);
                  setDraggedResourceId(null);
                }}
                onDragEnd={() => setDraggedResourceId(null)}
                onKeyDown={(event) => {
                  if (!preferences.arrangeMode || !event.altKey || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                  event.preventDefault();
                  const index = orderedResources.findIndex((item) => item.id === resource.id);
                  const target = orderedResources[index + (event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 1)];
                  if (target) moveResource(resource.id, target.id);
                }}
                tabIndex={preferences.arrangeMode ? 0 : -1}
                aria-label={preferences.arrangeMode ? resource.title + ', dùng Alt và phím mũi tên để sắp xếp' : undefined}>
                {preferences.arrangeMode && <div className="mb-1 flex items-center gap-1">
                  <button type="button" onClick={() => {
                    const index = orderedResources.findIndex((item) => item.id === resource.id);
                    const target = orderedResources[index - 1];
                    if (target) moveResource(resource.id, target.id);
                  }} className="rounded-md border border-[#e4dccf] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]" aria-label={`Di chuyển ${resource.title} lên`}>↑</button>
                  <button type="button" onClick={() => {
                    const index = orderedResources.findIndex((item) => item.id === resource.id);
                    const target = orderedResources[index + 1];
                    if (target) moveResource(resource.id, target.id);
                  }} className="rounded-md border border-[#e4dccf] bg-[#fffdf8] px-2 py-1 text-[10px] text-[#756b5d]" aria-label={`Di chuyển ${resource.title} xuống`}>↓</button>
                </div>}
                <ResourceCard key={resource.id} resource={resource}
                collection={resource.collectionId ? collectionMap.get(resource.collectionId) : undefined}
                onToggleFavorite={toggleFavorite} onTogglePin={togglePin}
                onEdit={(selected) => { setEditingResource(selected); setResourceModalOpen(true); }}
                onDelete={deleteResource} onTagClick={(tag) => setFilter((previous) => ({ ...previous, tag }))}
                onNotify={(message) => pushToast('success', message)} />
              </div>)}
            </div>}
        </section>
      </main>

      <MobileNav filter={filter} onFilterChange={(next) => setFilter((previous) => ({ ...previous, ...next }))}
        onOpenNewResource={openNewResource} onOpenNewCollection={() => setCollectionModalOpen(true)}
        onOpenBackup={() => setBackupModalOpen(true)} />
      <ResourceModal open={resourceModalOpen} editing={editingResource} collections={collections}
        defaultCollectionId={filter.collectionId && filter.collectionId !== 'all' && filter.collectionId !== 'uncategorized' ? filter.collectionId : null}
        onClose={() => setResourceModalOpen(false)}
        onCreate={async (input) => { await createResource(input); }}
        onUpdate={async (id, patch) => { await updateResource(id, patch); }} />
      <CollectionModal open={collectionModalOpen} onClose={() => setCollectionModalOpen(false)}
        onCreate={async (name, icon, color, description) => { await createCollection(name, icon, color, description); }} />
      <BackupModal open={backupModalOpen} onClose={() => setBackupModalOpen(false)} onRestore={restoreBackup} onNotify={pushToast} />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return <ErrorBoundary><VaultAppContent /></ErrorBoundary>;
}

```

---

### <a id="📄-src-index-css"></a>📄 `src/index.css`

**File Info:**
- **Size**: 5.26 KB
- **Extension**: `.css`
- **Language**: `css`
- **Location**: `src/index.css`
- **Relative Path**: `src`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `340ace7f7987435a1ee24b2347192129`
- **SHA256**: `d9ed2303d44c8fb0457bac74991365bddef16d172ff7ebc3ecbeb5e40e1bff7b`
- **Encoding**: ASCII

**File code content:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
  --vault-paper: #f5f1e8;
  --vault-surface: #fffdf8;
  --vault-ink: #38362f;
  --vault-muted: #817b70;
  --vault-line: #e7e0d4;
  --vault-accent: #7c6b55;
  --motion-fast: 150ms;
  --motion-base: 220ms;
  --motion-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}

@layer base {
  html { min-width: 320px; background: var(--vault-paper); scroll-behavior: smooth; }
  body {
    min-width: 320px; min-height: 100vh; margin: 0; background-color: var(--vault-paper);
    background-image: radial-gradient(ellipse at 12% 8%, rgba(255,255,255,.72), transparent 42%),
      radial-gradient(ellipse at 88% 22%, rgba(232,219,194,.18), transparent 38%);
    color: var(--vault-ink);
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    -webkit-tap-highlight-color: transparent; text-rendering: optimizeLegibility;
  }
  button, input, select, textarea { font: inherit; }
  ::selection { color: #302b24; background: #e9d7aa; }
  :focus-visible { outline: 3px solid rgba(132,107,73,.45); outline-offset: 2px; }
}
#root { min-height: 100vh; }
.safe-pb { padding-bottom: max(.75rem, env(safe-area-inset-bottom)); }
.safe-pt { padding-top: max(.75rem, env(safe-area-inset-top)); }
.paper-surface { border: 1px solid var(--vault-line); background: rgba(255,253,248,.88); box-shadow: 0 12px 32px rgba(82,68,48,.08); }
.paper-control {
  border: 1px solid #e4dccf; background: rgba(255,253,248,.9); color: var(--vault-ink);
  transition: border-color var(--motion-fast) var(--motion-ease), box-shadow var(--motion-fast) var(--motion-ease), background-color var(--motion-fast) var(--motion-ease);
}
.paper-control::placeholder { color: #a39b8e; }
.paper-control:focus { border-color: #b39c79; box-shadow: 0 0 0 3px rgba(179,156,121,.16); outline: none; }
.paper-button { transition: transform var(--motion-fast) var(--motion-ease), background-color var(--motion-fast) var(--motion-ease), box-shadow var(--motion-fast) var(--motion-ease); }
.paper-button:active { transform: translateY(1px) scale(.985); }
.paper-card { transition: transform var(--motion-base) var(--motion-ease), box-shadow var(--motion-base) var(--motion-ease), border-color var(--motion-base) var(--motion-ease); }
@media (hover:hover) and (pointer:fine) {
  .paper-card:hover { transform: translateY(-3px) rotate(-.15deg); box-shadow: 0 18px 36px rgba(82,68,48,.12); }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .paper-card:hover, .paper-button:active { transform: none; }
}
::-webkit-scrollbar { width: 7px; height: 7px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { border: 2px solid transparent; border-radius: 9999px; background: #cfc5b5; background-clip: padding-box; }
::-webkit-scrollbar-thumb:hover { background: #b7aa97; background-clip: padding-box; }


/* Compact workspace density and responsive view layouts. */
.vault-app[data-density='compact'] main > section { padding-top: 1rem; padding-bottom: 1rem; }
.vault-app[data-density='compact'] main > section > div:first-child { margin-bottom: .75rem; }
.vault-app[data-density='compact'] .paper-card { min-height: 0; padding: .75rem; border-radius: 1rem; }
.vault-app[data-view-mode='compact-list'] .paper-card { min-height: 0; padding: .65rem .85rem; border-radius: .85rem; }
.vault-app[data-view-mode='tiles'] .paper-card { min-height: 0; padding: .75rem; border-radius: 1rem; }
.vault-app[data-density='compact'] header { padding-top: .65rem; padding-bottom: .65rem; }
@media (max-width: 639px) {
  .vault-app[data-density='compact'] main > section { padding-left: .75rem; padding-right: .75rem; }
}


.vault-app[data-view-mode='strip'] .vault-strip-view > .vault-resource-item { flex: 0 0 min(82vw, 19rem); }
.vault-app[data-view-mode='table'] .vault-table-view { overflow-x: auto; border: 1px solid var(--vault-line); border-radius: 1rem; background: rgba(255,253,248,.9); }

.vault-app .vault-board { background-image: radial-gradient(#d8cdbb 1px, transparent 1px); background-size: 18px 18px; }
.vault-app .vault-board > [draggable='true'] { touch-action: pan-y; }

.vault-app .vault-canvas-drag-handle { touch-action: none; user-select: none; cursor: grab; }
.vault-app .vault-canvas-drag-handle:active { cursor: grabbing; }

.vault-app[data-view-mode='compact-list'] .paper-card { display: flex; flex-direction: row; align-items: center; gap: .75rem; }
.vault-app[data-view-mode='compact-list'] .paper-card > .relative:nth-of-type(2) > .mt-4 { display: none; }
.vault-app[data-view-mode='compact-list'] .paper-card > .relative:nth-of-type(2) { min-width: 0; flex: 1; }
.vault-app[data-view-mode='compact-list'] .paper-card > .relative:last-child { margin-top: 0; border-top: 0; padding-top: 0; }

.vault-app .vault-masonry .vault-masonry-item { display: inline-block; width: 100%; margin-bottom: 1rem; break-inside: avoid; }
.vault-app .vault-masonry .vault-masonry-item > .vault-resource-item { width: 100%; }

.vault-app .vault-strip-view .vault-strip-item { flex: 0 0 min(82vw, 19rem); width: min(82vw, 19rem); }

```

---

### <a id="📄-src-main-tsx"></a>📄 `src/main.tsx`

**File Info:**
- **Size**: 236 B
- **Extension**: `.tsx`
- **Language**: `typescript`
- **Location**: `src/main.tsx`
- **Relative Path**: `src`
- **Created**: 2026-12-13 13:11:46 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `aa122bdcf833a2c00fdf9ca8e5348675`
- **SHA256**: `14a10dee4aaa2130d9f57c136db7f16f95f524d60d77146b17776e91c2ab626c`
- **Encoding**: ASCII

**File code content:**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```

---

### <a id="📄-index-html"></a>📄 `index.html`

**File Info:**
- **Size**: 1.04 KB
- **Extension**: `.html`
- **Language**: `html`
- **Location**: `index.html`
- **Relative Path**: `root`
- **Created**: 2026-12-13 13:09:40 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `5bf4b6ef43b91502368953035a8ee14f`
- **SHA256**: `7d998a571b70c3df90a33e8f93508cbbd170c767bd377e8a06fa8269fa508bc4`
- **Encoding**: UTF-8

**File code content:**

```html
<!doctype html>
<html lang="vi" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
    />
    <meta name="theme-color" content="#090D16" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="VAULT" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="application-name" content="VAULT" />
    <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
    <link rel="apple-touch-icon" href="/icons/icon.svg" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <title>VAULT – Personal Resource Manager</title>
  </head>
  <body class="bg-[#090D16] text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

---

### <a id="📄-package-json"></a>📄 `package.json`

**File Info:**
- **Size**: 1 KB
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `package.json`
- **Relative Path**: `root`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `9b9ea0fa38f398359eed1a5945280448`
- **SHA256**: `003c8e640a4a131e58cb86ac790c29d92788a401aebd4177aa7e78b68442a698`
- **Encoding**: UTF-8

**File code content:**

```json
{
  "name": "vault-personal-resource-manager",
  "version": "1.0.0",
  "private": true,
  "description": "VAULT – Local-first Personal Resource Manager PWA for iPhone and Windows",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "dexie": "^4.0.10",
    "dexie-react-hooks": "^1.1.7",
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@testing-library/react": "^16.0.1",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.7",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "fake-indexeddb": "^6.0.0",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.6.3",
    "vite": "^5.4.11",
    "vite-plugin-pwa": "^0.21.0",
    "vitest": "^2.1.5"
  }
}

```

---

### <a id="📄-postcss-config-js"></a>📄 `postcss.config.js`

**File Info:**
- **Size**: 79 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `postcss.config.js`
- **Relative Path**: `root`
- **Created**: 2026-12-13 13:09:40 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `442ee6f3f950b33482963958f133b78c`
- **SHA256**: `082f9a07aae22ae329bfc652d405ba5a704cba1ee86f4b78c7c70f98d628a610`
- **Encoding**: ASCII

**File code content:**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

```

---

### <a id="📄-tailwind-config-js"></a>📄 `tailwind.config.js`

**File Info:**
- **Size**: 649 B
- **Extension**: `.js`
- **Language**: `javascript`
- **Location**: `tailwind.config.js`
- **Relative Path**: `root`
- **Created**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 09:18:09 (Asia/Saigon / GMT+07:00)
- **MD5**: `c4fdf852cabea683a8e05e8a5a0ea50e`
- **SHA256**: `bfb501173a13d47e440c6f88553142f96f9abd0cb239b28c154e9847cfb4046c`
- **Encoding**: ASCII

**File code content:**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      },
      colors: {
        vault: {
          bg: '#F5F1E8', surface: '#FFFDF8', elevated: '#FFFFFF', border: '#E7E0D4',
          accent: '#7C6B55', accentHover: '#5F503E', ink: '#38362F', muted: '#817B70'
        }
      }
    }
  },
  plugins: []
};

```

---

### <a id="📄-tsconfig-json"></a>📄 `tsconfig.json`

**File Info:**
- **Size**: 562 B
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `tsconfig.json`
- **Relative Path**: `root`
- **Created**: 2026-12-13 13:09:36 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `57e1b978d50384b33bc6bb8f99a998c0`
- **SHA256**: `96ac998fb526338c663fe6dbdeaf0dc95d82acb04a8a0ad068741685c73bffe5`
- **Encoding**: ASCII

**File code content:**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}

```

---

### <a id="📄-tsconfig-node-json"></a>📄 `tsconfig.node.json`

**File Info:**
- **Size**: 213 B
- **Extension**: `.json`
- **Language**: `json`
- **Location**: `tsconfig.node.json`
- **Relative Path**: `root`
- **Created**: 2026-12-13 13:09:36 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-13 20:22:17 (Asia/Saigon / GMT+07:00)
- **MD5**: `767b2e9abe6452170cdc399ca052cfbc`
- **SHA256**: `9e2abb169ea87b7190613a1d4da57ca608463a453bd4231fa3aeee5e308370dd`
- **Encoding**: ASCII

**File code content:**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}

```

---

### <a id="📄-vite-config-ts"></a>📄 `vite.config.ts`

**File Info:**
- **Size**: 1.38 KB
- **Extension**: `.ts`
- **Language**: `typescript`
- **Location**: `vite.config.ts`
- **Relative Path**: `root`
- **Created**: 2026-12-17 08:38:19 (Asia/Saigon / GMT+07:00)
- **Modified**: 2026-12-17 08:38:19 (Asia/Saigon / GMT+07:00)
- **MD5**: `3c79f4f59966f78e20a030810808fbde`
- **SHA256**: `4f7ae5861b6d449457c79191412103a73298663c6fd32414516654f09b85343b`
- **Encoding**: UTF-8

**File code content:**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg'],
      manifest: {
        name: 'VAULT – Personal Resource Manager',
        short_name: 'VAULT',
        description: 'Local-first personal resource manager for links, images, colors, notes, and code snippets.',
        theme_color: '#0B0F19',
        background_color: '#0B0F19',
        display: 'standalone',
        orientation: 'any',
        start_url: '/',
        icons: [
          {
            src: 'icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          }
        ]
      }
    })
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/tests/setup.ts']
  }
});

```

---

