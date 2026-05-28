"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Search,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { fadeIn, pageVariants } from "@/lib/utils/motion";
import { cn } from "@/lib/utils/cn";
import {
  ALARM_LEVEL_OPTIONS,
  ALARM_TABS,
  ALARM_TYPE_OPTIONS,
  DEVICE_TYPE_OPTIONS,
  LEVEL_LABEL,
  PLANT_OPTIONS,
  activeAlarms,
  historicalAlarms,
  type AlarmLevel,
  type AlarmRow,
  type AlarmTab,
} from "@/lib/mock/alarms";

const PAGE_SIZE = 30;

const LEVEL_BADGE: Record<AlarmLevel, string> = {
  critical:
    "bg-[color-mix(in_oklab,var(--color-danger)_15%,transparent)] text-[var(--color-danger)] ring-[color-mix(in_oklab,var(--color-danger)_30%,transparent)]",
  major:
    "bg-[color-mix(in_oklab,var(--color-warning)_15%,transparent)] text-[var(--color-warning)] ring-[color-mix(in_oklab,var(--color-warning)_30%,transparent)]",
  minor:
    "bg-[color-mix(in_oklab,var(--color-accent)_15%,transparent)] text-[var(--color-accent-glow)] ring-[color-mix(in_oklab,var(--color-accent)_30%,transparent)]",
  info: "bg-[var(--color-bg-surface-2)] text-[var(--color-text-muted)] ring-[var(--color-border-subtle)]",
};

