import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

/**
 * AppShell — root shell layout (Server Component).
 * Composes Sidebar + Topbar + main content slot.
 * Children are page-level content injected by each route's page.tsx.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)]">
      <div className="fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </div>
      <div className="flex min-w-0 flex-col pl-[88px]">
        <Topbar />
        <main className="flex-1 overflow-x-hidden px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
