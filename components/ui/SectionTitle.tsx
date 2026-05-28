import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3" | "h4";
}

export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: SectionTitleProps) {
  return (
    <Tag
      className={cn(
        "text-lg font-semibold tracking-tight text-[var(--color-text-primary)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface CaptionProps {
  children: ReactNode;
  className?: string;
}

export function Caption({ children, className }: CaptionProps) {
  return (
    <span
      className={cn(
        "text-sm leading-normal text-[var(--color-text-secondary)]",
        className
      )}
    >
      {children}
    </span>
  );
}
