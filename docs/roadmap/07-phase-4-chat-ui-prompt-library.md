# 07. Phase 4 - Chat UI & Prompt Library

**Thẻ Khái niệm liên quan:** `Phase 3-5: Core SaaS Features & Streaming`

**Mục tiêu:** Hoàn thiện toàn bộ luồng CRUD hội thoại lưu trong PostgreSQL, giao diện Chat 2 cột trên Next.js và thư viện Prompt Template tái sử dụng (dùng Mock AI response trước khi gắn API thật ở Phase 5).

---

## 1. Mở rộng Prisma Schema cho Hội thoại & Prompt

* **`Conversation`:** `id`, `workspaceId`, `userId`, `title`, `modelProvider` (`GEMINI` | `DEEPSEEK` | `CLAUDE`), `systemPrompt` (nullable), `updatedAt`.
* **`Message`:** `id`, `conversationId`, `role` (`USER` | `ASSISTANT` | `SYSTEM`), `content` (`Text`), `inputTokens` (`Int?`), `outputTokens` (`Int?`), `costUsd` (`Decimal?`), `createdAt`.
* **`PromptTemplate`:** `id`, `workspaceId`, `title`, `description`, `content` (chứa biến dạng `{{topic}}`, `{{language}}`), `defaultProvider`, `createdAt`.

---

## 2. Thực hành Step-by-Step

### Bước 1: Backend API quản lý Hội thoại & Mock Chat (`apps/api`)

* `GET /conversations` & `POST /conversations`: Liệt kê và tạo cuộc trò chuyện mới theo `workspaceId`.
* `GET /conversations/:id/messages`: Lấy lịch sử tin nhắn sắp xếp theo thời gian tăng dần.
* `POST /conversations/:id/messages` *(Bản Mock)*: Lưu tin nhắn `USER` vào DB, giả lập độ trễ 500ms, trả về tin nhắn `ASSISTANT` mẫu và lưu vào DB (tự động đặt `title` hội thoại theo 40 ký tự đầu của tin nhắn đầu tiên).

### Bước 2: Xây dựng Thư viện Prompt Template (`PromptLibraryModule`)

* CRUD API cho `PromptTemplate` theo `workspaceId` (kèm seed sẵn 3 mẫu hữu ích: *Code Reviewer*, *SQL Optimizer*, *Email Translator*).
* Viết hàm tiện ích trong `@ai-workspace/shared`: tự động trích xuất danh sách biến `{{variableName}}` bằng Regex `/\{\{(\w+)\}\}/g` và thay thế giá trị người dùng nhập trước khi gửi chat.

### Bước 3: Giao diện Chat Workspace 2 cột (`apps/web`)

* **Sidebar trái:** Nút `+ New Chat`, danh sách hội thoại của workspace, nút mở modal `Prompt Library` và thanh tiến trình `Quota Usage`.
* **Khung Chat chính:**
  * Thanh chọn Model trên cùng (`Gemini Flash`, `DeepSeek Chat`, `Claude Sonnet`).
  * Danh sách bong bóng chat hỗ trợ render **Markdown & Syntax Highlighting** cho block code.
  * Ô nhập liệu hỗ trợ `Enter` để gửi, `Shift + Enter` để xuống dòng, có nút chọn nhanh Prompt Template để điền biến động.

---

## 3. Definition of Done

* [ ] Tạo hội thoại, gửi tin nhắn, F5 tải lại trang vẫn giữ nguyên lịch sử từ PostgreSQL.
* [ ] Chọn Prompt Template có chứa `{{var}}` hiển thị form điền biến và chèn đúng vào khung chat.
* [ ] Giao diện responsive, hiển thị code block đẹp mắt và đã deploy bản cập nhật lên Vercel/Render.
