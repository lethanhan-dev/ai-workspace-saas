---
name: llm-pipeline
description: >-
  Use this skill when working on LLM provider integrations, model routing,
  SSE streaming, token/cost/latency observability, quota or budget guards,
  or context window pruning in apps/api/src/llm/** and chat/**.
---

# LLM Pipeline Skill (`apps/api/src/llm`, `chat`)

## 1. Trigger & Scope

- **Target Scope:** `apps/api/src/llm/**` (providers, routing, usage tracking) and `apps/api/src/chat/**` (SSE endpoints, orchestration).
- **When to Activate:** Adding a provider, changing model selection, streaming tokens, recording usage/cost, enforcing quotas, or trimming context.
- **Out of Scope:** Generic NestJS module/DTO patterns (see `nestjs-api`), schema/index changes (see `prisma-postgres`).

## 2. Provider Abstraction

- Define a single `LlmProvider` interface (`stream()`, `complete()`) returning typed results; each vendor adapter implements it behind a NestJS injection token.
- Keep vendor SDK types out of controllers and services — map responses into `@ai-workspace/shared` contracts at the adapter boundary.
- Read API keys only via `ConfigService`; never log prompts, completions, or keys.

## 3. Model Routing

- Route by task complexity through an explicit policy map (e.g. `simple | standard | complex` → model id), not scattered `if` chains.
- Keep routing decisions pure and testable: input `{ taskType, tokenEstimate }` → output `{ model, maxTokens }`.
- Fall back to a cheaper model on quota exhaustion only when the task allows degraded quality; record which model actually served the request.

## 4. Usage, Cost & Latency Tracking

- Model usage as `readonly` immutable records: `interface LlmUsage { readonly promptTokens: number; readonly completionTokens: number; readonly costUsd: number; readonly latencyMs: number; }`.
- Compute cost from a per-model price table; never hardcode prices inline in services.
- Persist usage per request (workspace, model, tokens, cost, latency) so quotas and dashboards read from one source of truth.
- Measure latency around the provider call only; emit structured logs with `requestId` and `workspaceId`.

## 5. Quota & Budget Guards

- Check hard caps **before** calling the provider: workspace token quota and monthly budget. Reject with `ForbiddenException`/`TooManyRequestsException` when exceeded.
- Reserve or increment usage atomically (transaction or conditional update) to avoid concurrent over-spend.
- Treat quota checks as a guard/interceptor concern, not duplicated logic inside each provider adapter.

## 6. Resilience: Retry, Timeout, Abort

- Retry only HTTP `429` and `5xx` with exponential backoff + jitter and a bounded attempt count; never retry `4xx` validation errors.
- Apply a per-request timeout via `AbortController`; pass `signal` into the provider call.
- On SSE client disconnect, abort the upstream request and stop writing to the response — always clear timers and listeners in `finally`.
- Do not retry after partial stream output has been sent to the client.

## 7. Structured Outputs & Context Pruning

- Validate every structured LLM response with a Zod schema (`schema.safeParse`); on failure, retry once with the validation error, then fail explicitly.
- Prune context by priority (system prompt → recent turns → retrieved docs), dropping oldest/lowest-priority messages until under the model's token budget.
- Estimate tokens before sending; never rely on the provider to truncate silently.

## 8. Verification Checklist

1. Unit tests cover routing policy, quota rejection, retry/backoff, and abort cleanup.
2. `pnpm --filter api typecheck` and `pnpm --filter api lint` pass.
3. No secrets or raw prompts in logs; usage records are immutable and persisted.
4. Summarize changed files before finishing.
