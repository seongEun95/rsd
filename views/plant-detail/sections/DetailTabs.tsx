"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export type DetailTab = "overview" | "layout" | "device" | "curve" | "information";

const TABS: { id: DetailTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "layout", label: "Layout" },
  { id: "device", label: "Device" },
  { id: "curve", label: "Curve" },
  { id: "information", label: "Information" },
];

export function DetailTabs({
  value,
  onChange,
}: {
  value: DetailTab;
  onChange: (next: DetailTab) => void;
}) {
  return (
    <div className="relative flex items-center gap-1 border-b border-[var(--color-border-subtle)] px-2">
      {TABS.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={cn(
              "relative px-4 py-3 text-sm font-medium transition-colors",
              active
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
            )}
          >
            {t.label}
            {active && (
              <motion.span
                layoutId="detail-tab-underline"
                className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--color-accent)]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
