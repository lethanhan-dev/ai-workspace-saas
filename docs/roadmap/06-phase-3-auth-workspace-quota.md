# 06. Phase 3 - Auth, Workspace & Quota

**Thẻ Khái niệm liên quan:** `Phase 3-5: Core SaaS Features & Streaming`

**Mục tiêu:** Xây dựng lõi kiến trúc SaaS đa người dùng (Multi-tenant): xác thực JWT an toàn, cô lập dữ liệu theo `workspaceId`, phân gói `FREE`/`PRO` và chặn vượt hạn mức token trước khi gọi LLM.

---

## 1. Thiết kế Prisma Schema Multi-Tenant (`apps/api/prisma/schema.prisma`)

Các bảng cốt lõi cần tạo và migrate:

* **`User`:** `id`, `email` (unique), `passwordHash`, `name`, `createdAt`.
* **`Workspace`:** `id`, `name`, `plan` (`FREE` | `PRO`), `monthlyTokenLimit` (ví dụ: `50_000` cho Free, `2_000_000` cho Pro), `usedTokensThisMonth` (mặc định `0`), `billingCycleStart`.
* **`WorkspaceMember`:** `id`, `userId`, `workspaceId`, `role` (`OWNER` | `MEMBER`), `@@unique([userId, workspaceId])`.
* **`RefreshToken`:** `id`, `userId`, `tokenHash`, `expiresAt`, `revokedAt`.

---

## 2. Thực hành Step-by-Step

### Bước 1: Authentication với Access Token + HttpOnly Refresh Cookie

* **Register (`POST /auth/register`):** Hash mật khẩu bằng `bcrypt`, tạo đồng thời `User` + 1 `Workspace` mặc định (`Personal Workspace`, gói `FREE`) + `WorkspaceMember` (`OWNER`) trong cùng một `prisma.$transaction`.
* **Login (`POST /auth/login`):** Trả về `accessToken` (JWT sống 15 phút) trong JSON body, và gắn `refreshToken` (sống 7 ngày) vào cookie `HttpOnly; Secure; SameSite=None` (để hoạt động xuyên domain giữa Vercel và Render qua HTTPS).
* **Refresh & Logout (`POST /auth/refresh`, `POST /auth/logout`):** Xoay vòng (rotate) refresh token và thu hồi token cũ trong DB.

### Bước 2: Xây dựng `WorkspaceGuard` & Decorator `@CurrentWorkspace()`

* Mọi API nghiệp vụ (chat, prompt, documents) đều nhận header `x-workspace-id` hoặc tham số `:workspaceId`.
* `WorkspaceGuard` kiểm tra `userId` từ JWT có tồn tại trong bảng `WorkspaceMember` của `workspaceId` đó không. Nếu không → trả về `403 Forbidden` (chống rò rỉ dữ liệu chéo giữa các user).

### Bước 3: Xây dựng `QuotaGuard` (Bảo vệ biên lợi nhuận API)

* Trước khi xử lý request gọi AI, `QuotaGuard` đọc `workspace.usedTokensThisMonth` và `workspace.monthlyTokenLimit`.
* Nếu `usedTokensThisMonth >= monthlyTokenLimit` → chặn ngay lập tức với HTTP `429 Too Many Requests` (kèm thông báo nâng cấp gói Pro), tuyệt đối không để request chạm tới LLM API.

### Bước 4: Cập nhật CORS & Deploy kiểm thử trên HTTPS

* Cấu hình `app.enableCors({ origin: process.env.FRONTEND_URL, credentials: true })` trong `apps/api/src/main.ts`.
* Dựng trang `/login`, `/register` và thanh hiển thị `% Quota đã dùng` trên `apps/web`, đẩy lên Vercel/Render để kiểm tra cookie hoạt động ổn định.

---

## 3. Definition of Done

* [ ] Đăng ký tài khoản mới tự động tạo Workspace gói `FREE` với hạn mức token rõ ràng.
* [ ] User A không thể truy cập dữ liệu của User B khi thử đổi `workspaceId` (`403 Forbidden`).
* [ ] Khi chỉnh `usedTokensThisMonth` chạm trần trong DB, API chat trả về `429` ngay lập tức.
