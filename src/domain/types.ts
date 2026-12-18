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
export interface VaultMetadata {
  key: string;
  version: number;
  updatedAt: number;
}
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
export type ResourceViewMode = 'list' | 'compact-list' | 'grid' | 'cards' | 'masonry' | 'gallery' | 'tiles' | 'table' | 'strip' | 'board';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface WorkspacePreferences {
  key: 'workspace';
  theme?: ThemeMode;
  sidebarCollapsed?: boolean;
  gridCols?: number;
  gridRows?: number;
  density: WorkspaceDensity;
  viewMode: ResourceViewMode;
  arrangeMode: boolean;
  resourceOrder: string[];
  canvasPositions: Record<string, { x: number; y: number }>;
  collectionLayouts: Record<string, {
    density: WorkspaceDensity;
    viewMode: ResourceViewMode;
  }>;
}
