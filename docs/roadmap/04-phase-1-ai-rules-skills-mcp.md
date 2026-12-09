# 04. Phase 1 - AI Rules, Skills & MCP

**Thẻ Khái niệm liên quan:** `Phase 0-2: Environment Setup & Foundation`

**Mục tiêu:** Thiết lập bộ quy tắc chung (`.github/copilot-instructions.md`), 2 Agent Skills cốt lõi (`nestjs-api`, `nextjs-frontend`), ghi chép quyết định kiến trúc đầu tiên (`docs/adr/`) và kết nối **Context7 MCP**.

---

## 1. Phân biệt 3 lớp cấu hình cho AI Agent

* **Instructions (`.github/copilot-instructions.md` / `.agents/rules/`):** Quy tắc toàn cục áp dụng cho mọi file trong repo (tech stack, TypeScript strict, scope, quy tắc nâng cấp model, commit).
* **Skills (`.agents/skills/*/SKILL.md`):** Quy trình chuyên sâu cho từng mảng kỹ thuật (chỉ gọi khi làm đúng mảng đó để tiết kiệm token).
* **MCP (`.vscode/mcp.json`):** Giao thức nối AI Agent với công cụ bên ngoài (ở Phase 1 chỉ cài **Context7** để tra docs mới nhất của Next.js, NestJS, Prisma).

---

## 2. Thực hành Step-by-Step (60 phút)

### Bước 1: Tạo `.github/copilot-instructions.md` (15 phút)

Tạo file `.github/copilot-instructions.md` với nội dung chuẩn sau (đã tích hợp sẵn **Model Escalation Rule** để Agent tự nhắc bạn chuyển sang `DeepSeek-V4-Pro` khi gặp bài toán phức tạp hoặc sửa 2 lần chưa dứt điểm):

```markdown
# AI Workspace SaaS — Copilot Instructions

## Project Context
- Architecture: Modular Monolith (`apps/web` Next.js App Router, `apps/api` NestJS, `packages/shared` TypeScript types).
- Package Manager: `pnpm` workspace. Database: PostgreSQL + Prisma ORM.

## Engineering Rules
1. Stay strictly within the requested task scope. Do not modify unrelated files.
2. Enforce strict TypeScript. Never use `any`; prefer explicit interfaces or `unknown` with validation.
3. Validate all external inputs (DTOs with `class-validator` in NestJS; Zod schemas for AI outputs).
4. Never hardcode API keys or expose backend secrets to `apps/web`.
5. Before finishing any code task, summarize changed files and run `pnpm lint` / `pnpm typecheck`.

## Model Escalation Rule
- If a task requires multi-file architectural refactoring, complex concurrency/race-condition debugging, or fails after 2 fix attempts, pause and advise the user to switch to `DeepSeek-V4-Pro` before proceeding.
```

### Bước 2: Tạo 2 Agent Skills nền tảng (20 phút)

1. **Tạo `.agents/skills/nestjs-api/SKILL.md`:**
   * **Trigger:** Dùng khi tạo hoặc sửa module, controller, service, DTO, guard trong `apps/api`.
   * **Pattern:** Tách mỏng Controller (chỉ nhận request/gọi service), dồn business logic vào Service, dùng `PrismaService` qua Dependency Injection, bắt buộc có DTO validation.
   * **Checklist:** Tạo DTO → Service → Controller → Unit Test (`*.spec.ts`).
   * **Escalation:** Nếu luồng Service liên quan giao dịch phức tạp nhiều bảng, race condition hoặc thiết kế lại kiến trúc module, dừng lại và gợi ý chuyển sang `DeepSeek-V4-Pro`.
2. **Tạo `.agents/skills/nextjs-frontend/SKILL.md`:**
   * **Trigger:** Dùng khi tạo trang, layout, hook hoặc UI component trong `apps/web`.
   * **Pattern:** Ưu tiên React Server Components (RSC), chỉ thêm `'use client'` khi cần state/event/SSE stream; dùng Tailwind CSS và shared types từ `@ai-workspace/shared`.
   * **Escalation:** Nếu luồng client xử lý SSE streaming phức tạp hoặc đồng bộ state đa tầng gặp lỗi lặp lại 2 lần, dừng lại và gợi ý chuyển sang `DeepSeek-V4-Pro`.

### Bước 3: Viết ADR đầu tiên để rèn tư duy Architect (10 phút)

Tạo file `docs/adr/001-modular-monolith-and-pnpm.md` (10–15 dòng):

* **Bối cảnh:** Solo developer học 1 giờ/ngày, cần xây dựng SaaS đa model và triển khai sớm.
* **Lựa chọn:** Modular Monolith (`apps/web`, `apps/api`, `packages/shared`) quản lý bằng `pnpm`.
* **Đánh đổi (Trade-off):** Không tách scale độc lập từng service như Microservices, đổi lại tốc độ phát triển nhanh, chia sẻ type trực tiếp và chi phí vận hành cloud gần như bằng 0.

