import { Collection, Tag, VaultResource } from '../domain/types';
import { ResourceFactory } from '../domain/ResourceFactory';
import { VaultDatabase } from '../infrastructure/db/VaultDatabase';

export class SeedService {
  public static readonly SEED_KEY = 'vault_initial_seed';
  public static readonly SEED_VERSION = 1;

  constructor(private readonly db: VaultDatabase) {}

  public async seedIfEmpty(): Promise<void> {
    await this.db.transaction(
      'rw',
      this.db.resources,
      this.db.collections,
      this.db.tags,
      this.db.metadata,
      async () => {
        const existingMetadata = await this.db.metadata.get(SeedService.SEED_KEY);
        if (existingMetadata?.version === SeedService.SEED_VERSION) return;

        const [resourceCount, collectionCount] = await Promise.all([
          this.db.resources.count(),
          this.db.collections.count()
        ]);

        if (resourceCount > 0 || collectionCount > 0) {
          await this.db.metadata.put({
            key: SeedService.SEED_KEY,
            version: SeedService.SEED_VERSION,
            updatedAt: Date.now()
          });
          return;
        }

        const now = Date.now();
        const designId = 'seed_collection_design';
        const engineeringId = 'seed_collection_engineering';
        const readingId = 'seed_collection_reading';
        const collections: Collection[] = [
          { id: designId, name: 'Design System', icon: 'palette', color: '#6366F1', description: 'Màu sắc, UI/UX và tài liệu thiết kế', createdAt: now, updatedAt: now },
          { id: engineeringId, name: 'Engineering & Snippets', icon: 'code', color: '#06B6D4', description: 'Code snippets, cấu hình và tài liệu kỹ thuật', createdAt: now, updatedAt: now },
          { id: readingId, name: 'Đọc & Tham khảo', icon: 'bookmark', color: '#F59E0B', description: 'Bài viết, công cụ và ghi chú nhanh', createdAt: now, updatedAt: now }
        ];

        const resources: VaultResource[] = [
          this.withSeedId(ResourceFactory.create({
            type: 'color', title: 'Indigo Primary',
            description: 'Màu nhấn chính cho nút bấm và trạng thái active trong VAULT.',
            collectionId: designId, tags: ['brand', 'ui', 'primary'],
            isFavorite: true, isPinned: true, colorInput: '#6366F1'
          }), 'seed_resource_indigo'),
          this.withSeedId(ResourceFactory.create({
            type: 'color', title: 'Cyber Cyan Accent',
            description: 'Màu phụ cho badge trạng thái offline & PWA sync.',
            collectionId: designId, tags: ['accent', 'dark-mode'],
            isFavorite: false, colorInput: 'rgb(6, 182, 212)'
          }), 'seed_resource_cyan'),
          this.withSeedId(ResourceFactory.create({
            type: 'code', title: 'Dexie.js Transaction Pattern',
            description: 'Đảm bảo toàn vẹn dữ liệu khi ghi nhiều bảng cùng lúc trong IndexedDB.',
            collectionId: engineeringId, tags: ['typescript', 'dexie', 'indexeddb'],
            isFavorite: true, isPinned: true, language: 'typescript',
            code: `await db.transaction('rw', db.resources, db.tags, async () => {\n  await db.resources.put(resource);\n  await db.tags.bulkPut(tags);\n});`
          }), 'seed_resource_dexie'),
          this.withSeedId(ResourceFactory.create({
            type: 'link', title: 'Tailwind CSS Documentation',
            description: 'Tài liệu tra cứu utility classes và responsive breakpoints.',
            collectionId: engineeringId, tags: ['css', 'docs', 'frontend'],
            isFavorite: true, url: 'https://tailwindcss.com/docs'
          }), 'seed_resource_tailwind'),
          this.withSeedId(ResourceFactory.create({
            type: 'text', title: 'Checklist cài đặt PWA trên iPhone',
            description: 'Hướng dẫn thêm VAULT vào màn hình chính iOS để dùng như app native.',
            collectionId: readingId, tags: ['ios', 'pwa', 'checklist'],
            content: '1. Mở VAULT bằng Safari trên iPhone.\n2. Nhấn nút Chia sẻ (Share) ở thanh dưới.\n3. Chọn "Thêm vào MH chính" (Add to Home Screen).\n4. Mở từ biểu tượng ngoài màn hình chính để dùng toàn màn hình và offline.'
          }), 'seed_resource_pwa_checklist')
        ];

        const tagNames = new Set(resources.flatMap((resource) => resource.tags));
        const tags: Tag[] = [...tagNames].map((name) => ({ name, createdAt: now }));

        await this.db.collections.bulkPut(collections);
        await this.db.resources.bulkPut(resources);
        await this.db.tags.bulkPut(tags);
        await this.db.metadata.put({
          key: SeedService.SEED_KEY,
          version: SeedService.SEED_VERSION,
          updatedAt: now
        });
      }
    );
  }

  private withSeedId(resource: VaultResource, id: string): VaultResource {
    return { ...resource, id };
  }
}
