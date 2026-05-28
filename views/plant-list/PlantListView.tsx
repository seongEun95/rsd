"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertOctagon,
  AlertTriangle,
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  CirclePause,
  Cloud,
  HelpCircle,
  Plus,
  Search,
  Thermometer,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  cardContainer,
  cardItem,
  fadeIn,
  hoverLift,
  pageVariants,
} from "@/lib/utils/motion";
import { cn } from "@/lib/utils/cn";
import {
  PLANT_IMAGES,
  PLANT_TYPE_OPTIONS,
  REGION_OPTIONS,
  STATUS_LABEL,
  plants,
  plantSummary,
  type Plant,
  type PlantType,
} from "@/lib/mock/plants";

const PAGE_SIZE = 10;

export function PlantListView() {
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState<PlantType | "전체">("전체");
  const [region, setRegion] = useState("전체");
  const [sn, setSn] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return plants.filter((p) => {
      if (type !== "전체" && p.type !== type) return false;
      if (kw && !`${p.name} ${p.address}`.toLowerCase().includes(kw)) return false;
      if (sn.trim() && !p.id.toLowerCase().includes(sn.trim().toLowerCase()))
        return false;
      return true;
    });
  }, [keyword, type, sn]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const search = () => setPage(1);
  const reset = () => {
    setKeyword("");
    setType("전체");
    setRegion("전체");
    setSn("");
    setPage(1);
  };

  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex flex-col gap-4"
    >
      <PageHeader title="발전소 목록" />

      {/* Summary 4 cards */}
      <motion.div
        variants={cardContainer}
        initial="initial"
        animate="enter"
        className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCard title="발전소 통계">
          <SummaryTwoColumn
            left={{ label: "발전소", value: `${plantSummary.plants.total}`, sub: "개소", icon: <CircleDot className="h-3.5 w-3.5" /> }}
            right={{ label: "용량", value: `${plantSummary.plants.capacityKWp}`, sub: "kWp", icon: <Plus className="h-3.5 w-3.5" /> }}
          />
        </SummaryCard>

        <SummaryCard title="발전소 상태">
          <SummaryTwoColumn
            left={{ label: "온라인", value: `${plantSummary.status.online}`, sub: "개소", icon: <CircleDot className="h-3.5 w-3.5 text-[var(--color-success)]" />, color: "text-[var(--color-success)]" }}
            right={{ label: "오프라인", value: `${plantSummary.status.offline}`, sub: "개소", icon: <CirclePause className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />, color: "text-[var(--color-text-muted)]" }}
          />
        </SummaryCard>

        <SummaryCard
          title="건강도 분석"
          info={
            <span className="inline-flex items-center gap-0.5 text-[var(--color-text-muted)]">
              <HelpCircle className="h-3 w-3" />
            </span>
          }
        >
          <div className="grid grid-cols-3 gap-2">
            <HealthCell label="Score 90" value={plantSummary.health.score90} tone="success" />
            <HealthCell label="80–90" value={plantSummary.health.score80to90} tone="warning" />
            <HealthCell label="80 미만" value={plantSummary.health.scoreUnder80} tone="danger" />
          </div>
        </SummaryCard>

        <SummaryCard title="장애 정보">
          <SummaryTwoColumn
            left={{ label: "경고", value: `${plantSummary.fault.warning}`, sub: "개소", icon: <AlertTriangle className="h-3.5 w-3.5 text-[var(--color-warning)]" />, color: "text-[var(--color-warning)]" }}
            right={{ label: "미처리", value: `${plantSummary.fault.unprocessed}`, sub: "개소", icon: <AlertOctagon className="h-3.5 w-3.5 text-[var(--color-danger)]" />, color: "text-[var(--color-danger)]" }}
          />
        </SummaryCard>
      </motion.div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={keyword || "전체 발전소"}
            placeholder="전체 발전소"
            onClick={() => {}}
          />
          <FilterInput
            value={keyword}
            onChange={setKeyword}
            placeholder="발전소명 또는 주소"
            withChevron
          />
          <FilterSelect
            value={type === "전체" ? "유형 선택" : PLANT_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? ""}
            placeholder="유형 선택"
            onClick={() => {
              const idx = PLANT_TYPE_OPTIONS.findIndex((o) => o.value === type);
              const next = PLANT_TYPE_OPTIONS[(idx + 1) % PLANT_TYPE_OPTIONS.length];
              setType(next.value);
              setPage(1);
            }}
          />
          <FilterSelect
            value={region === "전체" ? "국가/지역" : REGION_OPTIONS.find((o) => o.value === region)?.label ?? ""}
            placeholder="국가/지역"
            onClick={() => {
              const idx = REGION_OPTIONS.findIndex((o) => o.value === region);
              const next = REGION_OPTIONS[(idx + 1) % REGION_OPTIONS.length];
              setRegion(next.value);
              setPage(1);
            }}
          />
          <FilterInput
            value={sn}
            onChange={setSn}
            placeholder="디바이스 SN"
          />
          <button
            type="button"
            onClick={search}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-glow)]"
          >
            <Search className="h-3.5 w-3.5" />
            검색
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-4 py-2 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            초기화
          </button>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] text-base">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                <th className="py-3.5 pl-5 pr-2 font-medium">발전소 / 지역</th>
                <th className="px-2 py-3.5 font-medium w-[110px]">기상</th>
                <th className="px-2 py-3.5 font-medium w-[150px]">용량 / 유형</th>
                <th className="px-2 py-3.5 font-medium w-[110px]">금일 발전(kWh)</th>
                <th className="px-2 py-3.5 font-medium w-[130px]">누적 발전(kWh)</th>
                <th className="px-2 py-3.5 font-medium w-[140px]">디바이스</th>
                <th className="px-2 py-3.5 font-medium w-[110px]">상태</th>
                <th className="px-2 py-3.5 pr-5 font-medium w-[60px]">동작</th>
              </tr>
            </thead>
            <AnimatePresence mode="wait">
              <motion.tbody
                key={`${keyword}-${type}-${region}-${sn}-${safePage}`}
                variants={fadeIn}
                initial="initial"
                animate="enter"
                exit="exit"
              >
                {pageData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-16 text-center text-sm text-[var(--color-text-muted)]"
                    >
                      검색 결과가 없습니다.
                    </td>
                  </tr>
                ) : (
                  pageData.map((p) => <PlantRow key={p.id} plant={p} />)
                )}
              </motion.tbody>
            </AnimatePresence>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-5 py-3 text-xs text-[var(--color-text-muted)]">
          <span>총 {filtered.length}건</span>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)]"
          >
            10/페이지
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

