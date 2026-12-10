---
name: prisma-postgres
description: >-
  Use this skill when editing apps/api/prisma/schema.prisma, creating or
  reviewing migrations, or optimizing PostgreSQL queries and indexes.
---

# Prisma + PostgreSQL Skill (`apps/api/prisma`)

## 1. Trigger & Scope

- **Target Scope:** `apps/api/prisma/**` (schema, migrations) and Prisma query code in `apps/api/src/**`.
- **When to Activate:** Changing models/relations/enums, adding or reviewing migrations, tuning indexes, or fixing slow/duplicated queries.
- **Out of Scope:** NestJS module wiring and DTO validation (see `nestjs-api`), raw SQL outside Prisma workflows.

## 2. Current Stack (Prisma 7)

- **Generator:** `provider = "prisma-client"` with `output = "../src/generated/prisma"`. Import the client from `../generated/prisma/client.js` (ESM, `.js` suffix) — never from `@prisma/client`.
- **Config:** `apps/api/prisma.config.ts` (`defineConfig`) owns the schema path, migrations path, and `DATABASE_URL` fallback. Do not add `url` back into `datasource db`.
- **Runtime:** `PrismaService` extends the generated `PrismaClient` and passes a `PrismaPg` adapter (`@prisma/adapter-pg`) built from `ConfigService.getOrThrow('DATABASE_URL')`. Keep connection strings out of code.
- **Regeneration:** After any schema edit, run `pnpm --filter api prisma:generate` before typechecking or writing queries.

## 3. Multi-Tenant Indexing Strategy

- **Tenant-first composite indexes:** Every workspace-owned table queried by tenant gets `@@index([workspaceId, createdAt])` (or `[workspaceId, <sortColumn>]`) so list endpoints filter and sort in one index scan.
- **Uniqueness per tenant:** Use `@@unique([workspaceId, slug])`-style constraints instead of global uniques for tenant-scoped identifiers.
- **Partial indexes:** For soft-deleted or status-filtered tables, add a raw partial index in a migration, e.g. `CREATE INDEX ... ON "Message" ("workspaceId", "createdAt") WHERE "deletedAt" IS NULL;` — Prisma cannot express these in the schema.
- **Foreign keys:** Index every FK column used in `where`/`include` filters; PostgreSQL does not auto-index them.
- **Timestamps:** Use `DateTime @db.Timestamptz(3)` for all timestamps so ordering and range filters are timezone-safe.
- **Avoid N+1:** Prefer `include`/`select` with nested relations or a single `findMany` + in-memory grouping over per-row queries inside loops. Batch lookups with `where: { id: { in: ids } }`.
- **Pagination:** Use cursor pagination (`cursor` + `take`) on indexed sort columns; avoid large `skip` offsets.

## 4. Safe Migration Rules

- **Forward-only:** Never edit an applied migration; create a new one. Migrations are immutable history.
- **Separate DDL and DML:** Keep schema changes and data backfills in distinct migrations so each can be reviewed and rolled back independently.
- **No `NOT NULL` without default:** Adding a required column to a populated table requires a default or a three-step rollout (nullable → backfill → enforce).
- **Non-blocking indexes:** Use `CREATE INDEX CONCURRENTLY` for large tables; run it in a migration marked as non-transactional.
- **Expand-contract:** For renames/type changes, add the new column, dual-write and backfill, switch reads, then drop the old column in a later release.
- **Review generated SQL:** Always inspect `prisma migrate dev --create-only` output before applying; confirm no table rewrites or lock-heavy operations.

## 5. Verification Checklist

1. `pnpm --filter api prisma:generate` succeeds and regenerated client compiles.
2. `pnpm --filter api typecheck` passes (catches stale client types after schema edits).
3. Migration SQL reviewed for locks, defaults, and index strategy.
4. Queries scoped by `workspaceId` and covered by an index; no per-row queries in loops.
5. Summarize changed schema/migration files before finishing.