export function AlarmListView() {
  const [tab, setTab] = useState<AlarmTab>("active");
  const [plant, setPlant] = useState("all");
  const [deviceType, setDeviceType] = useState("all");
  const [deviceSn, setDeviceSn] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [alarmType, setAlarmType] = useState("all");
  const [level, setLevel] = useState<AlarmLevel | "all">("all");
  const [page, setPage] = useState(1);

  const source = tab === "active" ? activeAlarms : historicalAlarms;

  const filtered = useMemo(() => {
    return source.filter((a) => {
      if (plant !== "all" && a.plant.toLowerCase() !== plant.toLowerCase()) {
        // PLANT_OPTIONS uses ids; quick contains check since mock plant is name
      }
      if (level !== "all" && a.level !== level) return false;
      if (
        deviceSn.trim() &&
        !a.deviceSn.toLowerCase().includes(deviceSn.trim().toLowerCase())
      )
        return false;
      return true;
    });
  }, [source, plant, level, deviceSn]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const reset = () => {
    setPlant("all");
    setDeviceType("all");
    setDeviceSn("");
    setStart("");
    setEnd("");
    setAlarmType("all");
    setLevel("all");
    setPage(1);
  };

  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex flex-col gap-4"
    >
      <PageHeader title="알람" />

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-[var(--color-border-subtle)]">
        {ALARM_TABS.map((t) => {
          const active = tab === t.value;
          return (
            <button
              key={t.value}
              type="button"
              onClick={() => {
                setTab(t.value);
                setPage(1);
              }}
              className={cn(
                "relative -mb-px py-2.5 text-sm font-medium transition-colors",
                active
                  ? "text-[var(--color-accent-glow)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
              )}
            >
              {t.label}
              {active && (
                <motion.span
                  layoutId="alarm-tab-active"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[var(--color-accent-glow)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
          <Select
            value={plant}
            options={PLANT_OPTIONS}
            placeholder="전체 발전소"
            onChange={(v) => {
              setPlant(v);
              setPage(1);
            }}
          />
          <Select
            value={deviceType}
            options={DEVICE_TYPE_OPTIONS}
            placeholder="디바이스 유형"
            onChange={(v) => {
              setDeviceType(v);
              setPage(1);
            }}
          />
          <TextInput
            value={deviceSn}
            placeholder="디바이스 SN"
            onChange={(v) => {
              setDeviceSn(v);
              setPage(1);
            }}
          />
          <DateRange
            start={start}
            end={end}
            onStartChange={setStart}
            onEndChange={setEnd}
          />

          <Select
            value={alarmType}
            options={ALARM_TYPE_OPTIONS}
            placeholder="알람 유형"
            onChange={(v) => {
              setAlarmType(v);
              setPage(1);
            }}
          />
          <Select
            value={level}
            options={ALARM_LEVEL_OPTIONS as { value: string; label: string }[]}
            placeholder="알람 등급"
            onChange={(v) => {
              setLevel(v as AlarmLevel | "all");
              setPage(1);
            }}
          />

          <div className="flex items-center gap-2 md:col-span-2 xl:col-span-2">
            <button
              type="button"
              onClick={() => setPage(1)}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-glow)]"
            >
              <Search className="h-3.5 w-3.5" />
              검색
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-5 py-2 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
            >
              초기화
            </button>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-base">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                <th className="py-3.5 pl-5 pr-2 font-medium w-[80px]">ID</th>
                <th className="px-2 py-3.5 font-medium w-[160px]">디바이스 SN</th>
                <th className="px-2 py-3.5 font-medium">발전소</th>
                <th className="px-2 py-3.5 font-medium w-[120px]">디바이스 유형</th>
                <th className="px-2 py-3.5 font-medium w-[100px]">알람 등급</th>
                <th className="px-2 py-3.5 font-medium w-[120px]">알람 유형</th>
                <th className="px-2 py-3.5 font-medium w-[170px]">알람 시각</th>
                <th className="px-2 py-3.5 pr-5 font-medium w-[80px] text-right">동작</th>
              </tr>
            </thead>
            <AnimatePresence mode="wait">
              <motion.tbody
                key={`${tab}-${plant}-${level}-${deviceSn}-${safePage}`}
                variants={fadeIn}
                initial="initial"
                animate="enter"
                exit="exit"
              >
                {pageData.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-20">
                      <EmptyState />
                    </td>
                  </tr>
                ) : (
                  pageData.map((a, idx) => (
                    <AlarmRowView
                      key={a.id}
                      row={a}
                      index={(safePage - 1) * PAGE_SIZE + idx + 1}
                    />
                  ))
                )}
              </motion.tbody>
            </AnimatePresence>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-5 py-3 text-xs text-[var(--color-text-muted)]">
          <span>총 {filtered.length}건</span>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)]"
          >
            30/페이지
            <ChevronDown className="h-3 w-3" />
          </button>
          <PageButton onClick={() => setPage(Math.max(1, safePage - 1))} disabled={safePage === 1}>
            <ChevronLeft className="h-3.5 w-3.5" />
          </PageButton>
          <PageButton active>{safePage}</PageButton>
          <PageButton
            onClick={() => setPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </PageButton>
          <span>이동</span>
          <input
            type="number"
            className="w-12 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2 py-1 text-center text-xs text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
            defaultValue={safePage}
            min={1}
            max={totalPages}
            onBlur={(e) => {
              const n = parseInt(e.target.value, 10);
              if (!Number.isNaN(n)) setPage(Math.min(Math.max(1, n), totalPages));
            }}
          />
        </div>
      </Card>
    </motion.section>
  );
}

/* ---------- subcomponents ---------- */

function Select({
  value,
  options,
  placeholder,
  onChange,
}: {
  value: string;
  options: { value: string; label: string }[];
  placeholder: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-2 pr-8 text-xs text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
        aria-label={placeholder}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-text-muted)]" />
    </div>
  );
}

function TextInput({
  value,
  placeholder,
  onChange,
}: {
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-2 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:outline-none"
    />
  );
}

function DateRange({
  start,
  end,
  onStartChange,
  onEndChange,
}: {
  start: string;
  end: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-2.5 py-1.5">
      <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
      <input
        type="date"
        value={start}
        onChange={(e) => onStartChange(e.target.value)}
        className="w-full bg-transparent text-xs text-[var(--color-text-primary)] focus:outline-none [color-scheme:dark]"
        placeholder="시작일"
        aria-label="시작일"
      />
      <span className="text-xs text-[var(--color-text-muted)]">~</span>
      <input
        type="date"
        value={end}
        onChange={(e) => onEndChange(e.target.value)}
        className="w-full bg-transparent text-xs text-[var(--color-text-primary)] focus:outline-none [color-scheme:dark]"
        placeholder="종료일"
        aria-label="종료일"
      />
    </div>
  );
}

function AlarmRowView({ row, index }: { row: AlarmRow; index: number }) {
  return (
    <tr className="border-b border-[var(--color-border-subtle)]/60 last:border-0 transition-colors hover:bg-[var(--color-bg-surface-2)]">
      <td className="py-3 pl-5 pr-2 font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
        {index.toString().padStart(4, "0")}
      </td>
      <td className="px-2 py-3 font-mono text-xs tabular-nums text-[var(--color-text-secondary)]">
        {row.deviceSn}
      </td>
      <td className="px-2 py-3 text-sm text-[var(--color-text-primary)]">
        {row.plant}
      </td>
      <td className="px-2 py-3 text-xs text-[var(--color-text-secondary)]">
        {row.deviceType}
      </td>
      <td className="px-2 py-3">
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset",
            LEVEL_BADGE[row.level],
          )}
        >
          {LEVEL_LABEL[row.level]}
        </span>
      </td>
      <td className="px-2 py-3 text-xs text-[var(--color-text-secondary)]">
        {row.type}
      </td>
      <td className="px-2 py-3 font-mono text-xs tabular-nums text-[var(--color-text-secondary)]">
        {row.time}
      </td>
      <td className="px-2 py-3 pr-5 text-right">
        <button
          type="button"
          className="text-xs font-medium text-[var(--color-accent-glow)] transition-colors hover:text-[var(--color-accent)]"
        >
          상세
        </button>
      </td>
    </tr>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-[var(--color-text-muted)]">
      <Inbox className="h-9 w-9" strokeWidth={1.4} />
      <span className="text-sm">데이터 없음</span>
    </div>
  );
}

function PageButton({
  children,
  active,
  disabled,
  onClick,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex h-7 min-w-[28px] items-center justify-center rounded-[var(--radius-inner)] border px-2 text-xs font-medium transition-colors",
        active
          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
          : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
        disabled && "cursor-not-allowed opacity-40",
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
