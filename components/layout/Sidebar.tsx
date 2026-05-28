"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  FileBarChart,
  LayoutDashboard,
  LogOut,
  Sun,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils/cn";

const NAV = [
  { href: "/workspace", label: "대시보드", icon: LayoutDashboard },
  { href: "/plant-list", label: "발전소", icon: Activity },
  { href: "/alarm-list", label: "알람", icon: AlertTriangle },
  { href: "/plant-report", label: "리포트", icon: FileBarChart },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-[88px] flex-col items-center gap-2 border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] py-5">
      <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-glow)] text-white shadow-[0_8px_24px_-12px_var(--color-accent)]">
        <Sun className="h-5 w-5" strokeWidth={2.4} />
      </div>

      <nav className="mt-2 flex flex-1 flex-col items-center gap-8">
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-2xl text-xs font-medium transition-colors",
                active
                  ? "text-[var(--color-text-primary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-2xl bg-[var(--color-accent)] shadow-[0_8px_24px_-12px_var(--color-accent)]"
                />
              )}
              <span
                className={cn(
                  "relative z-10 flex h-5 w-5 items-center justify-center",
                  active && "text-white"
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <span
                className={cn(
                  "relative z-10 leading-tight text-xs",
                  active && "text-white"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-2 pb-1">
        <ThemeToggle />
        <button
          type="button"
          aria-label="로그아웃"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
        >
          <LogOut className="h-4.5 w-4.5" strokeWidth={2} />
        </button>
      </div>
    </aside>
  );
}
