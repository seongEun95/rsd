"use client";

import { motion } from "framer-motion";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { chartColors, cssVar } from "@/lib/theme";
import { yieldBars, yieldMetrics } from "@/lib/mock/workspace";
import { useMounted } from "@/hooks/useMounted";

const tooltipStyle: React.CSSProperties = {
  background: cssVar.bgElevated,
  border: `1px solid ${cssVar.borderStrong}`,
  borderRadius: 10,
  fontSize: 13,
  padding: "10px 12px",
  color: cssVar.textPrimary,
};

const METRIC_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
];

export function YieldStatistics() {
  const mounted = useMounted();
  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-[var(--color-text-primary)]">
            발전량 통계
          </span>
          <Caption>지난 15일 추이</Caption>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {yieldMetrics.map((m, i) => (
            <div
              key={m.id}
              className="flex flex-col gap-1 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3"
            >
              <Caption>{m.label}</Caption>
              <div className="flex items-baseline gap-1.5">
                <span
                  className="font-mono text-3xl font-bold tabular-nums tracking-tight"
                  style={{ color: METRIC_COLORS[i % METRIC_COLORS.length] }}
                >
                  {m.value.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}
                </span>
                <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                  {m.unit}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 h-[220px] flex-1">
          {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={yieldBars}
              margin={{ top: 8, right: 12, left: -10, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 4"
                vertical={false}
                stroke={chartColors.grid as string}
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: chartColors.axis as string, fontSize: 12 }}
              />
              <YAxis
                yAxisId="daily"
                tickLine={false}
                axisLine={false}
                tick={{ fill: chartColors.axis as string, fontSize: 12 }}
                width={36}
              />
              <YAxis
                yAxisId="cum"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tick={{ fill: chartColors.axis as string, fontSize: 12 }}
                width={36}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{
                  fill: "color-mix(in oklab, var(--color-accent) 14%, transparent)",
                }}
                formatter={(value, name) => [
                  `${Number(value).toFixed(2)} 백만 kWh`,
                  name === "daily" ? "일간" : "누적",
                ]}
              />
              <Bar
                yAxisId="daily"
                dataKey="daily"
                name="daily"
                fill={METRIC_COLORS[1]}
                radius={[4, 4, 0, 0]}
                maxBarSize={20}
                isAnimationActive={false}
              />
              <Line
                yAxisId="cum"
                type="monotone"
                dataKey="cumulative"
                name="cumulative"
                stroke={METRIC_COLORS[0]}
                strokeWidth={2.5}
                dot={{ r: 3, fill: METRIC_COLORS[0], strokeWidth: 0 }}
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
          ) : null}
        </div>
      </Card>
    </motion.div>
  );
}

