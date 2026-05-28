/**
 * plant-detail.ts — Mock data for the Plant Detail page.
 * Mirrors the AndSolar plant-overview screenshot structure.
 */

export type PanelState = "on" | "off" | "warning" | "offline";

export interface OptimizerInfo {
  sn: string;
  status: "Online" | "Offline" | "Warning";
  updatedAt: string;
  outputVoltageV: number;
  outputCurrentA: number;
  powerW: number;
  deviceTempC: number;
  todayKwh: number;
  cumulativeKwh: number;
}

export interface PanelCell {
  /** column index inside the panel block */
  x: number;
  /** row index inside the panel block */
  y: number;
  value: string;
  state: PanelState;
  /** show optimizer dot */
  dot?: boolean;
}

export function getOptimizerInfo(
  blockId: string,
  cellX: number,
  cellY: number,
): OptimizerInfo {
  const seed = `${blockId}-${cellX}-${cellY}`;
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const rand = (n: number) => Math.abs((h = (h * 1103515245 + 12345) | 0)) % n;
  const sn = `CA${5010000 + rand(99999)}${String.fromCharCode(65 + rand(26))}${rand(999)}A`;
  return {
    sn,
    status: "Offline",
    updatedAt: "2026-05-21 05:15:00",
    outputVoltageV: 0,
    outputCurrentA: 0,
    powerW: 0,
    deviceTempC: 0,
    todayKwh: 0,
    cumulativeKwh: 380 + rand(120) + Math.round(rand(100)) / 10,
  };
}

export interface PanelBlock {
  id: string;
  /** top-left position on the 100x100 viewbox (percentage units) */
  x: number;
  y: number;
  cols: number;
  rows: number;
  /** rotate around block center, degrees */
  rotate: number;
  /** cell size (svg units) */
  cellW: number;
  cellH: number;
  cells: PanelCell[];
}

const VAL = "0.00";

function fillCells(cols: number, rows: number, dotPattern: [number, number][]): PanelCell[] {
  const cells: PanelCell[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const dot = dotPattern.some(([dx, dy]) => dx === x && dy === y);
      cells.push({ x, y, value: VAL, state: "on", dot });
    }
  }
  return cells;
}

export const panelBlocks: PanelBlock[] = [
  {
    id: "block-a",
    x: 12,
    y: 14,
    cols: 4,
    rows: 3,
    rotate: -8,
    cellW: 44,
    cellH: 30,
    cells: fillCells(4, 3, [
      [0, 0],
      [2, 0],
      [0, 1],
      [2, 1],
      [3, 1],
      [1, 2],
      [3, 2],
    ]),
  },
  {
    id: "block-b",
    x: 32,
    y: 56,
    cols: 6,
    rows: 2,
    rotate: -8,
    cellW: 44,
    cellH: 30,
    cells: fillCells(6, 2, [
      [0, 0],
      [2, 0],
      [4, 0],
      [1, 1],
      [3, 1],
      [5, 1],
    ]),
  },
];

/* ---------------- Basic info ---------------- */

export interface BasicInfo {
  installedCapacityKWp: number;
  plantType: string;
  holder: string;
  address: string;
  isMlpe: boolean;
  temperatureC: number;
  humidity: number;
  timestamp: string;
}

export const basicInfo: BasicInfo = {
  installedCapacityKWp: 8,
  plantType: "Residential Plant",
  holder: "Francisco Oton",
  address:
    "Rua Uirapuru Do Sertao 39, Parelheiros, São Paulo - SP, 04864-090, Brazil",
  isMlpe: true,
  temperatureC: 14,
  humidity: 34.97,
  timestamp: "2026-05-21 05:19:54 UTC-3",
};

/* ---------------- Power yield ---------------- */

export const powerYield = {
  realTimePowerKw: 0,
  todayWh: 0,
  monthlyKwh: 344.3,
  annualMWh: 2.1,
  cumulativeMWh: 6.9,
  coalSavedT: 2.76,
  co2AvoidedT: 3.28,
  treesPlanted: 149,
};

/* ---------------- Realtime line data (24 hours) ---------------- */

export interface TimePoint {
  hour: string;
  power: number;
  yieldKwh: number;
}

export const realtimeData: TimePoint[] = (() => {
  const peak = 480;
  const center = 13;
  const spread = 3.4;
  let cum = 0;
  return Array.from({ length: 24 }, (_, i) => {
    const bell = Math.exp(-Math.pow((i - center) / spread, 2));
    const jitter = 1 - 0.08 * Math.sin(i * 1.7);
    const power = Math.max(0, +(peak * bell * jitter).toFixed(1));
    cum += power;
    return {
      hour: `${String(i).padStart(2, "0")}:00`,
      power,
      yieldKwh: +cum.toFixed(1),
    };
  });
})();

/* ---------------- Historical bar data ---------------- */

export const historicalDaily: { day: string; value: number }[] = [
  { day: "01", value: 20 },
  { day: "02", value: 15 },
  { day: "03", value: 12 },
  { day: "04", value: 23 },
  { day: "05", value: 25 },
  { day: "06", value: 25 },
  { day: "07", value: 25 },
  { day: "08", value: 13 },
  { day: "09", value: 14 },
  { day: "10", value: 3 },
  { day: "11", value: 26 },
  { day: "12", value: 27 },
  { day: "13", value: 22 },
  { day: "14", value: 22 },
  { day: "15", value: 9 },
  { day: "16", value: 22 },
  { day: "17", value: 8 },
  { day: "18", value: 8 },
  { day: "19", value: 6 },
  { day: "20", value: 12 },
  { day: "21", value: 0 },
  { day: "22", value: 0 },
  { day: "23", value: 0 },
  { day: "24", value: 0 },
  { day: "25", value: 0 },
  { day: "26", value: 0 },
  { day: "27", value: 0 },
  { day: "28", value: 0 },
  { day: "29", value: 0 },
  { day: "30", value: 0 },
  { day: "31", value: 0 },
];

/* ---------------- AC Power (24h line) ---------------- */

export const acPowerSeries = Array.from({ length: 24 }, (_, i) => {
  const x = (i - 6) / 6;
  const bell = Math.max(0, Math.exp(-x * x) - 0.05);
  const noise = Math.sin(i * 1.7) * 0.04;
  return {
    hour: `${String(i).padStart(2, "0")}:00`,
    valueKw: Math.max(0, +(bell * 4.8 + noise).toFixed(2)),
  };
});

/* ---------------- Yield Analysis (12 month bars) ---------------- */

export const yieldAnalysisMonthly = [
  { month: "01", value: 220 },
  { month: "02", value: 245 },
  { month: "03", value: 312 },
  { month: "04", value: 386 },
  { month: "05", value: 344 },
  { month: "06", value: 410 },
  { month: "07", value: 462 },
  { month: "08", value: 458 },
  { month: "09", value: 401 },
  { month: "10", value: 365 },
  { month: "11", value: 290 },
  { month: "12", value: 248 },
];

/* ---------------- Yield Performance (efficiency area) ---------------- */

export const yieldPerformanceSeries = Array.from({ length: 31 }, (_, i) => {
  const base = 78 + Math.sin(i / 2.4) * 8 + Math.cos(i / 1.7) * 4;
  return {
    day: String(i + 1).padStart(2, "0"),
    efficiency: Math.max(40, Math.min(98, +base.toFixed(1))),
  };
});

/* ---------------- Energy flow ---------------- */

export const energyFlow = {
  pvPowerKw: 0,
  loadPowerKw: null as number | null,
  gridPowerKw: null as number | null,
};
