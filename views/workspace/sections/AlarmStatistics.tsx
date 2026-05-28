"use client";

import { motion } from "framer-motion";
import { AlertTriangle, AlertOctagon, Bell } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { alarmStats } from "@/lib/mock/workspace";

export function AlarmStatistics() {
  const rows = [
    {
      id: "active",
      label: "활성 알람",
      value: alarmStats.active,
      icon: Bell,
      color: "var(--color-accent-glow)",
      bg: "color-mix(in oklab, var(--color-accent) 15%, transparent)",
    },
    {
      id: "warning",
      label: "경고",
      value: alarmStats.warning,
      icon: AlertTriangle,
      color: "var(--color-warning)",
      bg: "color-mix(in oklab, var(--color-warning) 15%, transparent)",
    },
    {
      id: "critical",
      label: "긴급",
      value: alarmStats.critical,
      icon: AlertOctagon,
      color: "var(--color-danger)",
      bg: "color-mix(in oklab, var(--color-danger) 15%, transparent)",
    },
  ];

  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            알람 통계
          </span>
          <Caption>실시간</Caption>
        </div>

        <div className="mt-4 flex flex-1 flex-col gap-3">
          {rows.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.id}
                className="flex items-center gap-3 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: r.bg, color: r.color }}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="flex flex-1 items-baseline justify-between">
                  <Caption>{r.label}</Caption>
                  <span
                    className="font-mono text-2xl font-bold tabular-nums tracking-tight"
                    style={{ color: r.color }}
                  >
                    {r.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
}
