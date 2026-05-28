"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import { historicalDaily } from "@/lib/mock/plant-detail";
import { useElementWidth } from "@/lib/hooks/useElementWidth";
import { ChartCardHeader } from "./ChartCardHeader";

type Range = "M" | "Y" | "Total";

const H = 220;
const PAD_L = 28;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 28;

export function HistoricalChart() {
  const [range, setRange] = useState<Range>("M");
  const data = historicalDaily;
  const [ref, measuredW] = useElementWidth<HTMLDivElement>(600);
  const W = Math.max(measuredW, 320);

  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const yMax = 30;
  const yTicks = [0, 5, 10, 15, 20, 25, 30];
  const barW = innerW / data.length - 3;

  return (
    <Card className="flex h-full flex-col p-5">
      <ChartCardHeader
        title="Historical Data"
        tag="MLPE"
        date="2026-05"
        right={
          <div className="inline-flex rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] p-0.5 text-xs">
            {(["M", "Y", "Total"] as Range[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={cn(
                  "rounded-[5px] px-2 py-1 transition-colors",
                  range === r
                    ? "bg-[var(--color-accent)] text-white"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-4">
        <div ref={ref} className="w-full">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          height={H}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* grid */}
          {yTicks.map((t) => {
            const y = PAD_T + innerH - (innerH * t) / yMax;
            return (
              <g key={t}>
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={y}
                  y2={y}
                  stroke="var(--color-border-subtle)"
                  strokeDasharray={t === 0 ? "0" : "2 4"}
                />
                <text
                  x={PAD_L - 6}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--color-text-muted)"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {/* bars */}
          {data.map((d, i) => {
            const x = PAD_L + (innerW * i) / data.length + 1.5;
            const h = (innerH * d.value) / yMax;
            const y = PAD_T + innerH - h;
            return (
              <g key={d.day}>
                <motion.rect
                  initial={{ height: 0, y: PAD_T + innerH }}
                  animate={{ height: h, y }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.012,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  x={x}
                  width={barW}
                  rx={1.5}
                  fill="color-mix(in oklab, var(--color-accent) 55%, transparent)"
                />
                <text
                  x={x + barW / 2}
                  y={H - 10}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--color-text-muted)"
                >
                  {d.day}
                </text>
              </g>
            );
          })}
        </svg>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
          <span
            className="inline-block h-2 w-2 rounded-sm"
            style={{
              backgroundColor:
                "color-mix(in oklab, var(--color-accent) 55%, transparent)",
            }}
          />
          Plant Yield ( kWh )
        </div>
      </div>
    </Card>
  );
}
