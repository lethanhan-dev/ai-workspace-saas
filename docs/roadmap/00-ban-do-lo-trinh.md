# 00. Bản đồ Lộ trình & Cách học (Thẻ Khái niệm ↔ Tài liệu Thực hành)

## 1. Nguyên tắc học 1 giờ/ngày (Không bao giờ bị ngợp)

* **9 Thẻ Khái niệm (Guided Modules):** Chỉ dùng để đọc hiểu nguyên lý & kiến trúc (10–15 phút *trước khi* bắt đầu một Phase mới).
* **13 Tài liệu Thực hành (`00` → `12`):** Là sổ tay gõ lệnh & code step-by-step cho dự án `ai-workspace-saas` (và 2 dự án portfolio phụ).
* **Quy tắc vàng:** Đang ở Phase nào chỉ mở đúng tài liệu của Phase đó. Sau khi lưu xong tất cả file, hãy bấm biểu tượng Sắp xếp (`A → Z`) ở góc trên tab Nguồn để danh sách xếp thẳng hàng từ `00` đến `12`.

---

## 2. Bảng đối chiếu 2 chiều: Tài liệu Thực hành ↔ Thẻ Khái niệm

| Tên File Thực Hành (Đọc từ trên xuống) | Giai đoạn | Thẻ Khái niệm đi kèm (Đọc trước 15p) | Mục tiêu hoàn thành (Definition of Done) |
| --- | --- | --- | --- |
| **[00. Bản đồ Lộ trình & Cách học](./00-ban-do-lo-trinh.md)** | Xuyên suốt | Tổng hợp cả 9 Thẻ | Tra cứu thứ tự làm & link liên kết. |
| **[01. Phase 0 - Chốt AI Tool & Tài khoản](./01-phase-0-chot-ai-tool.md)** | Chuẩn bị | *LLM API Integration* | Phân tách AI code (Lớp 1) vs API trong app (Lớp 2). |
| **[02. Phase 0 - Gắn DeepSeek vào VS Code](./02-phase-0-gan-deepseek-vscode.md)** | Chuẩn bị | *LLM API Integration* | Lấy key `sk-...` & gắn BYOK vào GitHub Copilot Chat. |
| **[03. Phase 0 - Khởi tạo Repo & pnpm](./03-phase-0-khoi-tao-repo-pnpm.md)** | Phase 0 | *Phase 0-2: Setup & Foundation* | Dựng khung Modular Monolith, Git, `pnpm` & commit đầu tiên. |
| **[04. Phase 1 - AI Rules, Skills & MCP](./04-phase-1-ai-rules-skills-mcp.md)** | Phase 1 | *Phase 0-2: Setup & Foundation* | Viết `copilot-instructions.md`, 2 Skill lõi, ADR & Context7 MCP. |
| **[05. Phase 2 - Dựng khung App & Deploy sớm](./05-phase-2-dung-khung-app-deploy.md)** | Phase 2 | *Phase 0-2: Setup & Foundation* | Dựng Next.js, NestJS, Prisma, `/health` & deploy Walking Skeleton. |
| **[06. Phase 3 - Auth, Workspace & Quota](./06-phase-3-auth-workspace-quota.md)** | Phase 3 | *Phase 3-5: Core SaaS & Streaming* | Schema multi-tenant, JWT + Refresh Cookie, Workspace & Quota Guard. |
| **[07. Phase 4 - Chat UI & Prompt Library](./07-phase-4-chat-ui-prompt-library.md)** | Phase 4 | *Phase 3-5: Core SaaS & Streaming* | Lưu lịch sử chat DB, giao diện 2 cột & Prompt Template biến `{{...}}`. |
| **[08. Phase 5 - Multi-LLM, SSE & JSON Output](./08-phase-5-multi-llm-sse-json.md)** | Phase 5 | *LLM API* + *Prompt Engineering* | `LlmRouterService` (Gemini/DeepSeek/Claude), SSE Streaming & `UsageLog`. |
| **[09. Phase 6 - RAG, Embeddings & pgvector](./09-phase-6-rag-embeddings-pgvector.md)** | Phase 6 | *RAG & Vector Databases* | Upload PDF/MD, chunking, embedding, cosine search & Citations. |
| **[10. Phase 7 - AI Agent & Custom MCP](./10-phase-7-ai-agent-custom-mcp.md)** | Phase 7 | *AI Agents & MCP* | Tool Calling, Agent Loop (`MAX_ITERATIONS`) & Custom MCP Server. |
| **[11. Phase 8 - Testing, Security & Production](./11-phase-8-testing-security-production.md)** | Phase 8 | *Phase 6-8: Advanced & Deploy* | Jest/Playwright, Rate limit, Multi-stage Docker, Logging & Portfolio. |
| **[12. Sau MVP - n8n & Freelance Portfolio](./12-sau-mvp-n8n-freelance-portfolio.md)** | Tháng 4–6 | *n8n* + *Freelance Strategy* | Dự án 3 (n8n AI Lead Automation) & đóng gói 3 dự án lên Upwork/Fiverr. |

---

## 3. Bộ nguyên tắc vàng khi giao việc cho AI Agent

1. Không yêu cầu AI code toàn bộ dự án bằng một prompt; chia nhỏ từng feature (1 micro-task = 1 buổi 60 phút).
2. Luôn đọc hiểu code được tạo ra và kiểm tra `git diff` trước khi chấp nhận.
3. Chạy `pnpm lint`, `pnpm typecheck`, `pnpm test` trước khi `git commit`.
4. Không để nhiều AI Agent chỉnh sửa cùng một file đồng thời.
