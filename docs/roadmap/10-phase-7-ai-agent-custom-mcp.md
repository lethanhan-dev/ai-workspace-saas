# 10. Phase 7 - AI Agent & Custom MCP

**Thẻ Khái niệm liên quan:** `AI Agents & Model Context Protocol (MCP)`

**Mục tiêu:** Nâng cấp chatbot từ chỉ trả lời văn bản sang **AI Agent** biết tự gọi công cụ (Function/Tool Calling) để tra cứu dữ liệu thật trong hệ thống, và tự viết một **Custom MCP Server** chuẩn hóa.

---

## 1. Phân biệt Function Calling vs MCP

* **Function Calling (Tool Calling):** Khả năng của model (Gemini/DeepSeek/Claude) trả về yêu cầu gọi một hàm JSON thay vì text; backend NestJS thực thi hàm đó và trả kết quả lại cho model.
* **MCP (Model Context Protocol):** Chuẩn giao tiếp mở (JSON-RPC) đóng gói các Tools và Resources thành một server độc lập, giúp mọi AI Client (VS Code Copilot, Claude Desktop, Antigravity, hoặc chính backend NestJS của bạn) kết nối và dùng chung công cụ mà không phải viết lại integration.

---

## 2. Thực hành Step-by-Step

### Bước 1: Xây dựng Agent Loop với Tool Calling trong NestJS (`apps/api`)

1. Khai báo **2 Tool thực tế** cho trợ lý trong workspace:
   * `get_workspace_usage`: Truy vấn bảng `Workspace` và `UsageLog` để báo cáo chính xác số token đã dùng, hạn mức còn lại và chi phí tháng này.
   * `search_workspace_docs`: Gọi lại hàm tìm kiếm vector `pgvector` của Phase 6 khi câu hỏi cần tra cứu tài liệu nội bộ.
2. Cài đặt **Vòng lặp Agent (Agent Loop)** an toàn:
   * Gửi danh sách `tools` kèm tin nhắn tới `LlmRouterService`.
   * Nếu model trả về `tool_calls`: thực thi hàm tương ứng (luôn truyền kèm `workspaceId` từ JWT guard, tuyệt đối không để model tự bịa `workspaceId`), đính kèm kết quả `role: 'tool'` vào lịch sử và gọi tiếp LLM.
   * **Rào chắn an toàn bắt buộc:** Đặt `MAX_ITERATIONS = 5` và timeout cho mỗi tool call để chặn vòng lặp vô tận làm cháy credit API.

### Bước 2: Tự code một Custom MCP Server (`packages/mcp-server` hoặc repo riêng)

* Dùng SDK chính thức `@modelcontextprotocol/sdk` + `zod` (giao tiếp qua `StdioServerTransport` hoặc Streamable HTTP).
* Đóng gói 2 tool hữu ích (ví dụ: `query_dev_schema` đọc cấu trúc bảng PostgreSQL ở chế độ `READ ONLY`, hoặc `search_prompt_templates` tra cứu kho prompt của workspace).
* Khai báo server này vào `.vscode/mcp.json` và gọi thử trực tiếp từ AI Agent trong IDE.

---

## 3. Definition of Done

* [ ] Chat hỏi *"Tháng này workspace của tôi đã dùng hết bao nhiêu token và tốn bao nhiêu tiền?"* → Agent tự gọi `get_workspace_usage` và trả lời đúng số liệu thật từ PostgreSQL.
* [ ] Custom MCP Server kết nối thành công vào `.vscode/mcp.json` và chạy được tool qua IDE Chat.
