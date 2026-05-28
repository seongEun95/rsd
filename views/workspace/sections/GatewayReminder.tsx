"use client";

import { motion } from "framer-motion";
import { Router } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { gatewayReminder } from "@/lib/mock/workspace";

const STATUS_COLOR: Record<string, string> = {
  복구: "var(--color-success)",
  재접속: "var(--color-accent)",
  지연: "var(--color-warning)",
};

export function GatewayReminder() {
  const { summary, events } = gatewayReminder;

  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            게이트웨이 통신 알림
          </span>
          <Caption>최근 15일</Caption>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--color-success)_18%,transparent)] text-[var(--color-success)]">
            <Router className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <div className="flex flex-1 items-center justify-between text-xs">
            <div className="flex flex-col">
              <span className="text-[var(--color-text-secondary)]">총 이벤트</span>
              <span className="font-mono text-base font-semibold tabular-nums text-[var(--color-text-primary)]">
                {summary.total}건
              </span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[var(--color-text-secondary)]">
                복구 / 진행
              </span>
              <span className="font-mono text-sm tabular-nums text-[var(--color-text-primary)]">
                <span className="text-[var(--color-success)]">
                  {summary.recovered}
                </span>{" "}
                /{" "}
                <span className="text-[var(--color-warning)]">
                  {summary.ongoing}
                </span>
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-3 flex flex-1 flex-col divide-y divide-[var(--color-border-subtle)]">
          {events.map((ev) => (
            <li
              key={ev.id}
              className="flex items-center justify-between gap-3 py-2 text-xs"
            >
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-medium text-[var(--color-text-primary)]">
                  {ev.plant}
                </span>
                <span className="font-mono text-[var(--color-text-muted)] tabular-nums">
                  {ev.gatewaySn} · {ev.time}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-mono tabular-nums text-[var(--color-text-secondary)]">
                  {ev.durationMin}분
                </span>
                <span
                  className="rounded-[var(--radius-pill)] px-2 py-0.5 text-[11px] font-semibold"
                  style={{
                    color: STATUS_COLOR[ev.status],
                    background: `color-mix(in oklab, ${STATUS_COLOR[ev.status]} 16%, transparent)`,
                  }}
                >
                  {ev.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}
