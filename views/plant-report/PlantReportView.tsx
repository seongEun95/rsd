"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  PieChart,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  cardContainer,
  cardItem,
  hoverLift,
  pageVariants,
} from "@/lib/utils/motion";
import { cn } from "@/lib/utils/cn";
import {
  FIELD_LABEL,
  STATUS_LABEL,
  TYPE_LABEL,
  reportHistory,
  type ReportRow,
  type ReportStatus,
} from "@/lib/mock/report";
import { PLANT_IMAGES } from "@/lib/mock/plants";

const PAGE_SIZE = 10;

const STATUS_COLOR: Record<ReportStatus, string> = {
  success: "text-[var(--color-success)]",
  processing: "text-[var(--color-warning)]",
  failed: "text-[var(--color-danger)]",
};

export function PlantReportView() {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(reportHistory.length / PAGE_SIZE));
  const pageData = reportHistory.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  return (
    <motion.section
      initial="initial"
      animate="enter"
      variants={pageVariants}
      className="flex flex-col gap-4"
    >
      <PageHeader title="발전소 리포트" />

      {/* Custom Report card */}
      <motion.div
        variants={cardContainer}
        initial="initial"
        animate="enter"
      >
        <motion.div variants={cardItem}>
          <Card className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_oklab,var(--color-accent)_18%,transparent)] text-[var(--color-accent-glow)]">
                <ClipboardList className="h-7 w-7" strokeWidth={1.6} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                  맞춤 리포트
                </span>
                <Caption>발전소 데이터를 원하는 항목·기간으로 내보냅니다</Caption>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-glow)]"
            >
              생성하기
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Card>
        </motion.div>
      </motion.div>

      {/* Report History */}
      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2">
            <PieChart className="h-4 w-4 text-[var(--color-text-secondary)]" />
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              리포트 이력
            </span>
            <Caption>최근 생성</Caption>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
          >
            <Download className="h-3.5 w-3.5" />
            전체 내보내기
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-base">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] text-left text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                <th className="py-3 pl-5 pr-2 font-medium">발전소</th>
                <th className="px-2 py-3 font-medium w-[90px]">상태</th>
                <th className="px-2 py-3 font-medium w-[110px]">리포트 유형</th>
                <th className="px-2 py-3 font-medium w-[210px] whitespace-nowrap">기간</th>
                <th className="px-2 py-3 font-medium">데이터 항목</th>
                <th className="px-2 py-3 pr-5 font-medium w-[80px] text-right">동작</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((row) => (
                <ReportRowView key={row.id} row={row} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-5 py-3 text-xs text-[var(--color-text-muted)]">
          <span>총 {reportHistory.length}건</span>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)]"
          >
            10/페이지
            <ChevronDown className="h-3 w-3" />
          </button>
          <PageButton onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>
            <ChevronLeft className="h-3.5 w-3.5" />
          </PageButton>
          <PageButton active>{page}</PageButton>
          <PageButton
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </PageButton>
        </div>
      </Card>
    </motion.section>
  );
}

function ReportRowView({ row }: { row: ReportRow }) {
  return (
    <motion.tr
      whileHover={hoverLift.whileHover}
      transition={hoverLift.transition}
      className="border-b border-[var(--color-border-subtle)]/60 last:border-0 transition-colors hover:bg-[var(--color-bg-surface-2)]"
    >
      <td className="py-3 pl-5 pr-2">
        <div className="flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PLANT_IMAGES[row.plantId] ?? PLANT_IMAGES.p001}
            alt=""
            aria-hidden
            className="h-10 w-10 shrink-0 rounded-md object-cover ring-1 ring-inset ring-[var(--color-border-subtle)]"
          />
          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              {row.plantName}
            </span>
            <span className="truncate text-xs text-[var(--color-text-muted)]">
              {row.address}
            </span>
          </div>
        </div>
      </td>
      <td className="px-2 py-3">
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium",
            STATUS_COLOR[row.status],
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.4} />
          {STATUS_LABEL[row.status]}
        </span>
      </td>
      <td className="px-2 py-3">
        <span className="inline-flex items-center rounded-md bg-[var(--color-bg-surface-2)] px-2 py-0.5 text-xs font-medium text-[var(--color-text-secondary)] ring-1 ring-inset ring-[var(--color-border-subtle)]">
          {TYPE_LABEL[row.type]}
        </span>
      </td>
      <td className="px-2 py-3 font-mono text-xs tabular-nums whitespace-nowrap text-[var(--color-text-secondary)]">
        {row.rangeStart} ~ {row.rangeEnd}
      </td>
      <td className="px-2 py-3">
        <div className="flex flex-wrap items-center gap-1">
          {row.fields.map((f) => (
            <span
              key={f}
              className="inline-flex items-center rounded-md bg-[color-mix(in_oklab,var(--color-accent)_15%,transparent)] px-2 py-0.5 text-xs font-medium text-[var(--color-accent-glow)] ring-1 ring-inset ring-[color-mix(in_oklab,var(--color-accent)_30%,transparent)]"
            >
              {FIELD_LABEL[f] ?? f}
            </span>
          ))}
        </div>
      </td>
      <td className="px-2 py-3 pr-5 text-right">
        <button
          type="button"
          aria-label="다운로드"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
        >
          <Download className="h-3.5 w-3.5" />
        </button>
      </td>
    </motion.tr>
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