### Bước 4: Cấu hình Context7 MCP trong VS Code (15 phút)

Tạo file `.vscode/mcp.json`:

```json
{
  "servers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}
```

Mở Copilot Chat (Agent Mode) và gõ thử: *"Dùng context7 kiểm tra cách cấu hình PrismaService mới nhất trong NestJS."*

---

## 3. Bản đồ Skills Dự án & Lưu ý Săn/Review từ Repo Cộng đồng

### A. Danh sách đầy đủ các Skills theo lộ trình dự án (`.agents/skills/`)

| Tên Skill | Giai đoạn dùng | Nguồn & Từ khóa tìm trên GitHub | Trọng tâm cần giữ khi Review |
| --- | --- | --- | --- |
| **nestjs-api** | **Phase 1–2** *(Ưu tiên 1)* | `github/awesome-copilot`, `VoltAgent/awesome-agent-skills` (`nestjs`, `backend-api`) | Tách mỏng Controller, logic nằm ở Service, `class-validator` DTO, DI chuẩn NestJS. |
| **nextjs-frontend** | **Phase 1–2** *(Ưu tiên 1)* | `vercel-labs/agent-skills` (`next-best-practices`, `react-best-practices`) | Ưu tiên React Server Components (RSC), chỉ dùng `'use client'` khi có state/SSE, Tailwind CSS. |
| **prisma-database** | **Phase 2–3** | `github/awesome-copilot`, `VoltAgent` (`prisma`, `postgres`) | Schema multi-tenant (`workspaceId`), `prisma.$transaction`, tránh N+1 query, migration an toàn. |
| **systematic-debugging** | **Phase 2+** | `obra/superpowers` (`systematic-debugging`) | Quy trình tái hiện lỗi → khoanh vùng root cause → sửa → chạy test (tránh Agent sửa mò). |
| **llm-integration** | **Phase 5–6** | `anthropics/skills`, `VoltAgent` (`llm`, `rag`, `ai-sdk`) | Strategy Pattern (`LlmRouter`), SSE streaming (`X-Accel-Buffering: no`), Zod schema, `pgvector` lọc `workspaceId`. |
| **mcp-builder** | **Phase 7** | `anthropics/skills` (`mcp-builder`) | Cấu trúc `@modelcontextprotocol/sdk`, khai báo input schema bằng Zod, rào chắn `MAX_ITERATIONS`. |
| **webapp-testing** | **Phase 8** | `anthropics/skills` (`webapp-testing`), `obra/superpowers` (`test-driven-development`) | Jest unit/integration test cho NestJS Service/Guard + Playwright E2E test cho luồng chat. |

### B. Lưu ý bảo mật & Quy chuẩn 4 phần khi Review Skill tải về

1. **Kiểm duyệt bảo mật 30 giây trước khi copy:**
   * Chỉ lấy các file markdown hướng dẫn (`SKILL.md`, `references/*.md`), **không** chạy mù quáng các script `.sh` / `.py` đi kèm nếu chưa đọc kỹ từng dòng.
   * Kiểm tra xem trong nội dung prompt của skill có chứa link ngoài lạ hay lệnh `curl | bash` ẩn nào không.
   * Không cài ồ ạt: chỉ tạo/cài đúng skill phục vụ Phase hiện tại (Phase 1–2 chỉ cần `nestjs-api`, `nextjs-frontend`, và có thể thêm `systematic-debugging`).
2. **Khung chuẩn hóa 60–120 dòng cho mỗi file `SKILL.md`:**
   * **Frontmatter / Trigger:** Khai báo rõ phạm vi thư mục kích hoạt (ví dụ: `apps/api/**` hoặc `apps/web/**`).
   * **Architecture & Patterns:** Ánh xạ vào đúng cấu trúc Modular Monolith và shared types `@ai-workspace/shared`.
   * **Execution Checklist & Constraints:** Cấm `any`, validate input, không lộ secret/API key, chạy `pnpm lint` & `pnpm typecheck` trước khi kết thúc.
   * **Model Escalation Rule:** Nhắc chuyển từ `DeepSeek-V4.1-Flash` sang `DeepSeek-V4-Pro` khi gặp luồng phức tạp hoặc sửa 2 lần chưa dứt điểm.

---

## 4. Definition of Done

* [ ] Có `.github/copilot-instructions.md` (đã kèm **Model Escalation Rule**) và IDE tự nhận diện khi chat.
* [ ] Có đủ 2 file `SKILL.md` cốt lõi trong `.agents/skills/nestjs-api/` và `.agents/skills/nextjs-frontend/` (đã chuẩn hóa theo khung 4 phần).
* [ ] Có `docs/adr/001-modular-monolith-and-pnpm.md`.
* [ ] Context7 MCP chạy thành công và commit sạch lên Git.
