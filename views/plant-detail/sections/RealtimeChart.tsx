"use client";

import { Card } from "@/components/ui/Card";
import { realtimeData } from "@/lib/mock/plant-detail";
import { useElementWidth } from "@/lib/hooks/useElementWidth";
import { ChartCardHeader } from "./ChartCardHeader";

const H = 220;
const PAD_L = 44;
const PAD_R = 44;
const PAD_T = 16;
const PAD_B = 28;

const niceMax = (v: number) => {
  if (v <= 0) return 1;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nice * exp;
};

export function RealtimeChart() {
  const [ref, measuredW] = useElementWidth<HTMLDivElement>(600);
  const W = Math.max(measuredW, 320);
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;

  const powerMax = niceMax(Math.max(...realtimeData.map((d) => d.power)));
  const yieldMax = niceMax(Math.max(...realtimeData.map((d) => d.yieldKwh)));
  const ticks = 5;
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => i / ticks);
  const xLabelHours = [0, 4, 8, 12, 16, 20];

  const xFor = (i: number) =>
    PAD_L + (innerW * i) / Math.max(realtimeData.length - 1, 1);
  const yForRatio = (r: number) => PAD_T + innerH - innerH * r;

  const powerPath = realtimeData
    .map(
      (d, i) =>
        `${i === 0 ? "M" : "L"}${xFor(i)},${yForRatio(d.power / powerMax)}`,
    )
    .join(" ");
  const yieldPath = realtimeData
    .map(
      (d, i) =>
        `${i === 0 ? "M" : "L"}${xFor(i)},${yForRatio(d.yieldKwh / yieldMax)}`,
    )
    .join(" ");

  const fmt = (v: number) =>
    v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`;

  return (
    <Card className="flex h-full flex-col p-5">
      <ChartCardHeader title="Real-time Data" tag="MLPE" date="2026-05-21" />

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
          <span>Plant Power (kW)</span>
          <span>Plant Daily Yield (kWh)</span>
        </div>

        <div ref={ref} className="w-full">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            height={H}
            preserveAspectRatio="xMidYMid meet"
          >
            {yTicks.map((t) => (
              <g key={t}>
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={yForRatio(t)}
                  y2={yForRatio(t)}
                  stroke="var(--color-border-subtle)"
                  strokeDasharray={t === 0 ? "0" : "2 4"}
                />
                <text
                  x={PAD_L - 6}
                  y={yForRatio(t) + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--color-text-muted)"
                >
                  {fmt(Math.round(powerMax * t))}
                </text>
                <text
                  x={W - PAD_R + 6}
                  y={yForRatio(t) + 3}
                  textAnchor="start"
                  fontSize="10"
                  fill="var(--color-text-muted)"
                >
                  {fmt(Math.round(yieldMax * t))}
                </text>
              </g>
            ))}

            {xLabelHours.map((h) => (
              <text
                key={h}
                x={xFor(h)}
                y={H - 8}
                textAnchor="middle"
                fontSize="10"
                fill="var(--color-text-muted)"
              >
                {`${String(h).padStart(2, "0")}:00`}
              </text>
            ))}

            <path
              d={yieldPath}
              fill="none"
              stroke="#ff4d2e"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d={powerPath}
              fill="none"
              stroke="#ff8a3d"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {realtimeData.map((d, i) => (
              <circle
                key={`yd-${i}`}
                cx={xFor(i)}
                cy={yForRatio(d.yieldKwh / yieldMax)}
                r={2}
                fill="#ff4d2e"
              />
            ))}
            {realtimeData.map((d, i) => (
              <circle
                key={`pw-${i}`}
                cx={xFor(i)}
                cy={yForRatio(d.power / powerMax)}
                r={2}
                fill="#ff8a3d"
              />
            ))}
          </svg>
        </div>

        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[var(--color-text-secondary)]">
          <LegendItem color="#ff8a3d" label="Plant Power (kW)" />
          <LegendItem color="#ff4d2e" label="Plant Daily Yield (kWh)" />
        </div>
      </div>
    </Card>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="inline-block h-0.5 w-4 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}
