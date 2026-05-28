import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "success" | "warning" | "danger" | "accent" | "muted";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success:
    "bg-[color-mix(in_oklab,var(--color-success)_28%,transparent)] text-[var(--color-success)] ring-[color-mix(in_oklab,var(--color-success)_55%,transparent)]",
  warning:
    "bg-[color-mix(in_oklab,var(--color-warning)_28%,transparent)] text-[var(--color-warning)] ring-[color-mix(in_oklab,var(--color-warning)_55%,transparent)]",
  danger:
    "bg-[color-mix(in_oklab,var(--color-danger)_28%,transparent)] text-[var(--color-danger)] ring-[color-mix(in_oklab,var(--color-danger)_55%,transparent)]",
  accent:
    "bg-[color-mix(in_oklab,var(--color-accent)_28%,transparent)] text-[var(--color-accent-glow)] ring-[color-mix(in_oklab,var(--color-accent)_55%,transparent)]",
  muted:
    "bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] ring-[var(--color-border-strong)]",
};

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-3 py-1 text-xs font-semibold leading-none ring-1 ring-inset",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
