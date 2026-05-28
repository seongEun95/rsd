"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { offlineDevices } from "@/lib/mock/workspace";

export function OfflineDevices() {
  const total = offlineDevices.reduce((acc, d) => acc + d.count, 0);

  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            오프라인 디바이스
          </span>
          <Caption>경과일 기준</Caption>
        </div>

        <div className="mt-4 flex flex-1 items-center gap-4">
          {/* Concentric rings */}
          <div className="relative h-[140px] w-[140px] shrink-0">
            <svg viewBox="0 0 140 140" className="h-full w-full">
              {offlineDevices.map((d, i) => {
                const radius = 60 - i * 12;
                return (
                  <circle
                    key={d.id}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={`color-mix(in oklab, var(--color-accent) ${50 - i * 8}%, transparent)`}
                    strokeWidth="4"
                    strokeOpacity={1}
                  />
                );
              })}
              <text
                x="70"
                y="68"
                textAnchor="middle"
                className="fill-[var(--color-text-primary)] font-mono"
                style={{ fontSize: 18, fontWeight: 700 }}
              >
                {total}
              </text>
              <text
                x="70"
                y="84"
                textAnchor="middle"
                className="fill-[var(--color-text-muted)]"
                style={{ fontSize: 9 }}
              >
                건
              </text>
            </svg>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            {offlineDevices.map((d, i) => (
              <div
                key={d.id}
                className="flex items-center justify-between rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] px-3 py-1.5"
              >
                <span className="inline-flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                  <span
                    aria-hidden
                    className="inline-block h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: `color-mix(in oklab, var(--color-accent) ${60 - i * 10}%, transparent)`,
                    }}
                  />
                  {d.label}
                </span>
                <span className="font-mono text-sm font-semibold tabular-nums text-[var(--color-text-primary)]">
                  {d.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
