# ADR 001: Modular Monolith Architecture & pnpm Workspace

- **Status:** Accepted
- **Date:** 2026-12-09

## Context
Solo developer học và xây dựng dự án với quỹ thời gian 1 giờ/ngày, cần phát triển nền tảng AI Workspace SaaS hỗ trợ đa model (Gemini, DeepSeek, Claude) và triển khai bản chạy thật lên Cloud sớm nhất có thể.

## Decision
Sử dụng kiến trúc **Modular Monolith** trong một monorepo quản lý bằng **`pnpm` workspace**, gồm 3 phần cốt lõi: `apps/web` (Next.js App Router), `apps/api` (NestJS + Prisma) và `packages/shared` (TypeScript types/contracts dùng chung).

## Consequences & Trade-offs
- **Ưu điểm:** Tốc độ phát triển và refactor nhanh, chia sẻ kiểu dữ liệu trực tiếp qua `@ai-workspace/shared` không lệch contract, tiết kiệm dung lượng ổ cứng/tốc độ cài gói nhờ `pnpm`, chi phí vận hành Cloud giai đoạn MVP gần như bằng \$0.
- **Đánh đổi:** Không tách scale độc lập từng domain service nhỏ như Microservices; tuy nhiên việc chia module rõ ràng trong NestJS vẫn cho phép tách service dễ dàng khi quy mô người dùng tăng cao.
