"use client";

import { motion } from "framer-motion";
import { ChevronRight, CreditCard, Wifi } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { simAlerts } from "@/lib/mock/workspace";
import { cn } from "@/lib/utils/cn";

const LEVEL_COLORS: Record<"warning" | "danger" | "muted", { color: string; bg: string }> = {
  warning: {
    color: "var(--color-warning)",
    bg: "color-mix(in oklab, var(--color-warning) 15%, transparent)",
  },
  danger: {
    color: "var(--color-danger)",
    bg: "color-mix(in oklab, var(--color-danger) 15%, transparent)",
  },
  muted: {
    color: "var(--color-text-muted)",
    bg: "var(--color-bg-surface-2)",
  },
};

const ICONS = [CreditCard, Wifi];

export function SimDataAlerts() {
  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            SIM 만료 · 데이터 사용량 경보
          </span>
          <Caption>주의 필요</Caption>
        </div>

        <div className="mt-4 flex flex-1 flex-col gap-3">
          {simAlerts.map((a, i) => {
            const Icon = ICONS[i] ?? CreditCard;
            const tone = LEVEL_COLORS[a.level];
            return (
              <button
                key={a.id}
                type="button"
                className={cn(
                  "group flex items-center gap-3 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3 text-left transition-colors hover:bg-[var(--color-bg-elevated)]"
                )}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: tone.bg, color: tone.color }}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="flex flex-1 flex-col">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {a.label}
                  </span>
                  <Caption>
                    조치 필요 디바이스{" "}
                    <span
                      className="font-mono font-semibold"
                      style={{ color: tone.color }}
                    >
                      {a.count}
                    </span>
                    건
                  </Caption>
                </div>
                <ChevronRight className="h-4 w-4 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5" />
              </button>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
}
