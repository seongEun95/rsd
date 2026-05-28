"use client";

import { motion } from "framer-motion";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { lowPerformance } from "@/lib/mock/workspace";
import { useMounted } from "@/hooks/useMounted";

export function LowPerformanceDevices() {
  const mounted = useMounted();
  const data = [
    { name: "정상", value: lowPerformance.normal },
    { name: "비정상", value: Math.max(lowPerformance.abnormal, 0.0001) },
  ];

  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            저성능 디바이스
          </span>
          <Caption>최근 15일</Caption>
        </div>

        <div className="mt-4 flex flex-1 items-center justify-between gap-4">
          <div className="relative h-[140px] w-[140px] shrink-0">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie
                  data={data}
                  innerRadius={48}
                  outerRadius={62}
                  paddingAngle={1}
                  startAngle={90}
                  endAngle={450}
                  dataKey="value"
                  isAnimationActive={false}
                  stroke="none"
                >
                  <Cell fill="var(--color-accent-glow)" />
                  <Cell fill="var(--color-bg-surface-2)" />
                </Pie>
              </PieChart>
              </ResponsiveContainer>
            ) : null}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-[var(--color-text-primary)]">
                {lowPerformance.total}
              </span>
              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                전체 디바이스
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <StatRow
              dotColor="var(--color-accent-glow)"
              label="정상"
              value={lowPerformance.normal}
            />
            <StatRow
              dotColor="var(--color-danger)"
              label="비정상"
              value={lowPerformance.abnormal}
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function StatRow({
  dotColor,
  label,
  value,
}: {
  dotColor: string;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] px-3 py-2">
      <span className="inline-flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
        <span
          aria-hidden
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
        {label}
      </span>
      <span className="font-mono text-base font-semibold tabular-nums text-[var(--color-text-primary)]">
        {value}
      </span>
    </div>
  );
}
