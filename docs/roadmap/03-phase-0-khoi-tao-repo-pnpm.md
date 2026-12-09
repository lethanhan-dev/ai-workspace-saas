# 03. Phase 0 - Khởi tạo Repo & pnpm

**Thẻ Khái niệm liên quan:** `Phase 0-2: Environment Setup & Foundation`

**Mục tiêu:** Dựng khung thư mục Modular Monolith cho dự án `ai-workspace-saas`, cấu hình `pnpm` workspace, Git và tạo commit đầu tiên. *(Đã hoàn thành trên repo local).*

---

## 1. Tại sao dùng Modular Monolith & `pnpm`?

* **Modular Monolith:** Gom `apps/web` (Next.js) và `apps/api` (NestJS) trong cùng 1 repo giúp chia sẻ kiểu dữ liệu qua `packages/shared`, dễ quản lý và deploy hơn Microservices ở giai đoạn MVP.
* **`pnpm` vs `npm`:** `pnpm` lưu thư viện 1 lần duy nhất trong global store rồi tạo hard-link/symlink vào dự án → cài siêu nhanh, tiết kiệm hàng GB ổ cứng và ngăn lỗi import nhầm thư viện ẩn (phantom dependencies).
* **Lệnh `pnpm` nhanh:** `pnpm i` (cài gói), `pnpm add <pkg>` (thêm thư viện), `pnpm --filter <workspace> <cmd>` (chạy lệnh cho từng package).

---

## 2. Cấu trúc thư mục đã khởi tạo trong Repo

```text
ai-workspace-saas/
├── .agents/
│   ├── rules/
│   └── skills/
├── .github/
├── .vscode/
├── apps/
│   ├── api/
│   └── web/
├── docs/
│   ├── adr/
│   └── roadmap/
├── infra/
│   └── docker/
├── packages/
│   └── shared/
├── .gitignore
├── package.json
├── pnpm-workspace.yaml
└── README.md
```
