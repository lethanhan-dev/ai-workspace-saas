# 12. Sau MVP - n8n & Freelance Portfolio

**Thẻ Khái niệm liên quan:** `n8n Workflow Automation` & `Freelance Portfolio & Marketplace Strategy`

**Thời điểm thực hiện:** Sau khi hoàn thành MVP của `ai-workspace-saas` (Phase 8).

---

## 1. Dự án Portfolio số 3: AI Lead Automation với n8n

**Bài toán thực tế hay gặp trên Upwork/Fiverr:** Doanh nghiệp nhận form đăng ký từ website nhưng nhân viên sales phải đọc thủ công từng lead, phân loại khách tiềm năng và nhập tay vào CRM/Google Sheets.

### Kiến trúc Workflow n8n (5 Node chính)

1. **Trigger (`Webhook` / `Form Trigger`):** Nhận JSON thông tin khách hàng (`name`, `email`, `company`, `message`, `budget`).
2. **AI Classifier (`AI Agent` / `Basic LLM Chain` với Structured Output Parser):**
   * Gọi Gemini Flash hoặc DeepSeek Chat phân tích nội dung yêu cầu.
   * Ép đầu ra JSON gồm: `leadScore` (1–10), `priority` (`HOT` | `WARM` | `COLD`), `serviceCategory` (`Web App` | `AI Chatbot` | `Automation`), `suggestedReply` (email phản hồi nháp).
3. **Router (`IF` / `Switch` Node):**
   * Nhánh `HOT` (`leadScore >= 8`): Gửi cảnh báo ngay lập tức qua **Telegram Bot** / **Slack** kèm tóm tắt và nút duyệt gửi email.
   * Nhánh `WARM` / `COLD`: Lưu vào hàng đợi xử lý định kỳ.
4. **Data Storage (`Google Sheets` / `PostgreSQL`):** Ghi log toàn bộ lead và kết quả phân loại AI vào bảng quản lý.
5. **Error Handling & Retry:** Bật *Retry On Fail* (3 lần, giãn cách 5s) ở node gọi LLM và cấu hình *Error Workflow* tự động nhắn Telegram cho admin nếu workflow gặp sự cố.

---

## 2. Đóng gói 3 Dự án Portfolio (Chuẩn hóa trước khi mở Profile)

Tổng hợp trọn bộ **3 dự án thực chiến** lên GitHub cá nhân và trang Portfolio:

1. **Dự án 1 — AI Workspace SaaS (`ai-workspace-saas`):** Multi-model chat (Gemini/DeepSeek/Claude), Multi-tenant Workspace, Quota & Cost Tracking, SSE Streaming, RAG (`pgvector`), AI Agent & Custom MCP Server.
2. **Dự án 2 — AI Knowledge Base Chatbot:** Tách gói hoặc bản demo chuyên sâu từ module RAG (hỗ trợ upload đa định dạng tài liệu doanh nghiệp, tìm kiếm ngữ nghĩa tốc độ cao và trích dẫn nguồn chính xác).
3. **Dự án 3 — AI Lead Automation Workflow (n8n):** Xuất file `.json` workflow kèm video demo 60 giây chạy từ lúc điền form → AI chấm điểm → lưu Google Sheets → báo Telegram.

---

## 3. Chiến lược Gigs & Đấu thầu trên Upwork / Fiverr (Mục tiêu 5–10 triệu VNĐ/tháng)

Tận dụng lợi thế **5 năm kinh nghiệm Angular/TypeScript/NestJS/Next.js** kết hợp năng lực **AI Integration** (rất ít freelancer AI có nền tảng Full-stack doanh nghiệp vững như bạn):

| Tên gói dịch vụ (Gig / Specialized Profile) | Khách hàng mục tiêu | Mức giá khởi điểm đề xuất |
| --- | --- | --- |
| **1. Integrate AI Chat / RAG Knowledge Base into Web App** | Startup, SaaS hoặc doanh nghiệp muốn nhúng chatbot dữ liệu nội bộ vào web React/Next.js/Angular. | \$150 – \$400 / dự án |
| **2. Build Custom AI Automation Workflow with n8n** | Chủ doanh nghiệp nhỏ, agency cần tự động hóa xử lý lead, email, nội dung bằng n8n + LLM. | \$100 – \$300 / workflow |
| **3. Custom MCP Server & AI Agent Integration** | Đội ngũ kỹ thuật muốn kết nối AI Agent (Claude/Copilot/Custom App) với API hoặc Database nội bộ. | \$200 – \$500 / dự án |

### Nguyên tắc gửi Proposal thắng thầu đầu tiên

* **Không gửi mẫu rập khuôn:** Đọc kỹ bài toán của khách, chỉ ra ngay 1 rủi ro kỹ thuật họ sẽ gặp (ví dụ: rò rỉ dữ liệu giữa các user, tốn tiền token nếu không giới hạn quota, hoặc AI bịa thông tin nếu thiếu RAG) và đính kèm link demo trực tiếp của dự án tương ứng trong portfolio.
* **Ưu tiên 2–3 job nhỏ đầu tiên (\$100–\$250):** Hoàn thành xuất sắc, giao đúng hạn để lấy đánh giá **5 sao** đầu tiên làm đòn bẩy tăng giá về sau.
