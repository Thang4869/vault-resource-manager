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
