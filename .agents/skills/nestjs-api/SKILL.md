---
name: nestjs-api
description: >-
  Use this skill when creating, modifying, or debugging NestJS modules,
  controllers, services, DTOs, guards, or unit tests inside apps/api/**.
---

# NestJS Backend API Skill (`apps/api`)

## 1. Trigger & Scope

- **Target Scope:** `apps/api/**` (and shared API contracts in `packages/shared/**`).
- **When to Activate:** Creating or modifying NestJS modules, controllers, services, DTOs, authentication/quota guards, interceptors, or backend unit tests (`*.spec.ts`).
- **Out of Scope:** Frontend UI rendering (`apps/web/**`) or direct raw SQL migrations outside Prisma workflows.

## 2. Architecture & Patterns

- **Directory Layout Convention (`apps/api/src/<feature>/`):**
  ```text
  apps/api/src/<feature>/
  ├── dto/
  │   ├── create-<feature>.dto.ts
  │   └── update-<feature>.dto.ts
  ├── <feature>.controller.ts
  ├── <feature>.service.ts
  ├── <feature>.service.spec.ts
  └── <feature>.module.ts
  ```
- **Modular Monolith Alignment:**
  - Group features by domain module under `apps/api/src/<feature>/` (e.g., `health`, `auth`, `workspaces`, `chat`, `llm`).
  - Import cross-app interfaces, enums, and response contracts from `@ai-workspace/shared` so `apps/api` and `apps/web` stay type-synchronized.
- **Thin Controller, Rich Service:**
  - **Controllers (`*.controller.ts`):** Handle HTTP routing, status codes, decorators, guards, and DTO binding only. Never place business rules or Prisma queries inside controllers.
  - **Services (`*.service.ts`):** Encapsulate all domain logic, orchestration, external provider calls, and database access.
- **Database & Multi-Tenancy via Prisma DI:**
  - Inject `PrismaService` through NestJS Dependency Injection (`constructor(private readonly prisma: PrismaService)`).
  - Always scope workspace-owned queries by `workspaceId` to prevent cross-tenant data leaks, and wrap multi-step writes in `this.prisma.$transaction(...)`.
- **Streaming & AI Responses (Phase 5+):**
  - For Server-Sent Events (SSE) endpoints, set `X-Accel-Buffering: no` and `Cache-Control: no-cache` headers so reverse proxies do not buffer token streams.
- **Input & Output Validation:**
  - Validate every incoming `@Body()`, `@Query()`, and `@Param()` payload using DTO classes decorated with `class-validator` and `class-transformer` (backed by global `ValidationPipe` with `whitelist: true`).
  - Validate structured LLM/external outputs using `zod` schemas before persisting or returning data.
- **Error Handling:**
  - Throw explicit NestJS HTTP exceptions (`BadRequestException`, `UnauthorizedException`, `ForbiddenException`, `NotFoundException`) rather than generic `Error` objects.

## 3. Execution Checklist & Constraints

Follow this exact implementation order for every backend task:

1. **Shared Contracts & DTOs:** Check or update types in `packages/shared`, then define request/response DTOs (`dto/*.dto.ts`) with `class-validator` decorators.
2. **Service Layer:** Implement business logic and `PrismaService` queries in `*.service.ts` with explicit return types.
3. **Controller & Module Wiring:** Expose endpoints in `*.controller.ts`, apply required Guards, and register providers/exports in `*.module.ts`.
4. **Unit Tests:** Create or update `*.spec.ts` mocking `PrismaService` and external dependencies to cover happy paths and edge/error cases.
5. **Verification:** Summarize changed files and run `pnpm --filter api lint`, `pnpm --filter api typecheck` (or root `pnpm lint` / `pnpm typecheck`), and relevant unit tests.

### Hard Constraints
- **Strict TypeScript:** Never use `any` or `@ts-ignore`; use explicit interfaces, generics, or `unknown` with runtime narrowing.
- **Secrets Isolation:** Read secrets (`DATABASE_URL`, `JWT_SECRET`, LLM API keys) exclusively via `@nestjs/config` / `process.env` inside `apps/api`. Never hardcode credentials or leak secrets in responses/logs.
- **Scope Discipline:** Modify only files directly required by the requested feature or bugfix.

## 4. Model Escalation Rule

Pause execution, advise the user to switch from `DeepSeek-V4.1-Flash` to `DeepSeek-V4-Pro` (or an equivalent high-reasoning Pro model) before proceeding, and include a ready-to-copy English handoff prompt summarizing the current state, blockers, target files, and verification commands if:
- The service flow involves complex multi-table `prisma.$transaction` workflows, quota/concurrency race conditions, or distributed stream handling.
- The task requires redesigning module boundaries or cross-cutting Guard/Interceptor architecture across multiple modules.
- A build, type, or test failure persists after **2 consecutive fix attempts**.
