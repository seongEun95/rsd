"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  Clock,
  Droplets,
  Pencil,
  Thermometer,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import { PLANT_IMAGES, type Plant } from "@/lib/mock/plants";
import { basicInfo } from "@/lib/mock/plant-detail";

interface Props {
  plant: Plant;
  switchOn: boolean;
  onSwitch: (next: boolean) => void;
}

export function DetailHeader({ plant, switchOn, onSwitch }: Props) {
  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
      <div className="flex items-center gap-3">
        <Link
          href="/plant-list"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
          aria-label="발전소 목록으로"
        >
          <ChevronLeft className="h-4 w-4" />
        </Link>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PLANT_IMAGES[plant.id] ?? PLANT_IMAGES.p001}
          alt=""
          aria-hidden
          className="h-12 w-16 shrink-0 rounded-md object-cover ring-1 ring-inset ring-[var(--color-border-subtle)]"
        />

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-semibold text-[var(--color-text-primary)]">
              {plant.name}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1">
              <Thermometer className="h-3.5 w-3.5 text-[var(--color-accent-glow)]" />
              {basicInfo.temperatureC}°C
            </span>
            <span className="inline-flex items-center gap-1">
              <Droplets className="h-3.5 w-3.5 text-[var(--color-accent-glow)]" />
              {basicInfo.humidity}%
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)]">
              <Clock className="h-3.5 w-3.5" />
              {basicInfo.timestamp}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-2 py-1.5">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">
            Plant Switch:
          </span>
          <SwitchSegment on={switchOn} onChange={onSwitch} />
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit Page
        </button>
      </div>
    </Card>
  );
}

function SwitchSegment({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="relative inline-flex items-center rounded-md bg-[var(--color-bg-surface)] p-0.5 text-xs font-semibold ring-1 ring-inset ring-[var(--color-border-subtle)]">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "absolute inset-y-0.5 w-[calc(50%-2px)] rounded-[5px]",
          on
            ? "left-[calc(50%+0px)] bg-[var(--color-success)]"
            : "left-0.5 bg-[var(--color-danger)]",
        )}
      />
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn(
          "relative z-10 px-3 py-1 transition-colors",
          on ? "text-[var(--color-text-muted)]" : "text-white",
        )}
      >
        OFF
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn(
          "relative z-10 px-3 py-1 transition-colors",
          on ? "text-white" : "text-[var(--color-text-muted)]",
        )}
      >
        ON
      </button>
    </div>
  );
}
