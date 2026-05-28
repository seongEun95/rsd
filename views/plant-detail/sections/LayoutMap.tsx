"use client";

import { useRef, useState, type WheelEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Copy,
  Eye,
  Globe2,
  Layers,
  Map as MapIcon,
  Maximize2,
  Minus,
  MoveUp,
  Plus,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import {
  getOptimizerInfo,
  panelBlocks,
  type PanelBlock,
  type PanelState,
} from "@/lib/mock/plant-detail";

const FILTER_OPTIONS = [
  "Today Yield (kWh)",
  "Monthly Yield (kWh)",
  "Real-time Power (kW)",
];

const STATE_COLOR: Record<PanelState, string> = {
  on: "var(--color-accent-glow)",
  off: "var(--color-danger)",
  warning: "var(--color-warning)",
  offline: "var(--color-text-muted)",
};

const SELECTED_COLOR = "#FACC15"; // yellow-400

const ZOOM_MIN = 1;
const ZOOM_MAX = 3;
const VIEWBOX_W = 1000;
const VIEWBOX_H = 600;

interface SelectedCell {
  blockId: string;
  cellX: number;
  cellY: number;
  /** viewBox center in unrotated SVG coords */
  vx: number;
  vy: number;
}

export function LayoutMap() {
  const [filterIdx, setFilterIdx] = useState(0);
  const [view, setView] = useState<"map" | "satellite">("map");
  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState<SelectedCell | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.0015;
    setScale((s) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, s + delta)));
  };

  const resetZoom = () => setScale(1);
  const zoomIn = () =>
    setScale((s) => Math.min(ZOOM_MAX, +(s + 0.25).toFixed(2)));
  const zoomOut = () =>
    setScale((s) => Math.max(ZOOM_MIN, +(s - 0.25).toFixed(2)));

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) setSelected(null);
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setFilterIdx((i) => (i + 1) % FILTER_OPTIONS.length)
            }
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)]"
          >
            {FILTER_OPTIONS[filterIdx]}
            <ChevronDown className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-inner)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            Show Timeline
          </button>
        </div>
        <button
          type="button"
          aria-label="레이어"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface-2)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <Layers className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        ref={mapRef}
        className="relative min-h-[420px] w-full flex-1 select-none overflow-hidden bg-[color-mix(in_oklab,var(--color-bg-elevated)_92%,white_8%)]"
        onWheel={onWheel}
        onDoubleClick={resetZoom}
        onClick={handleBackgroundClick}
      >
        {/* Zoom layer (scales map content; UI controls stay outside) */}
        <motion.div
          className="absolute inset-0 origin-center"
          animate={{ scale }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
          style={{ pointerEvents: "none" }}
        >
          <GroundBackdrop />

          {/* Panels SVG */}
          <svg
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            style={{ pointerEvents: "auto" }}
          >
            {panelBlocks.map((block) => (
              <PanelBlockView
                key={block.id}
                block={block}
                selected={selected}
                onSelect={(cell) => setSelected(cell)}
              />
            ))}
          </svg>
        </motion.div>

        {/* Popup overlay (counter-scaled to stay legible) */}
        <AnimatePresence>
          {selected && (
            <OptimizerPopup
              selected={selected}
              onClose={() => setSelected(null)}
              scale={scale}
            />
          )}
        </AnimatePresence>

        {/* Zoom indicator */}
        {scale > 1.01 && (
          <div className="absolute left-3 top-3 z-10 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface)]/90 px-2 py-1 text-xs font-mono tabular-nums text-[var(--color-text-secondary)] ring-1 ring-inset ring-[var(--color-border-subtle)] backdrop-blur">
            {scale.toFixed(1)}x
          </div>
        )}

        {/* Legend */}
        <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-3 rounded-[var(--radius-inner)] bg-[var(--color-bg-surface)]/90 px-3 py-1.5 text-xs ring-1 ring-inset ring-[var(--color-border-subtle)] backdrop-blur">
          <LegendDot color="var(--color-accent-glow)" label="On" />
          <LegendDot color="var(--color-danger)" label="Off" />
          <LegendDot color="var(--color-warning)" label="Warning" />
          <LegendDot color="var(--color-text-muted)" label="Offline" />
        </div>

        {/* Map controls */}
        <div className="absolute right-3 bottom-32 z-10 flex flex-col gap-1.5">
          <MapBtn
            label="확대"
            onClick={zoomIn}
            disabled={scale >= ZOOM_MAX - 0.001}
          >
            <Plus className="h-3.5 w-3.5" />
          </MapBtn>
          <MapBtn
            label="축소"
            onClick={zoomOut}
            disabled={scale <= ZOOM_MIN + 0.001}
          >
            <Minus className="h-3.5 w-3.5" />
          </MapBtn>
          <MapBtn label="저장">
            <MoveUp className="h-3.5 w-3.5" />
          </MapBtn>
          <MapBtn label="중앙" onClick={resetZoom}>
            <Maximize2 className="h-3.5 w-3.5" />
          </MapBtn>
          <MapBtn label="회전">
            <Globe2 className="h-3.5 w-3.5" />
          </MapBtn>
        </div>

        {/* Map/Sat toggle */}
        <div className="absolute right-3 bottom-3 z-10 flex flex-col gap-1.5">
          <ViewToggle
            active={view === "map"}
            onClick={() => setView("map")}
            label="지도"
            icon={<MapIcon className="h-4 w-4" />}
            preview="map"
          />
          <ViewToggle
            active={view === "satellite"}
            onClick={() => setView("satellite")}
            label="위성"
            icon={<Globe2 className="h-4 w-4" />}
            preview="sat"
          />
        </div>
      </div>
    </Card>
  );
}

