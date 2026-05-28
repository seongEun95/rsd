import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface PillProps {
  children: ReactNode;
  /** active/selected state */
  active?: boolean;
  className?: string;
}

export function Pill({ children, active = false, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] px-3.5 py-1.5 text-sm font-semibold transition-colors",
        active
          ? "bg-[var(--color-accent)] text-white"
          : "bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] ring-1 ring-inset ring-[var(--color-border-strong)]",
        className
      )}
    >
      {children}
    </span>
  );
}
