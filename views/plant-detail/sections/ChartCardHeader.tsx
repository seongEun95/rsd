"use client";

import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitleRow } from "./BasicInfoCard";

export function ChartCardHeader({
  title,
  tag,
  date,
  onPrev,
  onNext,
  right,
}: {
  title: string;
  tag?: string;
  date: string;
  onPrev?: () => void;
  onNext?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <SectionTitleRow title={title} tag={tag} />
      <div className="flex items-center gap-2">
        {right}
        <div className="inline-flex items-center gap-1 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-2 py-1 text-xs text-[var(--color-text-secondary)]">
          <button
            type="button"
            onClick={onPrev}
            aria-label="이전"
            className="rounded p-0.5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="inline-flex items-center gap-1 px-1 font-mono tabular-nums text-[var(--color-text-primary)]">
            <Calendar className="h-3 w-3 text-[var(--color-text-muted)]" />
            {date}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="다음"
            className="rounded p-0.5 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
