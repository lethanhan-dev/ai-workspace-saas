# Lessons Learned — AI Workspace SaaS

Repo-level engineering memory for bugs, setup pitfalls, and architectural gotchas.
Updated via the `lessons-learned` skill whenever a non-trivial issue is resolved.

---

### [2026-12-09] Prisma ORM v7 requires a Driver Adapter in NestJS (`prisma`, `nestjs`)
- **Symptom:** Calling `super()` without arguments in `PrismaService extends PrismaClient` fails on Prisma ORM v7.
- **Root Cause:** Prisma v7 requires an explicit database driver adapter (or Accelerate URL) passed to `PrismaClient`.
- **Prevention:** Install `@prisma/adapter-pg` + `pg`, instantiate `new PrismaPg({ connectionString: configService.getOrThrow<string>('DATABASE_URL') })`, and pass `{ adapter }` to `super({ adapter })`.
