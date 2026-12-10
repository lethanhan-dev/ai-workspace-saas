---
name: nextjs-frontend
description: >-
  Use this skill when creating, modifying, or styling Next.js App Router pages,
  layouts, hooks, SSE stream handlers, or UI components inside apps/web/**.
---

# Next.js App Router Frontend Skill (`apps/web`)

## 1. Trigger & Scope

- **Target Scope:** `apps/web/**` (consuming shared contracts from `packages/shared/**`).
- **When to Activate:** Creating or updating Next.js App Router pages (`page.tsx`), layouts (`layout.tsx`), route handlers, custom React hooks, API client utilities, or Tailwind CSS UI components.
- **Out of Scope:** NestJS business logic, Prisma database queries, or server-side LLM secret handling (`apps/api/**`).

## 2. Architecture & Patterns

- **Directory Layout Convention (`apps/web/src/`):**
  ```text
  apps/web/src/
  ├── app/                  # App Router routes, layouts, loading & error boundaries
  ├── components/           # Reusable UI & feature components (RSC by default)
  ├── hooks/                # Custom client hooks (e.g., useChatStream, useAuth)
  └── lib/                  # Typed API client helpers & pure formatters
  ```
- **React Server Components (RSC) First:**
  - Default every page, layout, and presentational component in `apps/web/src/app/**` and `apps/web/src/components/**` to **Server Components**.
  - Fetch initial non-interactive data in Server Components where practical to minimize client bundle size.
- **Minimal Client Boundaries (`'use client'`):**
  - Add `'use client'` **only** at the smallest leaf component that requires React state (`useState`, `useReducer`), lifecycle effects (`useEffect`), DOM event handlers (`onClick`, `onSubmit`), browser APIs, or live **SSE streaming** chat updates.
  - Always clean up active `AbortController` / `EventSource` streams inside `useEffect` cleanup functions or on user cancellation to avoid memory leaks.
  - Keep layouts and static shells on the server and pass serializable props down to client leaf components.
- **Shared Contracts & API Communication:**
  - Import shared DTO types, enums (`PlanType`, `AiProvider`), and response interfaces directly from `@ai-workspace/shared` instead of duplicating types in `apps/web`.
  - Route all backend requests through `NEXT_PUBLIC_API_URL` via a typed API helper in `src/lib/`, passing `credentials: 'include'` when HttpOnly refresh/auth cookies are required.
  - Handle `loading`, `empty`, and `error` UI states explicitly for every async data view.
- **Prompt Variables & Dynamic Forms (Phase 4+):**
  - Parse `{{variableName}}` placeholders cleanly in pure utility functions and validate required fields before dispatching chat/prompt requests.
- **Styling & UX Standards:**
  - Style components exclusively with **Tailwind CSS** utility classes using consistent spacing, responsive breakpoints, accessible contrast, and semantic HTML (`button`, `form`, `label`, `aria-*`).

## 3. Execution Checklist & Constraints

Follow this exact implementation order for every frontend task:

1. **Types & Contracts:** Import existing types from `@ai-workspace/shared` (or update shared types first if the contract changed).
2. **Server Shell (`page.tsx` / `layout.tsx`):** Build the RSC route structure, metadata, and static layout skeleton.
3. **Interactive Leaf Components & Hooks:** Isolate forms, modals, prompt variable inputs, or SSE stream consumers into focused `'use client'` components/hooks.
4. **States & Accessibility Check:** Ensure loading skeletons/spinners, user-friendly error banners, disabled submit states, and keyboard navigation are handled.
5. **Verification:** Summarize changed files and run `pnpm --filter web lint` and `pnpm --filter web typecheck` (or root `pnpm lint` / `pnpm typecheck`).

### Hard Constraints
- **Strict TypeScript:** Never use `any`; type all component props, hook return values, event handlers, and API responses explicitly.
- **Zero Backend Secrets in Frontend:** Never place LLM API keys (`AIza...`, `sk-...`, `sk-ant-...`) or database URLs in `apps/web` or `NEXT_PUBLIC_*` variables. Only public configuration (such as `NEXT_PUBLIC_API_URL`) is permitted.
- **Scope Discipline:** Stay strictly within the requested UI/feature scope without refactoring unrelated components.

## 4. Model Escalation Rule

Pause execution, advise the user to switch from `DeepSeek-V4.1-Flash` to `DeepSeek-V4-Pro` (or an equivalent high-reasoning Pro model) before proceeding, and include a ready-to-copy English handoff prompt summarizing the current state, blockers, target files, and verification commands if:
- The client flow requires complex SSE token streaming parsers, abort/retry race-condition handling, or optimistic multi-layer state synchronization.
- Hydration mismatches, state synchronization bugs, or TypeScript errors remain unresolved after **2 consecutive fix attempts**.