function SummaryCard({
  title,
  info,
  children,
}: {
  title: string;
  info?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={cardItem}>
      <Card className="flex h-full flex-col p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            {title}
          </span>
          {info}
        </div>
        {children}
      </Card>
    </motion.div>
  );
}

function SummaryTwoColumn({
  left,
  right,
}: {
  left: SummaryCell;
  right: SummaryCell;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <SummaryCellView cell={left} />
      <SummaryCellView cell={right} />
    </div>
  );
}

interface SummaryCell {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  color?: string;
}

function SummaryCellView({ cell }: { cell: SummaryCell }) {
  return (
    <div className="rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3">
      <div className="flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
        {cell.icon}
        {cell.label}
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <span
          className={cn(
            "font-mono text-xl font-bold tabular-nums tracking-tight",
            cell.color ?? "text-[var(--color-text-primary)]",
          )}
        >
          {cell.value}
        </span>
        <span className="text-xs text-[var(--color-text-muted)]">{cell.sub}</span>
      </div>
    </div>
  );
}

function HealthCell({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "success" | "warning" | "danger";
}) {
  const color = {
    success: "text-[var(--color-success)]",
    warning: "text-[var(--color-warning)]",
    danger: "text-[var(--color-danger)]",
  }[tone];

  return (
    <div className="rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-3">
      <Caption>{label}</Caption>
      <span
        className={cn(
          "mt-1 block font-mono text-xl font-bold tabular-nums tracking-tight",
          color,
        )}
      >
        {value}
      </span>
      <span className="text-xs text-[var(--color-text-muted)]">개소</span>
    </div>
  );
}

function FilterSelect({
  value,
  placeholder,
  onClick,
}: {
  value: string;
  placeholder: string;
  onClick?: () => void;
}) {
  const isPlaceholder = !value || value === placeholder;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex min-w-[140px] items-center justify-between gap-2 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-2 text-xs transition-colors hover:border-[var(--color-border-strong)]",
        isPlaceholder
          ? "text-[var(--color-text-muted)]"
          : "text-[var(--color-text-primary)]",
      )}
    >
      <span className="truncate">{isPlaceholder ? placeholder : value}</span>
      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
    </button>
  );
}

