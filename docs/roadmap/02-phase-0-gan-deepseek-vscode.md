# 02. Phase 0 - Gắn DeepSeek vào VS Code

**Thẻ Khái niệm liên quan:** `LLM API Integration & Multi-Provider Architecture`

**Mục tiêu:** Gắn DeepSeek API vào GitHub Copilot Chat (chế độ BYOK) để chạy Agent Mode giá rẻ (tiết kiệm 3–10 lần so với Claude API, hưởng giá Off-Peak giảm 50% khi bạn code sau 17:00 giờ Việt Nam hoặc cuối tuần).

---

## Bước 1: Đăng ký & Tạo API Key trên DeepSeek (5 phút)

1. Truy cập [platform.deepseek.com](https://platform.deepseek.com) và đăng nhập bằng Google hoặc Email.
2. Vào mục **Top up (Billing)** → nạp mức tối thiểu \$5 (đủ dùng 1–2 tháng với tần suất code 1 giờ/ngày).
3. Vào mục **API keys** → bấm **Create new API key** → đặt tên `vscode-copilot-agent`.
4. Copy ngay chuỗi key dạng `sk-...` và lưu vào trình quản lý mật khẩu (hệ thống không hiển thị lại lần thứ hai).

---

## Bước 2: Bật các cài đặt bắt buộc trong VS Code (3 phút)

1. Đảm bảo đã cài và cập nhật 2 extension: **GitHub Copilot** và **GitHub Copilot Chat**.
2. Mở VS Code Settings (`Ctrl + ,` hoặc `Cmd + ,`), tìm và bật `True` cho 3 mục sau:
   * `chat.agent.enabled`: `True` (kích hoạt chế độ Agent tự đọc/sửa nhiều file).
   * `github.copilot.chat.codeGeneration.useInstructionFiles`: `True` (tự đọc `.github/copilot-instructions.md`).
   * `chat.mcp.enabled`: `True` (sẵn sàng cho MCP ở Phase 1).

---

## Bước 3: Gắn DeepSeek Key vào GitHub Copilot Chat (BYOK) (5 phút)

1. Mở khung Copilot Chat trong VS Code (`Ctrl + Alt + I` hoặc `Ctrl + Cmd + I`).
2. Bấm vào menu chọn tên Model ở góc dưới khung chat → chọn **Manage Models...**.
3. Chọn nhà cung cấp **DeepSeek** (nếu bản VS Code chưa hiện sẵn mục DeepSeek, chọn **OpenAI Compatible** và nhập Base URL: `https://api.deepseek.com`).
4. Dán chuỗi API Key `sk-...` đã tạo ở Bước 1 và nhấn `Enter` để lưu.
5. Quay lại danh sách model, tích chọn hiển thị 2 model:
   * `deepseek-chat` (Dùng cho 90% tác vụ Agent Mode: tạo module, viết API, test, sửa lỗi).
   * `deepseek-reasoner` (Chỉ bật khi cần suy luận/debug kiến trúc phức tạp).

---

## Bước 4: Kiểm tra hoạt động (2 phút)

1. Ở góc dưới khung Copilot Chat, chuyển chế độ từ **Ask** sang **Agent**, chọn model `deepseek-chat`.
2. Gửi prompt kiểm tra:
   > "Hãy kiểm tra cấu trúc thư mục hiện tại của workspace này và liệt kê ngắn gọn các file đang có. Không chỉnh sửa file nào."
3. Nếu Agent quét thư mục và trả lời trơn tru nghĩa là bạn đã cấu hình thành công.

---

## Lưu ý vận hành & Bảo mật

* **Phạm vi BYOK:** Key DeepSeek áp dụng cho Chat và Agent Mode; phần gợi ý code mờ tự động khi gõ phím (inline completion) vẫn dùng hạn mức mặc định của GitHub Copilot.
* **Xử lý ảnh UI:** DeepSeek chỉ nhận văn bản (text-only). Khi cần chuyển ảnh giao diện thành code Next.js, hãy gửi ảnh cho Gemini Pro mô tả chi tiết rồi đưa mô tả đó cho DeepSeek code.
* **Tách key ở Phase 5:** Khi code backend NestJS ở Phase 5, nên tạo thêm 1 API key riêng (`ai-workspace-saas-dev`) trên DeepSeek Platform để tách bạch chi phí học/code với chi phí chạy app.
