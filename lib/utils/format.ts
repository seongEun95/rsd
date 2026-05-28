/**
 * format.ts — Shared number and date formatting utilities.
 * All functions are pure and safe for both server and client.
 */

/** Format a kWh value with locale-appropriate separators */
export function formatKwh(value: number, decimals = 2): string {
  return `${value.toLocaleString("ko-KR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} kWh`;
}

/** Format a MWh value */
export function formatMwh(value: number, decimals = 2): string {
  return `${value.toLocaleString("ko-KR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} MWh`;
}

/** Format a percentage value */
export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/** Format a compact large number: 1234567 → "1.23M" */
export function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

/** ISO date string → "YYYY-MM-DD" */
export function formatDate(iso: string): string {
  return iso.slice(0, 10);
}

/** ISO date string → "MM-DD HH:mm" */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
