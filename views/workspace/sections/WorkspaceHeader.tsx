"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Settings2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { headerDate, headerFilters } from "@/lib/mock/workspace";
import { cardItem } from "@/lib/utils/motion";
import { cn } from "@/lib/utils/cn";

export function WorkspaceHeader() {
  return (
    <motion.div variants={cardItem}>
      <Card className="flex items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="이전"
            className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex h-16 w-16 flex-col items-center justify-center rounded-[var(--radius-inner)] bg-[color-mix(in_oklab,var(--color-accent)_18%,transparent)] text-[var(--color-accent-glow)]">
            <span className="text-2xl font-bold leading-none tracking-tight">
              {headerDate.day}
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-wider">
              {headerDate.weekday}
            </span>
          </div>

          <div className="flex flex-col">
            <Caption>{headerDate.month}</Caption>
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              실시간 모니터링
            </span>
          </div>

          <button
            type="button"
            aria-label="다음"
            className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {headerFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={cn(
                "rounded-[var(--radius-pill)] px-3 py-1.5 text-xs font-medium transition-colors",
                f.active
                  ? "bg-[var(--color-accent)] text-white"
                  : "border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              {f.label}
            </button>
          ))}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] ring-1 ring-inset ring-[var(--color-border-subtle)] transition-colors hover:bg-[var(--color-bg-elevated)]"
          >
            <Settings2 className="h-3.5 w-3.5" />
            설정
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
