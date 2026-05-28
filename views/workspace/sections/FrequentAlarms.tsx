"use client";

import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { frequentAlarms } from "@/lib/mock/workspace";

export function FrequentAlarms() {
  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            빈번한 알람
          </span>
          <Caption>최근 15일 · 발전소별</Caption>
        </div>

        {frequentAlarms.length === 0 ? (
          <EmptyState message="데이터 없음" />
        ) : (
          <div className="mt-4 flex flex-1 flex-col gap-3">
            {frequentAlarms.map((row) => (
              <div
                key={row.plant}
                className="flex flex-col gap-1 text-xs text-[var(--color-text-secondary)]"
              >
                <div className="flex items-center justify-between">
                  <span className="truncate">{row.plant}</span>
                  <span className="font-mono tabular-nums text-[var(--color-text-primary)]">
                    {row.count}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-bg-surface-2)]">
                  <div
                    className="h-full rounded-full bg-[var(--color-warning)]"
                    style={{ width: `${Math.min(row.count, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-2 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] py-8">
      <Inbox className="h-7 w-7 text-[var(--color-text-muted)]" strokeWidth={1.5} />
      <span className="text-xs text-[var(--color-text-muted)]">{message}</span>
    </div>
  );
}
