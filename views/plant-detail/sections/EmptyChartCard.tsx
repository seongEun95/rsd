"use client";

import { Card } from "@/components/ui/Card";
import { ChartCardHeader } from "./ChartCardHeader";

export function EmptyChartCard({
  title,
  tag,
  date = "2026-05-21",
}: {
  title: string;
  tag?: string;
  date?: string;
}) {
  return (
    <Card className="flex h-full flex-col p-5">
      <ChartCardHeader title={title} tag={tag} date={date} />
      <div className="mt-3 flex h-[220px] flex-1 flex-col items-center justify-center gap-2 text-[var(--color-text-muted)]">
        <EmptyPanelIcon />
        <span className="text-xs">No Data Available</span>
      </div>
    </Card>
  );
}

function EmptyPanelIcon() {
  return (
    <svg
      viewBox="0 0 80 60"
      className="h-16 w-20"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-10 40 35)">
        <rect
          x="14"
          y="18"
          width="52"
          height="26"
          rx="2"
          stroke="var(--color-border-strong)"
          strokeWidth="1.6"
          fill="var(--color-bg-surface-2)"
        />
        <line x1="14" y1="31" x2="66" y2="31" stroke="var(--color-border-subtle)" />
        <line x1="31" y1="18" x2="31" y2="44" stroke="var(--color-border-subtle)" />
        <line x1="49" y1="18" x2="49" y2="44" stroke="var(--color-border-subtle)" />
        <line x1="38" y1="44" x2="38" y2="52" stroke="var(--color-border-strong)" strokeWidth="1.6" />
      </g>
      <path
        d="M48,12 Q54,8 56,16 Q62,12 60,20"
        stroke="var(--color-accent-glow)"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}
