"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { energyFlow } from "@/lib/mock/plant-detail";
import { SectionTitleRow } from "./BasicInfoCard";

export function EnergyFlow() {
  return (
    <Card className="flex h-full flex-col p-5">
      <SectionTitleRow title="Energy Flow Diagram" tag="INVERTER" />

      <div className="mt-3 flex flex-1 items-center rounded-[var(--radius-inner)] bg-[var(--color-bg-surface-2)] p-4 ring-1 ring-inset ring-[var(--color-border-subtle)]">
        <svg
          viewBox="0 0 600 260"
          className="h-full max-h-[300px] min-h-[220px] w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Lines */}
          <Wire d="M300,90 L300,130 L160,130 L160,180" />
          <Wire d="M300,130 L440,130 L440,180" />

          {/* Solar panel */}
          <g transform="translate(260,30)">
            <text
              x="40"
              y="-6"
              textAnchor="middle"
              fontSize="12"
              fill="var(--color-text-secondary)"
            >
              PV Power{" "}
              <tspan
                fontWeight="700"
                fill="var(--color-text-primary)"
                fontFamily="ui-monospace, monospace"
              >
                {energyFlow.pvPowerKw.toFixed(2)} kW
              </tspan>
            </text>
            <g transform="translate(10,10) rotate(-12)">
              <rect
                width="60"
                height="40"
                rx="3"
                fill="color-mix(in oklab, var(--color-accent) 70%, transparent)"
                stroke="var(--color-accent)"
                strokeWidth="1"
              />
              <line x1="0" y1="20" x2="60" y2="20" stroke="white" strokeOpacity="0.4" />
              <line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeOpacity="0.4" />
              <line x1="40" y1="0" x2="40" y2="40" stroke="white" strokeOpacity="0.4" />
            </g>
            <line
              x1="40"
              y1="56"
              x2="40"
              y2="64"
              stroke="var(--color-text-muted)"
              strokeWidth="2"
            />
          </g>

          {/* House */}
          <g transform="translate(120,180)">
            <path
              d="M40,0 L0,30 L0,60 L80,60 L80,30 Z"
              fill="color-mix(in oklab, var(--color-bg-elevated) 90%, var(--color-text-primary) 10%)"
              stroke="var(--color-border-subtle)"
            />
            <rect x="30" y="35" width="20" height="25" fill="var(--color-bg-surface)" />
            <text
              x="40"
              y="78"
              textAnchor="middle"
              fontSize="11"
              fill="var(--color-text-secondary)"
            >
              Load Power{" "}
              <tspan fontWeight="700" fill="var(--color-text-primary)">
                {energyFlow.loadPowerKw === null
                  ? "--"
                  : energyFlow.loadPowerKw}
                kW
              </tspan>
            </text>
          </g>

          {/* Grid tower */}
          <g transform="translate(400,180)">
            <path
              d="M40,0 L20,60 L60,60 Z"
              fill="none"
              stroke="var(--color-text-secondary)"
              strokeWidth="1.5"
            />
            <line x1="40" y1="0" x2="40" y2="60" stroke="var(--color-text-secondary)" />
            <line x1="28" y1="20" x2="52" y2="20" stroke="var(--color-text-secondary)" />
            <line x1="24" y1="38" x2="56" y2="38" stroke="var(--color-text-secondary)" />
            <text
              x="40"
              y="78"
              textAnchor="middle"
              fontSize="11"
              fill="var(--color-text-secondary)"
            >
              Grid Power{" "}
              <tspan fontWeight="700" fill="var(--color-text-primary)">
                {energyFlow.gridPowerKw === null
                  ? "--"
                  : energyFlow.gridPowerKw}
                kW
              </tspan>
            </text>
          </g>
        </svg>
      </div>
    </Card>
  );
}

function Wire({ d }: { d: string }) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke="var(--color-border-strong)"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <motion.circle
        r="3"
        fill="var(--color-accent-glow)"
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        style={{ offsetPath: `path('${d}')` } as React.CSSProperties}
      />
    </>
  );
}
