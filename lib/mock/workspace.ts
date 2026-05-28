/**
 * workspace.ts — Mock data for the Workspace page.
 * Matches the AndSolar workspace screenshot (yield/alarm/env stats + device cards).
 */

/* ---------------- Header date card ---------------- */

export const headerDate = {
  day: 21,
  weekday: "목요일",
  month: "5월",
};

/* ---------------- Yield Statistics ---------------- */

export interface YieldMetric {
  id: string;
  label: string;
  value: number; // in millions kWh (mln)
  unit: string;
}

export const yieldMetrics: YieldMetric[] = [
  { id: "today", label: "금일 발전량", value: 1.06, unit: "백만 kWh" },
  { id: "month", label: "이번 달 발전량", value: 575.25, unit: "백만 kWh" },
  { id: "year", label: "올해 발전량", value: 27.17, unit: "백만 kWh" },
  { id: "total", label: "누적 발전량", value: 145.32, unit: "백만 kWh" },
];

export interface YieldBar {
  label: string;
  daily: number; // 백만 kWh per day
  cumulative: number; // 백만 kWh cumulative
}

const dailySeed = [
  0.84, 0.91, 0.78, 0.96, 1.02, 0.88, 0.94, 1.05,
  1.12, 0.98, 1.04, 1.18, 1.09, 1.01, 1.06,
];

export const yieldBars: YieldBar[] = dailySeed.map((daily, i) => ({
  label: `${i + 7}일`,
  daily,
  cumulative: Number(
    dailySeed.slice(0, i + 1).reduce((acc, v) => acc + v, 0).toFixed(2),
  ),
}));

/* ---------------- Alarm Statistics ---------------- */

export const alarmStats = {
  active: 12,
  warning: 4,
  critical: 2,
};

/* ---------------- Environment / Yield indicators ---------------- */

export interface EnvStat {
  id: string;
  value: string;
  unit: string;
  label: string;
}

export const envStats: EnvStat[] = [
  { id: "trees", value: "424.41", unit: "그루", label: "나무 절약" },
  { id: "coal", value: "503.85", unit: "톤", label: "석탄 절약" },
  { id: "co2", value: "22,909", unit: "kg", label: "CO₂ 감축" },
];

/* ---------------- Low-Performance Devices (donut) ---------------- */

export const lowPerformance = {
  total: 26,
  normal: 26,
  abnormal: 0,
};

/* ---------------- SIM / Data Usage Alerts ---------------- */

export interface SimAlert {
  id: string;
  label: string;
  count: number;
  level: "warning" | "danger" | "muted";
}

export const simAlerts: SimAlert[] = [
  { id: "sim", label: "SIM 만료 예정", count: 3, level: "warning" },
  { id: "data", label: "데이터 사용량 부족", count: 1, level: "danger" },
];

/* ---------------- Offline Devices (concentric rings) ---------------- */

export interface OfflineSlice {
  id: string;
  label: string;
  count: number;
}

export const offlineDevices: OfflineSlice[] = [
  { id: "15d", label: "15일 이상", count: 5 },
  { id: "7d", label: "7일 이상", count: 8 },
  { id: "3d", label: "3일 이상", count: 11 },
  { id: "1d", label: "1일 이상", count: 14 },
];

/* ---------------- Frequent Alarms (empty for now) ---------------- */

export interface FrequentAlarmBar {
  plant: string;
  count: number;
}

export const frequentAlarms: FrequentAlarmBar[] = [
  { plant: "당진 자재 물류단지", count: 38 },
  { plant: "포항 테스트 발전소", count: 24 },
  { plant: "마포 상업동 빌딩", count: 17 },
  { plant: "안성 1호 태양광", count: 11 },
  { plant: "수원 영통 주택단지", count: 6 },
];

/* ---------------- Gateway Communication Reminder ---------------- */

export interface GatewayEvent {
  id: string;
  plant: string;
  gatewaySn: string;
  status: "복구" | "재접속" | "지연";
  durationMin: number;
  time: string;
}

export const gatewayReminder = {
  hasData: true,
  summary: { total: 7, recovered: 6, ongoing: 1 },
  events: [
    {
      id: "g001",
      plant: "당진 자재 물류단지",
      gatewaySn: "GW-AS-0042",
      status: "복구",
      durationMin: 12,
      time: "2026-05-20 18:24",
    },
    {
      id: "g002",
      plant: "포항 테스트 발전소",
      gatewaySn: "GW-AS-0117",
      status: "지연",
      durationMin: 47,
      time: "2026-05-20 09:11",
    },
    {
      id: "g003",
      plant: "안성 1호 태양광",
      gatewaySn: "GW-AS-0008",
      status: "재접속",
      durationMin: 3,
      time: "2026-05-19 22:48",
    },
    {
      id: "g004",
      plant: "마포 상업동 빌딩",
      gatewaySn: "GW-AS-0061",
      status: "복구",
      durationMin: 21,
      time: "2026-05-18 14:02",
    },
  ] as GatewayEvent[],
};

/* ---------------- Plant Comparison ---------------- */

export const plantComparison = {
  hasSelection: false,
  message: "비교할 발전소를 선택하세요",
};

/* ---------------- Comparison series (per plant, hourly) ---------------- */

const hours = Array.from({ length: 24 }, (_, h) => h);

function dayCurve(peak: number, peakHour: number, jitter: number, seed: number) {
  return hours.map((h) => {
    const base = peak * Math.exp(-Math.pow((h - peakHour) / 3.4, 2));
    const noise =
      base > 5
        ? base *
          jitter *
          (0.5 + 0.5 * Math.sin(h * 1.7 + seed) * Math.cos(h * 0.6 + seed))
        : 0;
    return { hour: `${String(h).padStart(2, "0")}:00`, power: Math.max(0, Number((base + noise).toFixed(1))) };
  });
}

export const comparisonSeries: Record<
  string,
  { hour: string; power: number }[]
> = {
  p001: dayCurve(520, 13, 0.18, 1.2), // 안성
  p002: dayCurve(720, 12, 0.22, 2.4), // 마포
  p003: dayCurve(610, 13, 0.16, 3.1), // 수원
  p004: dayCurve(1180, 13, 0.24, 4.7), // 당진
  p005: dayCurve(880, 12, 0.2, 5.5), // 포항
};

export const COMPARISON_COLORS = [
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-1)",
  "var(--color-chart-4)",
];

/* ---------------- Configure / filter chips ---------------- */

export const headerFilters = [
  { id: "all", label: "전체 발전소", active: true },
  { id: "online", label: "온라인", active: false },
  { id: "offline", label: "오프라인", active: false },
];