function FilterInput({
  value,
  onChange,
  placeholder,
  withChevron,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  withChevron?: boolean;
}) {
  return (
    <div className="relative inline-flex min-w-[160px]">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] py-2 pl-3 pr-7 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:outline-none"
      />
      {withChevron && (
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-text-muted)]" />
      )}
    </div>
  );
}

function PlantRow({ plant: p }: { plant: Plant }) {
  return (
    <motion.tr
      whileHover={hoverLift.whileHover}
      transition={hoverLift.transition}
      className="border-b border-[var(--color-border-subtle)]/60 last:border-0 transition-colors hover:bg-[var(--color-bg-surface-2)]"
    >
      <td className="py-3 pl-5 pr-2">
        <Link
          href={`/plant-list/${p.id}`}
          className="flex items-start gap-3 group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PLANT_IMAGES[p.id] ?? PLANT_IMAGES.p001}
            alt=""
            aria-hidden
            className="h-10 w-14 shrink-0 rounded-md object-cover ring-1 ring-inset ring-[var(--color-border-subtle)]"
          />
          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
              {p.name}
            </span>
            <span className="truncate text-xs text-[var(--color-text-muted)]">
              {p.address}
            </span>
          </div>
        </Link>
      </td>
      <td className="px-2 py-3">
        <span className="inline-flex items-center gap-1 text-xs text-[var(--color-text-secondary)]">
          {p.tempC >= 25 ? (
            <Thermometer className="h-3.5 w-3.5 text-[var(--color-warning)]" />
          ) : (
            <Cloud className="h-3.5 w-3.5 text-[var(--color-accent-glow)]" />
          )}
          {p.tempC}°C
        </span>
      </td>
      <td className="px-2 py-3">
        <div className="flex flex-col">
          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--color-text-primary)]">
            {p.capacityKWp}
            <span className="ml-1 text-xs font-normal text-[var(--color-text-muted)]">
              kWp
            </span>
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            {p.type}
          </span>
        </div>
      </td>
      <td className="px-2 py-3 font-mono text-sm tabular-nums text-[var(--color-text-primary)]">
        {p.todayKwh.toLocaleString("ko-KR")}
      </td>
      <td className="px-2 py-3 font-mono text-sm tabular-nums text-[var(--color-text-primary)]">
        {p.cumulativeKwh.toLocaleString("ko-KR")}
      </td>
      <td className="px-2 py-3">
        <div className="flex flex-wrap items-center gap-1">
          {p.devices.map((d) => (
            <DeviceTagBadge key={d} tag={d} />
          ))}
        </div>
      </td>
      <td className="px-2 py-3">
        <StatusPill status={p.status} />
      </td>
      <td className="px-2 py-3 pr-5">
        <button
          type="button"
          aria-label={p.bookmarked ? "북마크 해제" : "북마크"}
          className={cn(
            "rounded-md p-1 transition-colors",
            p.bookmarked
              ? "text-[var(--color-warning)]"
              : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]",
          )}
        >
          <Bookmark className="h-4 w-4" strokeWidth={2} />
        </button>
      </td>
    </motion.tr>
  );
}

function DeviceTagBadge({ tag }: { tag: "옵티마이저" | "차단기" }) {
  const isOptimizer = tag === "옵티마이저";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold tracking-tight ring-1 ring-inset",
        isOptimizer
          ? "bg-[color-mix(in_oklab,var(--color-success)_22%,transparent)] text-[var(--color-success)] ring-[color-mix(in_oklab,var(--color-success)_50%,transparent)]"
          : "bg-[color-mix(in_oklab,var(--color-chart-4)_26%,transparent)] text-[var(--color-chart-4)] ring-[color-mix(in_oklab,var(--color-chart-4)_55%,transparent)]",
      )}
    >
      {tag}
    </span>
  );
}

function StatusPill({ status }: { status: "online" | "offline" }) {
  const isOn = status === "online";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        isOn
          ? "bg-[color-mix(in_oklab,var(--color-success)_15%,transparent)] text-[var(--color-success)] ring-[color-mix(in_oklab,var(--color-success)_30%,transparent)]"
          : "bg-[var(--color-bg-surface-2)] text-[var(--color-text-muted)] ring-[var(--color-border-subtle)]",
      )}
    >
      {isOn ? (
        <CircleDot className="h-3 w-3" strokeWidth={2.4} />
      ) : (
        <CirclePause className="h-3 w-3" strokeWidth={2.4} />
      )}
      {STATUS_LABEL[status]}
    </span>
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