function PanelBlockView({
  block,
  selected,
  onSelect,
}: {
  block: PanelBlock;
  selected: SelectedCell | null;
  onSelect: (cell: SelectedCell) => void;
}) {
  const rad = (block.rotate * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return (
    <g
      transform={`translate(${block.x * 10},${block.y * 6}) rotate(${block.rotate})`}
    >
      {block.cells.map((c, idx) => {
        const cx = c.x * block.cellW;
        const cy = c.y * block.cellH;
        const isSelected =
          selected?.blockId === block.id &&
          selected.cellX === c.x &&
          selected.cellY === c.y;
        return (
          <g
            key={`${block.id}-${idx}`}
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              // center in unrotated block frame
              const lx = cx + block.cellW / 2;
              const ly = cy + block.cellH / 2;
              // rotate into block-parent (viewBox) frame
              const rx = lx * cos - ly * sin;
              const ry = lx * sin + ly * cos;
              onSelect({
                blockId: block.id,
                cellX: c.x,
                cellY: c.y,
                vx: block.x * 10 + rx,
                vy: block.y * 6 + ry,
              });
            }}
          >
            <rect
              x={cx}
              y={cy}
              width={block.cellW - 1}
              height={block.cellH - 1}
              fill={isSelected ? SELECTED_COLOR : STATE_COLOR[c.state]}
              fillOpacity={isSelected ? 0.95 : 0.75}
              stroke={isSelected ? SELECTED_COLOR : "var(--color-bg-surface)"}
              strokeWidth={isSelected ? 1.8 : 1}
              rx={1.5}
            />
            <text
              x={cx + block.cellW / 2}
              y={cy + block.cellH / 2 + 4}
              textAnchor="middle"
              fontSize={9}
              fill={isSelected ? "#1f2937" : "white"}
              fontWeight={600}
              style={{ pointerEvents: "none" }}
            >
              {c.value}
            </text>
            {c.dot && (
              <circle
                cx={cx + block.cellW / 2}
                cy={cy + block.cellH - 5}
                r={2}
                fill={isSelected ? "#1f2937" : "white"}
                style={{ pointerEvents: "none" }}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

function OptimizerPopup({
  selected,
  onClose,
  scale,
}: {
  selected: SelectedCell;
  onClose: () => void;
  scale: number;
}) {
  const info = getOptimizerInfo(
    selected.blockId,
    selected.cellX,
    selected.cellY,
  );

  // Convert viewBox coords to % of container.
  // Panels SVG uses preserveAspectRatio="xMidYMid meet" so this approximates the cell location.
  const leftPct = (selected.vx / VIEWBOX_W) * 100;
  const topPct = (selected.vy / VIEWBOX_H) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 6 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute z-20 w-[320px] -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-[var(--radius-card)] bg-white p-4 text-xs text-gray-700 shadow-xl ring-1 ring-black/10"
      style={{
        left: `calc(${leftPct}% + ${(selected.vx - VIEWBOX_W / 2) * (scale - 1) * 0}px)`,
        top: `${topPct}%`,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="닫기"
        className="absolute right-2 top-2 rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gray-100">
          <OptimizerIcon />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">Optimizer</span>
            <StatusBadge status={info.status} />
            <button
              type="button"
              aria-label="상세 보기"
              className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-gray-500">
            <span>SN : {info.sn}</span>
            <button
              type="button"
              aria-label="복사"
              className="rounded p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <Copy className="h-3 w-3" />
            </button>
          </div>
          <div className="text-[11px] text-gray-500">
            Updated on{info.updatedAt}
          </div>
        </div>
      </div>

      <div className="my-3 border-t border-dashed border-gray-200" />

      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
        <InfoRow label="Output Voltage(V)" value={info.outputVoltageV} />
        <InfoRow label="Output Current(A)" value={info.outputCurrentA} />
        <InfoRow label="Power(W)" value={info.powerW} />
        <InfoRow label="Device Temperature(°C)" value={info.deviceTempC} />
        <InfoRow label="Today Yield (kWh)" value={info.todayKwh.toFixed(2)} />
        <InfoRow
          label="Cumulative Energy Yield (kWh)"
          value={info.cumulativeKwh.toFixed(1)}
        />
      </div>
    </motion.div>
  );
}

function InfoRow({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="text-gray-500">
      <span>{label} : </span>
      <span className="font-mono font-semibold tabular-nums text-gray-800">
        {value}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: "Online" | "Offline" | "Warning" }) {
  const tone =
    status === "Online"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : status === "Warning"
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : "bg-gray-100 text-gray-600 ring-gray-200";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset",
        tone,
      )}
    >
      {status}
    </span>
  );
}

function OptimizerIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-10 w-10"
      fill="none"
      stroke="#4b5563"
      strokeWidth="1.5"
    >
      <rect x="8" y="14" width="24" height="14" rx="2" fill="#374151" stroke="#374151" />
      <rect x="11" y="16" width="18" height="3" rx="0.5" fill="#9ca3af" />
      <line x1="14" y1="28" x2="14" y2="32" stroke="#4b5563" />
      <line x1="26" y1="28" x2="26" y2="32" stroke="#4b5563" />
      <circle cx="11" cy="22.5" r="0.8" fill="#fbbf24" />
      <circle cx="14" cy="22.5" r="0.8" fill="#fbbf24" />
      <circle cx="17" cy="22.5" r="0.8" fill="#fbbf24" />
    </svg>
  );
}

function GroundBackdrop() {
  return (
    <svg
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="ground" x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            stopColor="var(--color-bg-elevated)"
            stopOpacity="0.6"
          />
          <stop
            offset="100%"
            stopColor="var(--color-bg-surface-2)"
            stopOpacity="0.4"
          />
        </linearGradient>
      </defs>
      <rect width="1000" height="600" fill="url(#ground)" />
      <path
        d="M0,520 L620,260 L1000,80 L1000,160 L640,340 L60,580 Z"
        fill="var(--color-bg-surface)"
        opacity="0.45"
      />
      <path
        d="M0,520 L620,260 L1000,80"
        stroke="var(--color-border-subtle)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M1000,160 L640,340 L60,580"
        stroke="var(--color-border-subtle)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[var(--color-text-secondary)]">
      <span
        className="inline-block h-3 w-3 rounded-sm"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}

function MapBtn({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]/90 text-[var(--color-text-secondary)] backdrop-blur transition-colors hover:text-[var(--color-text-primary)]",
        disabled && "cursor-not-allowed opacity-40 hover:text-[var(--color-text-secondary)]",
      )}
    >
      {children}
    </button>
  );
}

function ViewToggle({
  active,
  onClick,
  label,
  icon,
  preview,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
  preview: "map" | "sat";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-md border bg-[var(--color-bg-surface)]/90 backdrop-blur",
        active
          ? "border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]"
          : "border-[var(--color-border-subtle)]",
      )}
    >
      {preview === "map" ? (
        <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-bg-surface-2)_90%,white_10%)]" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[color-mix(in_oklab,var(--color-success)_50%,black_50%)] to-[color-mix(in_oklab,var(--color-bg-elevated)_80%,black_20%)]" />
      )}
      <span className="relative z-10 text-white/90">{icon}</span>
    </button>
  );
}
