/**
 * theme.ts — Design tokens for JS consumers (Recharts, Framer Motion, etc.)
 *
 * Source of truth is globals.css @theme / CSS variables.
 * This file mirrors those values so charts can reference them without
 * injecting raw CSS-var strings into SVG attributes.
 */

export const themeTokens = {
  dark: {
    bgBase: "#070d1f",
    bgSurface: "#11183a",
    bgSurface2: "#1a2350",
    bgElevated: "#243165",
    borderSubtle: "#2a3d6b",
    borderStrong: "#41538a",
    textPrimary: "#ffffff",
    textSecondary: "#cfd6ee",
    textMuted: "#95a2cc",
    accent: "#4f8dff",
    accentGlow: "#7fb0ff",
    success: "#34d977",
    warning: "#ffb020",
    danger: "#ff5363",
    chart1: "#ffc23a",
    chart2: "#4f8dff",
    chart3: "#2ee0e0",
    chart4: "#c47bff",
  },
  light: {
    bgBase: "#f5f7fb",
    bgSurface: "#ffffff",
    bgSurface2: "#f1f4fb",
    bgElevated: "#ffffff",
    borderSubtle: "#e3e8f4",
    borderStrong: "#c9d2e8",
    textPrimary: "#0f1a36",
    textSecondary: "#4a5878",
    textMuted: "#7b88a8",
    accent: "#2563eb",
    accentGlow: "#3b82f6",
    success: "#16a34a",
    warning: "#d97706",
    danger: "#dc2626",
    chart1: "#f59e0b",
    chart2: "#2563eb",
    chart3: "#0891b2",
    chart4: "#9333ea",
  },
} as const;

export type ThemeTokenSet = (typeof themeTokens)["dark"];

/**
 * cssVar — CSS variable references for inline styles / Tailwind arbitrary values.
 * Prefer Tailwind utility classes where possible; use these for dynamic/computed cases.
 */
export const cssVar = {
  bgBase: "var(--color-bg-base)",
  bgSurface: "var(--color-bg-surface)",
  bgSurface2: "var(--color-bg-surface-2)",
  bgElevated: "var(--color-bg-elevated)",
  borderSubtle: "var(--color-border-subtle)",
  borderStrong: "var(--color-border-strong)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-muted)",
  accent: "var(--color-accent)",
  accentGlow: "var(--color-accent-glow)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)",
  chart1: "var(--color-chart-1)",
  chart2: "var(--color-chart-2)",
  chart3: "var(--color-chart-3)",
  chart4: "var(--color-chart-4)",
} as const;

/**
 * chartColors — flat array used by Recharts Cell / colorScheme / stroke props.
 * Access theme-aware values by resolving CSS variables at render time
 * (see useChartColors hook pattern in charts/) or pass themeTokens[mode] directly.
 */
export const chartColors = {
  area: {
    stroke: cssVar.chart1,
    fill: cssVar.chart1,
  },
  bar: {
    stroke: cssVar.chart2,
    fill: cssVar.chart2,
  },
  secondary: cssVar.chart3,
  tertiary: cssVar.chart4,
  grid: cssVar.borderSubtle,
  axis: cssVar.textMuted,
} as const;
