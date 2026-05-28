"use client";

import { cn } from "@/lib/utils/cn";

type Status = "success" | "warning" | "danger" | "muted";

interface StatusDotProps {
  status: Status;
  /** enable pulsing ring animation */
  pulse?: boolean;
  className?: string;
  /** accessible label for screen readers */
  label?: string;
}

const statusClasses: Record<Status, string> = {
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  danger: "bg-[var(--color-danger)]",
  muted: "bg-[var(--color-text-muted)]",
};

const pulseClasses: Record<Status, string> = {
  success: "ring-[var(--color-success)]",
  warning: "ring-[var(--color-warning)]",
  danger: "ring-[var(--color-danger)]",
  muted: "ring-[var(--color-text-muted)]",
};

export function StatusDot({
  status,
  pulse = false,
  className,
  label,
}: StatusDotProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("relative inline-flex h-2 w-2 shrink-0", className)}
    >
      {pulse && (
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ring-1",
            pulseClasses[status]
          )}
        />
      )}
      <span
        className={cn(
          "relative inline-flex h-2 w-2 rounded-full",
          statusClasses[status]
        )}
      />
    </span>
  );
}
