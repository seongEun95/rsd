"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Plus, X } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { cn } from "@/lib/utils/cn";
import { plants } from "@/lib/mock/plants";
import { COMPARISON_COLORS, comparisonSeries } from "@/lib/mock/workspace";
import { useMounted } from "@/hooks/useMounted";

type Tab = "power" | "yield";

const MAX_SELECTED = 4;

export function PlantComparison() {
  const [open, setOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tab, setTab] = useState<Tab>("power");

  const chartData = useChartData(selectedIds, tab);

  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              발전소 비교
            </span>
            <Caption>최대 {MAX_SELECTED}개</Caption>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-glow)]"
          >
            <Plus className="h-3.5 w-3.5" />
            발전소 선택
          </button>
        </div>

        {selectedIds.length === 0 ? (
          <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-2 rounded-[var(--radius-inner)] border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] py-8">
            <span className="text-xs text-[var(--color-text-muted)]">
              비교할 발전소를 선택하세요
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)]">
              우측 상단 &quot;발전소 선택&quot; 버튼을 눌러 추가합니다
            </span>
          </div>
        ) : (
          <div className="mt-4 flex flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-[var(--radius-pill)] bg-[var(--color-bg-surface-2)] p-1 ring-1 ring-[var(--color-border-subtle)]">
                <TabButton active={tab === "power"} onClick={() => setTab("power")}>
                  출력 분석
                </TabButton>
                <TabButton active={tab === "yield"} onClick={() => setTab("yield")}>
                  단위 발전량
                </TabButton>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedIds.map((id, i) => {
                  const plant = plants.find((p) => p.id === id);
                  if (!plant) return null;
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--color-bg-surface-2)] px-2.5 py-1 text-[11px] text-[var(--color-text-secondary)] ring-1 ring-[var(--color-border-subtle)]"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: COMPARISON_COLORS[i] }}
                      />
                      {plant.name}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex-1">
              <ComparisonChart
                data={chartData}
                selectedIds={selectedIds}
                tab={tab}
                height={260}
              />
            </div>
          </div>
        )}
      </Card>

      <AnimatePresence>
        {open && (
          <ComparisonModal
            selectedIds={selectedIds}
            tab={tab}
            chartData={chartData}
            onTabChange={setTab}
            onChange={setSelectedIds}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function useChartData(selectedIds: string[], tab: Tab) {
  return useMemo(() => {
    if (selectedIds.length === 0) return [];
    const ref = comparisonSeries[selectedIds[0]] ?? [];
    return ref.map((point, i) => {
      const row: Record<string, number | string> = { hour: point.hour };
      selectedIds.forEach((id) => {
        const series = comparisonSeries[id];
        if (!series) return;
        const plant = plants.find((p) => p.id === id);
        const raw = series[i]?.power ?? 0;
        const capacity = plant?.capacityKWp ?? 1;
        row[id] = tab === "power" ? raw : Number((raw / capacity).toFixed(2));
      });
      return row;
    });
  }, [selectedIds, tab]);
}

function ComparisonChart({
  data,
  selectedIds,
  tab,
  height,
}: {
  data: Record<string, number | string>[];
  selectedIds: string[];
  tab: Tab;
  height: number;
}) {
  const mounted = useMounted();
  if (!mounted) return <div style={{ height }} />;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <defs>
          {selectedIds.map((id, i) => (
            <linearGradient key={id} id={`cmp-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COMPARISON_COLORS[i]} stopOpacity={0.45} />
              <stop offset="95%" stopColor={COMPARISON_COLORS[i]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" />
        <XAxis
          dataKey="hour"
          tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: "var(--color-border-subtle)" }}
          interval={3}
        />
        <YAxis
          tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          label={{
            value: tab === "power" ? "W" : "kWh/kWp",
            position: "insideTopLeft",
            offset: 0,
            fill: "var(--color-text-muted)",
            fontSize: 11,
          }}
        />
        <Tooltip
          contentStyle={{
            background: "var(--color-bg-elevated)",
            border: "1px solid var(--color-border-subtle)",
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: "var(--color-text-secondary)" }}
          formatter={(value, name) => {
            const plant = plants.find((p) => p.id === name);
            return [value, plant?.name ?? name];
          }}
        />
        <Legend
          formatter={(value) => {
            const plant = plants.find((p) => p.id === value);
            return (
              <span className="text-xs text-[var(--color-text-secondary)]">
                {plant?.name ?? value}
              </span>
            );
          }}
        />
        {selectedIds.map((id, i) => (
          <Area
            key={id}
            type="monotone"
            dataKey={id}
            stroke={COMPARISON_COLORS[i]}
            strokeWidth={2}
            fill={`url(#cmp-${id})`}
            isAnimationActive
            animationDuration={250}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

function ComparisonModal({
  selectedIds,
  tab,
  chartData,
  onTabChange,
  onChange,
  onClose,
}: {
  selectedIds: string[];
  tab: Tab;
  chartData: Record<string, number | string>[];
  onTabChange: (t: Tab) => void;
  onChange: (ids: string[]) => void;
  onClose: () => void;
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const available = plants.filter((p) => !selectedIds.includes(p.id));

  const addPlant = (id: string) => {
    if (selectedIds.length >= MAX_SELECTED) return;
    onChange([...selectedIds, id]);
    setDropdownOpen(false);
  };

  const removePlant = (id: string) => {
    onChange(selectedIds.filter((x) => x !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 4 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-bg-surface)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-border-subtle)]"
      >
        <header className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-6 py-4">
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
            비교 상세
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                발전소 선택
              </span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  disabled={selectedIds.length >= MAX_SELECTED}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-2 text-xs text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)]",
                    selectedIds.length >= MAX_SELECTED && "cursor-not-allowed opacity-50",
                  )}
                >
                  {selectedIds.length >= MAX_SELECTED
                    ? `최대 ${MAX_SELECTED}개 선택됨`
                    : "발전소 선택"}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      dropdownOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence>
                  {dropdownOpen && available.length > 0 && (
                    <motion.ul
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 top-full z-10 mt-1 overflow-hidden rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] shadow-[0_16px_36px_-16px_rgba(0,0,0,0.5)]"
                    >
                      {available.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => addPlant(p.id)}
                            className="flex w-full items-center justify-between px-3 py-2 text-left text-xs text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-surface-2)]"
                          >
                            <span>{p.name}</span>
                            <span className="font-mono tabular-nums text-[var(--color-text-muted)]">
                              {p.capacityKWp}kWp
                            </span>
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                선택된 발전소
              </span>
              <div className="flex min-h-[140px] flex-col gap-2 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] p-3">
                {selectedIds.length === 0 ? (
                  <span className="m-auto text-xs text-[var(--color-text-muted)]">
                    선택된 발전소 없음
                  </span>
                ) : (
                  selectedIds.map((id, i) => {
                    const plant = plants.find((p) => p.id === id);
                    if (!plant) return null;
                    return (
                      <motion.div
                        key={id}
                        layout
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center justify-between gap-2 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface)] px-3 py-2 ring-1 ring-[var(--color-border-subtle)]"
                      >
                        <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--color-text-primary)]">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ background: COMPARISON_COLORS[i] }}
                          />
                          <span className="truncate">{plant.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePlant(id)}
                          aria-label="제거"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-surface-2)] hover:text-[var(--color-text-primary)]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="inline-flex w-fit rounded-[var(--radius-pill)] bg-[var(--color-bg-surface-2)] p-1 ring-1 ring-[var(--color-border-subtle)]">
              <TabButton active={tab === "power"} onClick={() => onTabChange("power")}>
                출력 분석
              </TabButton>
              <TabButton active={tab === "yield"} onClick={() => onTabChange("yield")}>
                단위 발전량
              </TabButton>
            </div>

            <div className="min-h-[360px] flex-1 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-4">
              {selectedIds.length === 0 ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-1 text-[var(--color-text-muted)]">
                  <span className="text-sm">데이터 없음</span>
                  <span className="text-xs">왼쪽에서 발전소를 선택하세요</span>
                </div>
              ) : (
                <ComparisonChart
                  data={chartData}
                  selectedIds={selectedIds}
                  tab={tab}
                  height={360}
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-[var(--radius-pill)] px-4 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "bg-[var(--color-accent)] text-white shadow-[0_4px_14px_-6px_var(--color-accent)]"
          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
      )}
    >
      {children}
    </button>
  );
}
