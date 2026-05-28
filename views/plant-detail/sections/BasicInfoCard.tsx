"use client";

import { Card } from "@/components/ui/Card";
import { basicInfo } from "@/lib/mock/plant-detail";

export function BasicInfoCard() {
  return (
    <Card className="p-5">
      <SectionTitleRow title="Basic Information" tag={basicInfo.isMlpe ? "MLPE" : null} />

      <div className="mt-4 grid grid-cols-2 divide-x divide-[var(--color-border-subtle)] rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] ring-1 ring-inset ring-[var(--color-border-subtle)]">
        <Stat
          label="Installed Capacity"
          value={`${basicInfo.installedCapacityKWp} kWp`}
        />
        <Stat label="Plant Type" value={basicInfo.plantType} />
      </div>

      <dl className="mt-4 space-y-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
        <div>
          <span className="text-[var(--color-text-muted)]">
            Holder Information:{" "}
          </span>
          <span className="text-[var(--color-text-primary)]">
            {basicInfo.holder}
          </span>
        </div>
        <div>
          <span className="text-[var(--color-text-muted)]">Plant Address: </span>
          <span className="text-[var(--color-text-primary)]">
            {basicInfo.address}
          </span>
        </div>
      </dl>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-3 text-center">
      <div className="text-xs text-[var(--color-text-muted)]">{label}</div>
      <div className="mt-1 font-mono text-base font-bold tabular-nums text-[var(--color-text-primary)]">
        {value}
      </div>
    </div>
  );
}

export function SectionTitleRow({
  title,
  tag,
}: {
  title: string;
  tag?: string | null;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-block h-3.5 w-0.5 rounded-full bg-[var(--color-accent)]" />
      <span className="text-sm font-semibold text-[var(--color-text-primary)]">
        {title}
      </span>
      {tag && (
        <span className="inline-flex items-center rounded-md bg-[color-mix(in_oklab,var(--color-accent)_18%,transparent)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent-glow)] ring-1 ring-inset ring-[color-mix(in_oklab,var(--color-accent)_30%,transparent)]">
          {tag}
        </span>
      )}
    </div>
  );
}
