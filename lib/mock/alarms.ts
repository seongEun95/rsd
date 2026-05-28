/**
 * alarms.ts — Mock data for Alarm List page.
 * Screenshot shows empty state (No Data Available). We expose option lists
 * and an `alarms` array (currently empty for active tab, sample for historical).
 */

export type AlarmTab = "active" | "historical";

export type AlarmLevel = "critical" | "major" | "minor" | "info";

export interface AlarmRow {
  id: string;
  deviceSn: string;
  plant: string;
  deviceType: string;
  level: AlarmLevel;
  type: string;
  time: string;
}

export const LEVEL_LABEL: Record<AlarmLevel, string> = {
  critical: "긴급",
  major: "경고",
  minor: "주의",
  info: "정보",
};

export const ALARM_TABS: { value: AlarmTab; label: string }[] = [
  { value: "active", label: "활성 알람" },
  { value: "historical", label: "이력 알람" },
];

export const PLANT_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "전체 발전소" },
  { value: "p001", label: "안성 1호 태양광" },
  { value: "p002", label: "마포 상업동 빌딩" },
  { value: "p003", label: "수원 영통 주택단지" },
  { value: "p004", label: "당진 자재 물류단지" },
  { value: "p005", label: "포항 테스트 발전소" },
];

export const DEVICE_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "전체 유형" },
  { value: "inverter", label: "인버터" },
  { value: "optimizer", label: "옵티마이저" },
  { value: "rsd", label: "차단기" },
  { value: "meter", label: "계측기" },
];

export const ALARM_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "전체 알람" },
  { value: "comm", label: "통신 이상" },
  { value: "yield", label: "발전 이상" },
  { value: "temp", label: "온도 이상" },
];

export const ALARM_LEVEL_OPTIONS: { value: AlarmLevel | "all"; label: string }[] = [
  { value: "all", label: "전체 등급" },
  { value: "critical", label: "긴급" },
  { value: "major", label: "경고" },
  { value: "minor", label: "주의" },
  { value: "info", label: "정보" },
];

// Active alarms — mock data
export const activeAlarms: AlarmRow[] = [
  {
    id: "a001",
    deviceSn: "SN-AS-0312",
    plant: "당진 자재 물류단지",
    deviceType: "인버터",
    level: "critical",
    type: "온도 이상",
    time: "2026-05-21 15:48",
  },
  {
    id: "a002",
    deviceSn: "SN-AS-0188",
    plant: "포항 테스트 발전소",
    deviceType: "옵티마이저",
    level: "major",
    type: "발전 이상",
    time: "2026-05-21 14:22",
  },
  {
    id: "a003",
    deviceSn: "SN-AS-0094",
    plant: "마포 상업동 빌딩",
    deviceType: "계측기",
    level: "minor",
    type: "통신 이상",
    time: "2026-05-21 13:07",
  },
  {
    id: "a004",
    deviceSn: "SN-AS-0231",
    plant: "포항 테스트 발전소",
    deviceType: "인버터",
    level: "major",
    type: "발전 이상",
    time: "2026-05-21 11:55",
  },
  {
    id: "a005",
    deviceSn: "SN-AS-0017",
    plant: "안성 1호 태양광",
    deviceType: "차단기",
    level: "info",
    type: "통신 이상",
    time: "2026-05-21 10:32",
  },
  {
    id: "a006",
    deviceSn: "SN-AS-0420",
    plant: "당진 자재 물류단지",
    deviceType: "옵티마이저",
    level: "minor",
    type: "온도 이상",
    time: "2026-05-21 09:18",
  },
  {
    id: "a007",
    deviceSn: "SN-AS-0276",
    plant: "수원 영통 주택단지",
    deviceType: "인버터",
    level: "critical",
    type: "발전 이상",
    time: "2026-05-21 08:44",
  },
  {
    id: "a008",
    deviceSn: "SN-AS-0145",
    plant: "당진 자재 물류단지",
    deviceType: "차단기",
    level: "major",
    type: "통신 이상",
    time: "2026-05-20 22:11",
  },
];

// Historical alarms — sample data so users can toggle and see content
export const historicalAlarms: AlarmRow[] = [
  {
    id: "h001",
    deviceSn: "SN-AS-0231",
    plant: "포항 테스트 발전소",
    deviceType: "인버터",
    level: "major",
    type: "발전 이상",
    time: "2026-05-19 09:42",
  },
  {
    id: "h002",
    deviceSn: "SN-AS-0044",
    plant: "안성 1호 태양광",
    deviceType: "차단기",
    level: "minor",
    type: "통신 이상",
    time: "2026-05-18 14:11",
  },
  {
    id: "h003",
    deviceSn: "SN-AS-0157",
    plant: "당진 자재 물류단지",
    deviceType: "옵티마이저",
    level: "critical",
    type: "온도 이상",
    time: "2026-05-17 22:08",
  },
];
