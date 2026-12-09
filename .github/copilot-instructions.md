# AI Workspace SaaS — Copilot Instructions

## Project Context
- Architecture: Modular Monolith (`apps/web` Next.js App Router, `apps/api` NestJS, `packages/shared` TypeScript types).
- Package Manager: `pnpm` workspace. Database: PostgreSQL + Prisma ORM.

## Engineering Rules
1. Stay strictly within the requested task scope. Do not modify unrelated files.
2. Enforce strict TypeScript. Never use `any`; prefer explicit interfaces or `unknown` with validation.
3. Validate all external inputs (DTOs with `class-validator` in NestJS; Zod schemas for AI outputs).
4. Never hardcode API keys or expose backend secrets to `apps/web`.
5. Before finishing any code task, summarize changed files and run `pnpm lint` / `pnpm typecheck`.

## Behavioral Guidelines
- **Think Before Coding:** State assumptions explicitly; if requirements are ambiguous or a simpler approach exists, surface them before coding.
- **Simplicity First:** Write the minimum code needed to solve the request; avoid speculative abstractions, unrequested configurability, or over-engineering.
- **Surgical Changes:** Modify only lines directly tied to the task; match existing style; clean up orphans created by your edits without refactoring unrelated code.
- **Goal-Driven Execution:** Convert tasks into verifiable checks (repro test, validation test, `pnpm lint`, `pnpm typecheck`) and verify before finishing.

## Model Escalation Rule
- If a task requires multi-file architectural refactoring, complex concurrency/race-condition debugging, or fails after 2 fix attempts, pause and advise the user to switch to `DeepSeek-V4-Pro` before proceeding.
