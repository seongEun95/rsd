"use client";

import { Calendar, Flame, Layers, Leaf, TreePine, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { powerYield } from "@/lib/mock/plant-detail";
import { SectionTitleRow } from "./BasicInfoCard";

export function PowerYieldCard() {
  return (
    <Card className="p-5">
      <SectionTitleRow title="Power Yield Data Overview" tag="MLPE" />

      <div className="mt-4 flex flex-col items-center">
        <span className="inline-flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
          <Zap className="h-3.5 w-3.5 text-[var(--color-accent-glow)]" />
          RealTime Power
        </span>
        <span className="mt-1 font-mono text-3xl font-bold tabular-nums tracking-tight text-[var(--color-text-primary)]">
          {powerYield.realTimePowerKw.toFixed(1)}
          <span className="ml-1 text-base font-medium text-[var(--color-text-muted)]">
            kW
          </span>
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <YieldStat
          icon={<Layers className="h-3.5 w-3.5" />}
          label="Today Yield"
          value={`${powerYield.todayWh.toFixed(1)} Wh`}
        />
        <YieldStat
          icon={<Calendar className="h-3.5 w-3.5" />}
          label="Monthly Yield"
          value={`${powerYield.monthlyKwh.toFixed(1)} kWh`}
        />
        <YieldStat
          icon={<Calendar className="h-3.5 w-3.5" />}
          label="Annual Yield"
          value={`${powerYield.annualMWh.toFixed(1)} MWh`}
        />
        <YieldStat
          icon={<Layers className="h-3.5 w-3.5" />}
          label="Cumulative Yield"
          value={`${powerYield.cumulativeMWh.toFixed(1)} MWh`}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3 ring-1 ring-inset ring-[var(--color-border-subtle)]">
        <EnvStat
          icon={<Flame className="h-3.5 w-3.5 text-[var(--color-warning)]" />}
          label="Coal Saved"
          value={`${powerYield.coalSavedT} t`}
        />
        <EnvStat
          icon={<Leaf className="h-3.5 w-3.5 text-[var(--color-success)]" />}
          label="CO₂ Avoided"
          value={`${powerYield.co2AvoidedT} t`}
        />
        <EnvStat
          icon={<TreePine className="h-3.5 w-3.5 text-[var(--color-success)]" />}
          label="Trees Planted"
          value={`${powerYield.treesPlanted}`}
        />
      </div>
    </Card>
  );
}

function YieldStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] px-3 py-2 ring-1 ring-inset ring-[var(--color-border-subtle)]">
      <div className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[var(--color-text-primary)]">
        {value}
      </div>
    </div>
  );
}

function EnvStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1 text-[11px] text-[var(--color-text-muted)]">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[var(--color-text-primary)]">
        {value}
      </div>
    </div>
  );
}
