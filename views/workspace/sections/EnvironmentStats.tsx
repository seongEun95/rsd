"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Caption } from "@/components/ui/SectionTitle";
import { cardItem } from "@/lib/utils/motion";
import { envStats } from "@/lib/mock/workspace";

export function EnvironmentStats() {
  return (
    <motion.div variants={cardItem} className="h-full">
      <Card className="relative flex h-full flex-col overflow-hidden p-5">
        {/* Background sky gradient */}
        <div
          aria-hidden
          className="absolute inset-0 -z-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--color-accent) 14%, transparent) 0%, transparent 55%), radial-gradient(80% 65% at 80% 100%, color-mix(in oklab, var(--color-success) 26%, transparent), transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            환경 기여
          </span>
          <Caption>누적</Caption>
        </div>

        {/* Stat chips */}
        <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
          {envStats.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.25 }}
              className="rounded-[var(--radius-inner)] bg-[color-mix(in_oklab,var(--color-bg-surface)_85%,transparent)] px-3 py-2.5 ring-1 ring-[var(--color-border-subtle)] backdrop-blur-sm"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-xl font-bold tabular-nums tracking-tight text-[var(--color-text-primary)]">
                  {s.value}
                </span>
                <span className="text-xs font-medium text-[var(--color-text-muted)]">
                  {s.unit}
                </span>
              </div>
              <span className="text-xs text-[var(--color-text-secondary)]">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Infographic scene */}
        <div className="relative z-10 mt-3 flex-1">
          <EcoScene />
        </div>
      </Card>
    </motion.div>
  );
}

function EcoScene() {
  return (
    <svg
      viewBox="0 0 320 150"
      preserveAspectRatio="xMidYEnd meet"
      className="h-full w-full"
      role="img"
      aria-label="친환경 인포그래픽"
    >
      <defs>
        <linearGradient id="eco-hill-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-success)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--color-success)" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="eco-hill-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-glow)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="eco-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-glow)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <radialGradient id="eco-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sun glow */}
      <circle cx="58" cy="42" r="32" fill="url(#eco-sun)" />
      <motion.circle
        cx="58"
        cy="42"
        r="11"
        fill="var(--color-chart-1)"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Clouds */}
      <g fill="var(--color-text-primary)" opacity="0.18">
        <ellipse cx="140" cy="34" rx="18" ry="6" />
        <ellipse cx="152" cy="30" rx="12" ry="5" />
        <ellipse cx="240" cy="46" rx="20" ry="6" />
        <ellipse cx="254" cy="42" rx="11" ry="5" />
      </g>

      {/* Back hill */}
      <path
        d="M0,110 C60,80 110,95 170,82 C220,72 270,90 320,80 L320,150 L0,150 Z"
        fill="url(#eco-hill-2)"
      />

      {/* Wind turbine 1 */}
      <g transform="translate(40,72)">
        <rect x="-1.4" y="0" width="2.8" height="48" fill="var(--color-text-secondary)" opacity="0.55" />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "0px 0px" }}
        >
          <path d="M0,0 L2,-18 L-2,-18 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <path d="M0,0 L16,9 L16,5 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <path d="M0,0 L-16,9 L-16,5 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <circle r="2" fill="var(--color-accent-glow)" />
        </motion.g>
      </g>

      {/* Wind turbine 2 */}
      <g transform="translate(280,68)">
        <rect x="-1.2" y="0" width="2.4" height="44" fill="var(--color-text-secondary)" opacity="0.55" />
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "0px 0px" }}
        >
          <path d="M0,0 L1.6,-15 L-1.6,-15 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <path d="M0,0 L14,8 L14,4 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <path d="M0,0 L-14,8 L-14,4 Z" fill="var(--color-text-primary)" opacity="0.85" />
          <circle r="1.6" fill="var(--color-accent-glow)" />
        </motion.g>
      </g>

      {/* Front hill */}
      <path
        d="M0,128 C50,108 110,124 170,116 C220,108 270,124 320,118 L320,150 L0,150 Z"
        fill="url(#eco-hill-1)"
      />

      {/* Trees */}
      <Tree x={92} y={132} scale={1} />
      <Tree x={108} y={134} scale={0.75} />
      <Tree x={210} y={134} scale={0.85} />
      <Tree x={224} y={132} scale={1} />

      {/* Solar panel */}
      <g transform="translate(150,108)">
        <rect x="-1.2" y="12" width="2.4" height="14" fill="var(--color-text-secondary)" opacity="0.65" />
        <g transform="rotate(-18)">
          <rect
            x="-22"
            y="-2"
            width="44"
            height="16"
            rx="1.5"
            fill="url(#eco-panel)"
            stroke="var(--color-bg-surface)"
            strokeWidth="0.6"
          />
          <line x1="-22" y1="6" x2="22" y2="6" stroke="var(--color-bg-surface)" strokeWidth="0.6" />
          <line x1="-11" y1="-2" x2="-11" y2="14" stroke="var(--color-bg-surface)" strokeWidth="0.6" />
          <line x1="0" y1="-2" x2="0" y2="14" stroke="var(--color-bg-surface)" strokeWidth="0.6" />
          <line x1="11" y1="-2" x2="11" y2="14" stroke="var(--color-bg-surface)" strokeWidth="0.6" />
        </g>
        {/* sparkles */}
        <motion.circle
          cx="6"
          cy="-2"
          r="1.2"
          fill="white"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="-8"
          cy="2"
          r="1"
          fill="white"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2.2, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>
    </svg>
  );
}

function Tree({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <rect x="-0.8" y="-6" width="1.6" height="6" fill="var(--color-text-secondary)" opacity="0.7" />
      <path
        d="M0,-22 L7,-8 L4,-8 L8,-2 L-8,-2 L-4,-8 L-7,-8 Z"
        fill="var(--color-success)"
        opacity="0.85"
      />
    </g>
  );
}
