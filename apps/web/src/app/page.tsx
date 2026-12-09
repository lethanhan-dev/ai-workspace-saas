import { Suspense } from 'react';
import { fetchHealth } from '@/lib/api';

async function HealthStatusCard() {
  const { data, error, apiUrl } = await fetchHealth();

  if (error || !data) {
    return (
      <div
        role="status"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
      >
        <div className="flex items-center gap-2 font-semibold">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span>Backend unreachable</span>
        </div>
        <p className="mt-2 text-sm opacity-90">{error}</p>
        <p className="mt-3 font-mono text-xs opacity-75">
          Endpoint: {apiUrl}/health
        </p>
      </div>
    );
  }

  const isHealthy = data.status === 'ok' && data.database === 'connected';

  return (
    <div
      role="status"
      className={`rounded-xl border p-6 ${
        isHealthy
          ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100'
          : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-semibold">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isHealthy ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          <span>API Status: {data.status.toUpperCase()}</span>
        </div>
        <span className="rounded-full bg-black/5 px-3 py-1 font-mono text-xs dark:bg-white/10">
          DB: {data.database}
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs opacity-70">Endpoint</dt>
          <dd className="font-mono text-xs">{apiUrl}/health</dd>
        </div>
        <div>
          <dt className="text-xs opacity-70">Checked At</dt>
          <dd className="font-mono text-xs">{data.timestamp}</dd>
        </div>
      </dl>
    </div>
  );
}

function HealthStatusSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="h-5 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-4 h-4 w-64 rounded bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Phase 2 · Walking Skeleton
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          AI Workspace SaaS
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Live connectivity check between Next.js, NestJS, and PostgreSQL.
        </p>
      </div>

      <section className="mt-8" aria-label="System Health">
        <Suspense fallback={<HealthStatusSkeleton />}>
          <HealthStatusCard />
        </Suspense>
      </section>
    </main>
  );
}
