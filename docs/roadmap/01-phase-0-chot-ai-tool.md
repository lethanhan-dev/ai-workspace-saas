# 01. Phase 0 - Chốt AI Tool & Tài khoản

**Thẻ Khái niệm liên quan:** `LLM API Integration & Multi-Provider Architecture` (chỉ cần mở thẻ này khi sang Phase 5).

## 1. Nguyên tắc tách bạch 2 lớp công cụ

* **Lớp 1 (AI giúp bạn CODE):** Công cụ cài trên máy hoặc chat trên web để lên kiến trúc, viết code, debug (ví dụ: GitHub Copilot, Gemini Pro, ChatGPT, Antigravity).
* **Lớp 2 (AI chạy BÊN TRONG App SaaS):** API Key gắn vào `.env` của backend NestJS (`apps/api`) để phục vụ người dùng cuối nhắn tin trên sản phẩm.
* **Lưu ý:** Gói *Gemini Pro* trên web thuộc Lớp 1, **không phải** API Key của Lớp 2.

---

## 2. Lớp 1: Bộ công cụ dùng để CODE (Tận dụng tối đa đồ đang có)

| Vai trò | Công cụ / Model | Tài khoản | Chi phí & Cách dùng |
| --- | --- | --- | --- |
| **IDE & Coding Agent chính** | **VS Code + GitHub Copilot** (Agent Mode) | GitHub hiện có | Dùng bản hiện có + gắn thêm DeepSeek API (BYOK) ở file `02`. |
| **Kiến trúc sư & Soạn Skills** | **Gemini Pro** | Google (đang có) | Thiết kế kiến trúc, viết `copilot-instructions.md`, `SKILL.md`, đọc ảnh UI. |
| **Reviewer độc lập** | **ChatGPT Free** | OpenAI miễn phí | Phản biện thiết kế, soát lỗi bảo mật, giải thích lỗi khó. |

* **Tạm cắt bỏ (chưa cài lúc này):** *Google Antigravity IDE*, *Claude Code*, và không đưa *Muse AI* vào luồng sửa code để tránh xung đột file và phân tán thời gian. *(Ghi chú cập nhật: Hiện tại đã chuyển sang thao tác trực tiếp trên Antigravity Desktop App).*

---

## 3. Lớp 2: Model & API Key chạy BÊN TRONG App (`apps/api`)

* **Phase 0 → Phase 4:** Chưa cần tạo thêm API trả phí, dùng dữ liệu giả lập (mock) ở Phase 4.
* **Phase 5 trở đi:** Gắn API Key vào `apps/api/.env` (tuyệt đối không lộ ở frontend `apps/web`):

| Model chạy trong app | Nền tảng lấy Key | Tiền tố Key | Ghi chú chi phí |
| --- | --- | --- | --- |
| **Gemini (Flash / Pro)** | Google AI Studio | `AIza...` | Dùng chung tài khoản Google hiện có, ưu tiên Free Tier để dev/test. |
| **DeepSeek** *(ưu tiên rẻ)* | DeepSeek Platform | `sk-...` | Pay-as-you-go, tương thích OpenAI SDK, giảm 50% giờ Off-Peak (sau 17:00 VN). |
| **Claude** *(tùy chọn)* | Anthropic Console | `sk-ant-...` | Nạp credit nhỏ ở Phase 5 để hoàn thiện tính năng chat đa model. |

---

## 4. Chốt lại: Toàn bộ MVP chỉ quản lý đúng 4 tài khoản

1. **GitHub:** Lưu repo `ai-workspace-saas` và chạy GitHub Copilot trong VS Code.
2. **Google:** Dùng Gemini Pro thiết kế/học + lấy Gemini API Key miễn phí ở Google AI Studio.
3. **ChatGPT Free:** Reviewer độc lập khi cần góc nhìn thứ hai.
4. **DeepSeek Platform:** Nạp \$5 dùng chung cho cả Coding Agent (Lớp 1) và Backend App (Lớp 2).
