# VAULT – Personal Resource Manager

Ứng dụng quản lý tài nguyên cá nhân **local-first, offline-ready** dành cho **iPhone (iOS Safari PWA)** và **Windows (Desktop Browser / PWA)**.

## Công nghệ
- **Frontend**: TypeScript, React 18, Vite, Tailwind CSS, Lucide Icons
- **Local Storage**: Dexie.js (IndexedDB) — không cần tài khoản hay backend
- **PWA**: `vite-plugin-pwa` + Service Worker + Web App Manifest
- **Testing**: Vitest + `fake-indexeddb`

## Kiến trúc & Nguyên lý kỹ thuật
- **Domain (`src/domain/`)**: `types.ts`, `errors.ts` (`VaultError` hierarchy), `ResourceFactory.ts` (Factory Pattern).
- **Validators & Utils (`src/validators/`, `src/utils/`)**: `ResourceValidator`, `BackupValidator`, `ColorUtils` (HEX/RGB/HSL + WCAG contrast), `ChecksumUtils` (FNV-1a).
- **Infrastructure (`src/infrastructure/db/`)**: `IRepository` (DIP), `VaultDatabase` (Dexie), `DexieRepositories` (xử lý lỗi & `QuotaExceededError`).
- **Services (`src/services/`)**: `ResourceService`, `CollectionService`, `BackupService` (snapshot bảo vệ trước khi restore), `SeedService`, `ServiceContainer`.

## Cài đặt & Chạy
```bash
npm install
npm run dev       # Chạy mã nguồn trực tiếp tại http://localhost:5173
npm run preview   # Build mã nguồn mới nhất rồi phục vụ bản production tại http://localhost:4173
npm test          # Chạy kiểm thử Vitest
```

`npm run dev` và `npm run preview` dùng hai máy chủ riêng. Preview tự build trước khi chạy để không phục vụ `dist` cũ. Hai lệnh giữ cố định cổng 5173/4173 và báo lỗi nếu cổng đang bận, thay vì tự chuyển sang một URL khác.

## Cài đặt PWA trên iPhone & Windows
- **iPhone (Safari)**: Mở URL ứng dụng → nhấn nút **Chia sẻ (Share)** → **Thêm vào MH chính (Add to Home Screen)**.
- **Windows (Edge / Chrome)**: Nhấn biểu tượng **Install VAULT** ở thanh địa chỉ trình duyệt để chạy như ứng dụng desktop độc lập.
