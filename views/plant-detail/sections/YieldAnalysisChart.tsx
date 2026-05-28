"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { yieldAnalysisMonthly } from "@/lib/mock/plant-detail";
import { useElementWidth } from "@/lib/hooks/useElementWidth";
import { ChartCardHeader } from "./ChartCardHeader";

const H = 240;
const PAD_L = 36;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 28;

export function YieldAnalysisChart() {
  const [ref, measuredW] = useElementWidth<HTMLDivElement>(600);
  const W = Math.max(measuredW, 320);
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;

  const data = yieldAnalysisMonthly;
  const yMax = 500;
  const yTicks = [0, 100, 200, 300, 400, 500];
  const slot = innerW / data.length;
  const barW = slot * 0.6;

  return (
    <Card className="flex h-full flex-col p-5">
      <ChartCardHeader title="Yield Analysis" tag="INVERTER" date="2026" />

      <div className="mt-4 flex-1">
        <div ref={ref} className="w-full">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            height={H}
            preserveAspectRatio="xMidYMid meet"
          >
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

            {data.map((d, i) => {
              const x = PAD_L + slot * i + (slot - barW) / 2;
              const h = (innerH * d.value) / yMax;
              const y = PAD_T + innerH - h;
              return (
                <g key={d.month}>
                  <motion.rect
                    initial={{ height: 0, y: PAD_T + innerH }}
                    animate={{ height: h, y }}
                    transition={{
                      duration: 0.45,
                      delay: i * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    x={x}
                    width={barW}
                    rx={2}
                    fill="color-mix(in oklab, var(--color-accent-glow) 70%, transparent)"
                  />
                  <text
                    x={x + barW / 2}
                    y={H - 10}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--color-text-muted)"
                  >
                    {d.month}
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
                "color-mix(in oklab, var(--color-accent-glow) 70%, transparent)",
            }}
          />
          Monthly Yield (kWh)
        </div>
      </div>
    </Card>
  );
}
