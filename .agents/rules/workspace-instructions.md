---
trigger: always_on
description: Global workspace engineering rules, Modular Monolith context, and Model Escalation Rule for AI Workspace SaaS.
---

# AI Workspace SaaS — Workspace Rules

## Project Context
- Architecture: Modular Monolith (`apps/web` Next.js App Router, `apps/api` NestJS, `packages/shared` TypeScript types).
- Package Manager: `pnpm` workspace. Database: PostgreSQL + Prisma ORM.

## Engineering Rules
1. Stay strictly within the requested task scope. Do not modify unrelated files.
2. Enforce strict TypeScript. Never use `any`; prefer explicit interfaces or `unknown` with validation.
3. Validate all external inputs (DTOs with `class-validator` in NestJS; Zod schemas for AI outputs).
4. Never hardcode API keys or expose backend secrets to `apps/web`.
5. Before finishing any code task, summarize changed files and run `pnpm lint` / `pnpm typecheck`.

## Model Escalation Rule
- If a task requires multi-file architectural refactoring, complex concurrency/race-condition debugging, or fails after 2 fix attempts, pause and advise the user to switch to `DeepSeek-V4-Pro` (or a high-reasoning Pro model) before proceeding, and include a ready-to-copy English handoff prompt summarizing the current state, blockers, target files, and verification steps.
