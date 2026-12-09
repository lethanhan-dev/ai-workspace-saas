# 05. Phase 2 - Dựng khung App & Deploy sớm

**Thẻ Khái niệm liên quan:** `Phase 0-2: Environment Setup & Foundation`

**Mục tiêu:** Khởi tạo `apps/web` (Next.js), `apps/api` (NestJS + Prisma), `packages/shared`, PostgreSQL Docker, endpoint `GET /health` và **deploy bản Walking Skeleton lên Internet ngay từ Phase 2**.

---

## 1. Kiến trúc Deploy sớm (Chi phí khởi điểm \$0)

| Thành phần | Nền tảng đề xuất | Chi phí | Vai trò |
| --- | --- | --- | --- |
| **Frontend (`apps/web`)** | **Vercel** | Free Tier | Chạy Next.js App Router, tự tạo Preview URL cho mỗi PR, sẵn SSL. |
| **Backend (`apps/api`)** | **Render** (hoặc Railway) | Free Tier (~\$5 nếu không sleep) | Chạy NestJS API, giữ kín biến môi trường `.env`. |
| **Database (PostgreSQL)** | **Supabase** (hoặc Neon) | Free Tier | Có sẵn extension `pgvector` cho Phase 6 (RAG) mà không phải tự quản trị DB. |
| **CI Pipeline** | **GitHub Actions** | Free | Tự chạy `pnpm lint`, `pnpm typecheck`, `pnpm build` mỗi khi push/PR. |

---

## 2. Thực hành Step-by-Step

### Bước 1: Dựng 3 package trong Monorepo

1. **`packages/shared`:** Khởi tạo `package.json` với `"name": "@ai-workspace/shared"`, xuất file `src/index.ts` chứa interface `HealthCheckResponse` và các enum cơ bản (`PlanType`, `AiProvider`).
2. **`apps/api` (NestJS + Prisma):**

```bash
pnpm dlx @nestjs/cli new apps/api --package-manager pnpm --skip-git
cd apps/api && pnpm add @prisma/client && pnpm add -D prisma && pnpm dlx prisma init
```

Tạo `HealthModule` với endpoint `GET /health` thực hiện `SELECT 1` qua Prisma để chứng minh API kết nối được PostgreSQL thật.

3. **`apps/web` (Next.js):**

```bash
pnpm dlx create-next-app@latest apps/web --typescript --tailwind --eslint --app --src-dir --use-pnpm
```

Tạo trang chủ đơn giản gọi `GET /health` từ backend và hiển thị trạng thái kết nối.

### Bước 2: Chạy PostgreSQL Local bằng Docker Compose

Tạo `infra/docker/docker-compose.yml` dùng image `pgvector/pgvector:pg16` (chuẩn bị sẵn cho Phase 6), mở cổng `5432:5432`, gắn volume bền vững và cấu hình `DATABASE_URL` trong `apps/api/.env`.

### Bước 3: Thiết lập GitHub Actions CI cơ bản

Tạo `.github/workflows/ci.yml` chạy tự động trên `push` và `pull_request` vào `main`:

* Cài `pnpm` & Node 20 → `pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm typecheck` → `pnpm build`.

### Bước 4: Deploy Walking Skeleton lên Cloud

1. Tạo project trên **Supabase/Neon** → copy `DATABASE_URL` (connection pooling + direct URL).
2. Tạo Web Service trên **Render** trỏ tới `apps/api`, nạp `DATABASE_URL`, chạy `npx prisma migrate deploy && node dist/main`.
3. Import repo lên **Vercel**, chọn Root Directory là `apps/web`, nạp `NEXT_PUBLIC_API_URL` trỏ tới URL của Render.

---

## 3. Definition of Done

* [ ] Local chạy mượt cả `apps/web`, `apps/api` và PostgreSQL Docker.
* [ ] GitHub Actions CI báo xanh (`lint`, `typecheck`, `build`).
* [ ] Truy cập được link Vercel thật và thấy trạng thái DB: `connected` trả về từ Render + Supabase.
