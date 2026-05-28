/**
 * loading.tsx — Shared loading skeleton for all routes.
 * Server Component: no "use client" needed.
 */
export default function Loading() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="페이지 로딩 중">
      {/* Page header skeleton */}
      <div className="h-7 w-48 animate-pulse rounded-lg bg-[var(--color-bg-surface-2)]" />
      <div className="h-4 w-72 animate-pulse rounded-md bg-[var(--color-bg-surface-2)]" />

      {/* Card grid skeleton */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-[var(--radius-card)] bg-[var(--color-bg-surface)]"
          />
        ))}
      </div>

      <div className="mt-2 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-[var(--radius-card)] bg-[var(--color-bg-surface)]"
          />
        ))}
      </div>
    </div>
  );
}
