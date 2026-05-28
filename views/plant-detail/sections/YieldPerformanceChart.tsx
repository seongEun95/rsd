"use client";

import { Card } from "@/components/ui/Card";
import { yieldPerformanceSeries } from "@/lib/mock/plant-detail";
import { useElementWidth } from "@/lib/hooks/useElementWidth";
import { ChartCardHeader } from "./ChartCardHeader";

const H = 240;
const PAD_L = 36;
const PAD_R = 16;
const PAD_T = 18;
const PAD_B = 28;

export function YieldPerformanceChart() {
  const [ref, measuredW] = useElementWidth<HTMLDivElement>(600);
  const W = Math.max(measuredW, 320);
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;

  const data = yieldPerformanceSeries;
  const yMax = 100;
  const yTicks = [0, 25, 50, 75, 100];

  const xFor = (i: number) =>
    PAD_L + (innerW * i) / Math.max(data.length - 1, 1);
  const yFor = (v: number) => PAD_T + innerH - (innerH * v) / yMax;

  const linePath = data
    .map((d, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(d.efficiency)}`)
    .join(" ");
  const areaPath = `${linePath} L${xFor(data.length - 1)},${yFor(0)} L${xFor(0)},${yFor(0)} Z`;

  return (
    <Card className="flex h-full flex-col p-5">
      <ChartCardHeader title="Yield Performance" tag="INVERTER" date="2026-05" />

      <div className="mt-4 flex-1">
        <div ref={ref} className="w-full">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            height={H}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="perf-area" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-success)"
                  stopOpacity="0.5"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-success)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {yTicks.map((t) => (
              <g key={t}>
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={yFor(t)}
                  y2={yFor(t)}
                  stroke="var(--color-border-subtle)"
                  strokeDasharray={t === 0 ? "0" : "2 4"}
                />
                <text
                  x={PAD_L - 6}
                  y={yFor(t) + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--color-text-muted)"
                >
                  {t}
                </text>
              </g>
            ))}

            {[0, 7, 14, 21, 30].map((i) => (
              <text
                key={i}
                x={xFor(i)}
                y={H - 10}
                textAnchor="middle"
                fontSize="10"
                fill="var(--color-text-muted)"
              >
                {data[i].day}
              </text>
            ))}

            <path d={areaPath} fill="url(#perf-area)" />
            <path
              d={linePath}
              fill="none"
              stroke="var(--color-success)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
          <span
            className="inline-block h-0.5 w-4 rounded-full"
            style={{ backgroundColor: "var(--color-success)" }}
          />
          Daily Efficiency (%)
        </div>
      </div>
    </Card>
  );
}
