"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useTransform, animate, motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface KpiNumberProps {
  /** numeric target value */
  value: number;
  /** number of decimal places */
  decimals?: number;
  /** unit string appended after the number, e.g. "kWh", "%" */
  unit?: string;
  /** additional className for the outer wrapper */
  className?: string;
  /** Tailwind size class for the number text, defaults to text-4xl */
  size?: string;
  /** animation duration in seconds, defaults to 0.4 */
  duration?: number;
}

export function KpiNumber({
  value,
  decimals = 2,
  unit,
  className,
  size = "text-4xl",
  duration = 0.4,
}: KpiNumberProps) {
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => v.toFixed(decimals));
  const prevRef = useRef(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => motionVal.set(latest),
    });
    prevRef.current = value;
    return controls.stop;
  }, [value, duration, motionVal]);

  return (
    <span className={cn("inline-flex items-baseline gap-1 tabular-nums", className)}>
      <motion.span
        className={cn(
          "font-bold tracking-tight text-[var(--color-text-primary)]",
          size
        )}
      >
        {display}
      </motion.span>
      {unit && (
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">
          {unit}
        </span>
      )}
    </span>
  );
}
