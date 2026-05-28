import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** danger glow variant for alert/critical cards */
  variant?: "default" | "danger" | "accent";
}

export function Card({ children, className, variant = "default" }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border bg-[var(--color-bg-surface)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_0_0_1px_var(--color-border-subtle)]",
        variant === "danger" &&
          "border-[var(--color-danger)] shadow-[0_0_0_1px_var(--color-danger),0_0_24px_-8px_var(--color-danger)]",
        variant === "accent" &&
          "border-[var(--color-accent)] shadow-[0_0_0_1px_var(--color-accent),0_0_24px_-8px_var(--color-accent)]",
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-[var(--color-border-subtle)] px-5 py-4",
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3
      className={cn(
        "text-sm font-semibold tracking-tight text-[var(--color-text-primary)]",
        className
      )}
    >
      {children}
    </h3>
  );
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className }: CardBodyProps) {
  return (
    <div className={cn("px-5 py-4", className)}>{children}</div>
  );
}
