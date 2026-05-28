import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface PageHeaderProps {
  /** Page title — h1 */
  title: string;
  /** Optional subtitle / description under the title */
  description?: string;
  /** Right-side action slot (buttons, selects, etc.) */
  actions?: ReactNode;
  className?: string;
}

/**
 * PageHeader — used at the top of each page route.
 * Provides a consistent h1 title + optional description + right-side action slot.
 * Server Component: no interactivity here; interactive elements go in `actions` slot.
 */
export function PageHeader({
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-wrap items-start justify-between gap-4",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
          {title}
        </h1>
        {description && (
          <p className="text-base text-[var(--color-text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
