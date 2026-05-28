"use client";

import { Bell } from "lucide-react";
import { useNow } from "@/hooks/useNow";

/**
 * Topbar — fixed header bar (Client Component for live clock).
 * Left: empty (breadcrumb/page title lives in PageHeader in each page).
 * Right: live clock + notification bell placeholder.
 * NOTE: center text removed per user request — do not re-add.
 */
export function Topbar() {
  const now = useNow();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-base)] px-8">
      {/* Left slot — intentionally empty; page titles go in PageHeader */}
      <div />

      {/* Right: clock + notification bell */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[var(--color-text-secondary)]">
          <span>{now?.date ?? "—"}</span>
          <span className="text-[var(--color-text-primary)] font-medium">
            {now?.time ?? "—"}
          </span>
        </div>

        <button
          type="button"
          aria-label="알림"
          className="relative flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
        >
          <Bell className="h-4 w-4" strokeWidth={2} />
          {/* active indicator dot — page-cloner sets count dynamically */}
        </button>
      </div>
    </header>
  );
}
