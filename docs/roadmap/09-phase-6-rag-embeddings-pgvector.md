# 09. Phase 6 - RAG, Embeddings & pgvector

**Thẻ Khái niệm liên quan:** `RAG & Vector Databases`

**Mục tiêu:** Cho phép người dùng upload tài liệu nội bộ (`.pdf`, `.md`, `.txt`) vào từng Workspace, tách đoạn (chunking), tạo vector embeddings lưu vào PostgreSQL `pgvector` và hỏi đáp có trích dẫn nguồn (Citations). *(Cũng là lõi kỹ thuật cho Dự án 2: AI Knowledge Base Chatbot).*

---

## 1. Kích hoạt `pgvector` & Thiết kế Schema (`apps/api/prisma/schema.prisma`)

1. Trên Supabase/Neon (hoặc Docker image `pgvector/pgvector:pg16`), bật extension:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

2. Thêm 2 bảng vào Prisma Schema (dùng kiểu `Unsupported("vector(1536)")` hoặc `vector(768)` tùy model embedding):
   * **`Document`:** `id`, `workspaceId`, `title`, `fileType`, `status` (`PROCESSING` | `READY` | `FAILED`), `chunkCount`, `createdAt`.
   * **`DocumentChunk`:** `id`, `documentId`, `workspaceId` *(bắt buộc để lọc multi-tenant)*, `chunkIndex`, `content` (`Text`), `embedding` (`Unsupported("vector(768)")`), `metadata` (`Json`).
3. Tạo HNSW Index bằng raw SQL migration để truy vấn vector nhanh:

```sql
CREATE INDEX ON "DocumentChunk" USING hnsw ("embedding" vector_cosine_ops);
```

---

## 2. Thực hành Step-by-Step

### Bước 1: Pipeline Ingestion (Upload → Extract → Chunking → Embedding)

* **Extract text:** Dùng `pdf-parse` cho file `.pdf`, đọc UTF-8 trực tiếp cho `.md` / `.txt` (giới hạn kích thước file, ví dụ tối đa 5MB cho gói Free).
* **Recursive Chunking + Overlap:** Chia văn bản thành các đoạn khoảng **500–800 ký tự**, gối đầu (**overlap 100–150 ký tự**) để không làm đứt gãy ngữ nghĩa ở ranh giới đoạn.
* **Tạo Embedding:** Gọi Gemini Embedding API (`text-embedding-004`, 768 chiều, miễn phí trên Google AI Studio) theo từng batch để tiết kiệm request.

### Bước 2: Truy vấn Ngữ nghĩa (Cosine Similarity Search) có cô lập Workspace

* Khi người dùng bật chế độ **"Chat with Docs"** và gửi câu hỏi:
  1. Tạo vector embedding cho câu hỏi người dùng.
  2. Truy vấn Top-K (K = 4) đoạn văn bản gần nhất qua Prisma `$queryRaw` — **luôn lọc `WHERE "workspaceId" = $workspaceId` trước** để tránh rò rỉ tài liệu giữa các workspace:

```sql
SELECT id, "documentId", content, 1 - (embedding <=> $1::vector) AS similarity
FROM "DocumentChunk"
WHERE "workspaceId" = $2
ORDER BY embedding <=> $1::vector
LIMIT 4;
```

### Bước 3: Augmented Prompt & Hiển thị Citations trên Next.js

* Ghép 4 đoạn tìm được vào System Prompt với quy tắc nghiêm ngặt: *"Chỉ trả lời dựa trên ngữ cảnh được cung cấp bên dưới và đính kèm mã trích dẫn `[1]`, `[2]`. Nếu tài liệu không đề cập, hãy nói rõ không tìm thấy thông tin."*
* Trên giao diện `apps/web`, hiển thị danh sách **Nguồn trích dẫn (Citations)** ngay bên dưới câu trả lời của AI để người dùng bấm vào đối chiếu.

---

## 3. Definition of Done

* [ ] Upload file PDF/Markdown thành công, trạng thái chuyển sang `READY` và sinh đủ bản ghi `DocumentChunk` có vector trong DB.
* [ ] Hỏi nội dung nằm trong tài liệu, AI trả lời đúng kèm số trích dẫn nguồn; hỏi ngoài tài liệu, AI không bịa đặt.
