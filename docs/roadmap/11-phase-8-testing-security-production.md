# 11. Phase 8 - Testing, Security & Production

**Thẻ Khái niệm liên quan:** `Phase 6-8: Advanced AI Features & Deployment`

**Mục tiêu:** Gia cố toàn bộ ứng dụng `ai-workspace-saas` đạt chuẩn Production (Testing, AI Eval, Security, Docker Multi-stage, Observability) và hoàn thiện hồ sơ kỹ thuật để đưa vào Portfolio.

---

## 1. Checklist 5 Mảng Production Hardening

### Mảng 1: Testing & AI Evaluation (Tận dụng thế mạnh Jest >80% của bạn)

* **Unit & Integration Test (`apps/api` với Jest):** Viết test cho `AuthService`, `WorkspaceGuard`, `QuotaGuard` (đảm bảo chặn đúng khi vượt token) và `LlmRouterService` (mock provider trả về 429 để kiểm tra retry/fallback).
* **E2E Test (`apps/web` với Playwright):** Kịch bản tự động: Đăng ký → Tạo hội thoại → Gửi tin nhắn → Xác nhận nhận được phản hồi streaming trên giao diện.
* **AI Eval cơ bản:** Tạo bộ 10 câu hỏi mẫu (Golden Dataset) cho tính năng RAG và Structured Output để kiểm tra độ chính xác trích dẫn và tính hợp lệ của JSON Schema sau mỗi lần sửa prompt.

### Mảng 2: Security Hardening (Bảo mật Web & AI)

* **Rate Limiting:** Cài `@nestjs/throttler` giới hạn số request/phút theo `userId` và IP (đặc biệt siết chặt ở các route `/auth/*` và `/conversations/*/stream` để chống spam đốt tiền API).
* **Web Security:** Bật `helmet()`, cấu hình CORS chỉ cho phép đúng domain Vercel của `apps/web`, bật `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })` trên toàn cục.
* **Phòng thủ Prompt Injection:** Bọc dữ liệu người dùng và nội dung file upload trong thẻ phân tách rõ ràng (`<context>...</context>`, `<user_input>...</user_input>`), tuyệt đối không dùng output của LLM để nối chuỗi SQL hay thực thi lệnh hệ thống.

### Mảng 3: Đóng gói Docker Multi-Stage & CI/CD hoàn chỉnh

* Viết `Dockerfile` multi-stage cho `apps/api` (Stage `builder` dùng `pnpm` build TypeScript → Stage `runner` chỉ copy `dist/`, `node_modules` production, `prisma/` và chạy bằng user `node` non-root).
* Cập nhật `.github/workflows/ci.yml`: Chạy `pnpm lint` → `pnpm typecheck` → `pnpm test` → Build Docker image kiểm thử → Chạy `npx prisma migrate deploy` an toàn trước khi khởi động bản mới.

### Mảng 4: Observability (Logging, Monitoring & Cảnh báo)

* Tích hợp **Pino** (`nestjs-pino`) ghi log dạng JSON kèm `requestId` và `workspaceId`.
* Gắn **Sentry** (Free Tier) cho cả `apps/web` và `apps/api` để bắt ngoại lệ thời gian thực.
* Dùng **UptimeRobot** (miễn phí) ping endpoint `GET /health` mỗi 5 phút để giữ server Render luôn thức và cảnh báo ngay nếu sập.

### Mảng 5: Hoàn thiện Hồ sơ Architect cho Portfolio

* Vẽ **Architecture Diagram** tổng thể (dùng Mermaid ngay trong `README.md` hoặc Excalidraw) thể hiện rõ luồng: Next.js ↔ NestJS (`LlmRouter`, `QuotaGuard`, `AgentLoop`) ↔ PostgreSQL (`pgvector`) ↔ Gemini/DeepSeek/Claude.
* Tổng hợp các file `docs/adr/` đã viết từ Phase 1 vào `README.md` kèm ảnh chụp màn hình / video demo ngắn 60 giây.

---

## 2. Definition of Done

* [ ] `pnpm test` chạy xanh toàn bộ unit/integration/E2E tests.
* [ ] Bật đủ Rate Limit, Helmet, CORS chặt chẽ, Sentry và Uptime monitoring cho bản Production.
* [ ] `README.md` hoàn chỉnh chuẩn dự án thương mại, sẵn sàng gửi link cho nhà tuyển dụng và khách hàng Freelance.
