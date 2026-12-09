# 08. Phase 5 - Multi-LLM, SSE & JSON Output

**Thẻ Khái niệm liên quan:** `LLM API Integration & Multi-Provider Architecture` & `Prompt Engineering & Structured Outputs`

**Mục tiêu:** Thay thế Mock Chat bằng kết nối thật tới **Gemini** và **DeepSeek** (tùy chọn **Claude**), truyền chữ theo thời gian thực qua **SSE Streaming**, ghi sổ **Token/Cost Tracking** chính xác và ép chuẩn **JSON Schema + Zod**.

---

## 1. Cấu hình Biến Môi Trường Bảo Mật (`apps/api/.env`)

Chỉ lưu API Key ở server backend, tuyệt đối không gắn tiền tố `NEXT_PUBLIC_`:

```env
GEMINI_API_KEY="AIza..."
DEEPSEEK_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..." # Tùy chọn
```

---

## 2. Thực hành Step-by-Step

### Bước 1: Thiết kế `LlmRouterService` theo Strategy Pattern (`apps/api`)

* Định nghĩa interface chung `LlmProviderAdapter`:
  * `streamChat(messages, options): AsyncGenerator<StreamChunk>`
  * `generateStructured<T>(prompt, schema): Promise<{ data: T; usage: TokenUsage }>`
* Cài đặt 2 adapter chính:
  1. **GeminiAdapter:** Dùng `@google/genai` (gọi `gemini-2.5-flash` cho tốc độ nhanh/free tier).
  2. **DeepSeekAdapter:** Dùng SDK `openai` với `baseURL: 'https://api.deepseek.com'` (`deepseek-chat`), nhớ bật `stream_options: { include_usage: true }` để nhận thống kê token ở gói cuối.
* Xử lý lỗi thực tế: Bắt lỗi HTTP 429 (Rate Limit) hoặc timeout → áp dụng retry với exponential backoff hoặc tự động fallback sang model dự phòng.

### Bước 2: Xây dựng Endpoint SSE Streaming & Ghi nhận `UsageLog`

* Route `POST /conversations/:id/stream` thiết lập đúng bộ header chống buffering:

```typescript
res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
res.setHeader('Cache-Control', 'no-cache, no-transform');
res.setHeader('Connection', 'keep-alive');
res.setHeader('X-Accel-Buffering', 'no'); // Quan trọng khi deploy sau Nginx/Render
```

* Đẩy từng mảnh text: ``res.write(`data: ${JSON.stringify({ type: 'chunk', content })}\n\n`)``.
* Khi nhận chunk cuối chứa `usage` (`inputTokens`, `outputTokens`):
  1. Tính `costUsd` theo bảng đơn giá từng model lưu trong config.
  2. Chạy `prisma.$transaction`: lưu `Message` của AI + tạo bản ghi `UsageLog` + cộng dồn `usedTokensThisMonth` vào `Workspace`.
  3. Gửi `data: {"type":"done","usage":{...}}\n\n` và gọi `res.end()`.

### Bước 3: Đọc luồng SSE trên Next.js (`apps/web`)

* Không dùng `EventSource` (vì chỉ hỗ trợ GET). Dùng `fetch(..., { method: 'POST' })` kết hợp `response.body.getReader()` và `TextDecoder` để nối từng chunk vào state tin nhắn đang hiển thị mượt mà.

### Bước 4: Structured Outputs (JSON Schema + Zod) cho tính năng nâng cao

* Xây dựng endpoint tiện ích (ví dụ: `POST /ai/extract-tasks` hoặc tự động tóm tắt & gắn thẻ hội thoại):
  * Truyền `responseSchema` (JSON Schema) vào LLM API để ép model trả về đúng cấu trúc JSON.
  * Dùng thư viện **Zod** (`schema.safeParse(...)`) kiểm tra dữ liệu trả về ở tầng NestJS trước khi sử dụng hoặc lưu DB.

---

## 3. Definition of Done

* [ ] Chuyển đổi qua lại giữa Gemini và DeepSeek ngay trên giao diện chat, chữ chạy mượt theo thời gian thực (SSE) cả ở local lẫn link Render/Vercel.
* [ ] Bảng `UsageLog` và thanh Quota của Workspace cập nhật chính xác số token và chi phí USD sau mỗi lượt chat.
* [ ] Endpoint Structured Output trả về JSON chuẩn, vượt qua bước kiểm tra Zod 100%.
