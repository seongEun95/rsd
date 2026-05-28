/**
 * plants.ts — Mock data for Plant List page.
 * Mirrors the AndSolar plant-list screenshot structure.
 */

export type PlantStatus = "online" | "offline";
export type DeviceTag = "옵티마이저" | "차단기";
export type PlantType = "주택용" | "상업용";

export interface Plant {
  id: string;
  name: string;
  address: string;
  tempC: number;
  capacityKWp: number;
  type: PlantType;
  todayKwh: number;
  cumulativeKwh: number;
  devices: DeviceTag[];
  status: PlantStatus;
  bookmarked: boolean;
  thumbnail?: string;
}

export const PLANT_IMAGES: Record<string, string> = {
  p001: "/plants/p001.jpg",
  p002: "/plants/p002.jpg",
  p003: "/plants/p003.jpg",
  p004: "/plants/p004.jpg",
  p005: "/plants/p005.jpg",
};

export const PLANT_TYPE_LABEL: Record<PlantType, string> = {
  주택용: "주택용",
  상업용: "상업용",
};

export const STATUS_LABEL: Record<PlantStatus, string> = {
  online: "온라인",
  offline: "오프라인",
};

export const plants: Plant[] = [
  {
    id: "p001",
    name: "안성 1호 태양광",
    address: "경기도 안성시 미양면 솔밭로 39",
    tempC: 15,
    capacityKWp: 8,
    type: "주택용",
    todayKwh: 0,
    cumulativeKwh: 6895,
    devices: ["옵티마이저", "차단기"],
    status: "offline",
    bookmarked: false,
  },
  {
    id: "p002",
    name: "마포 상업동 빌딩",
    address: "서울특별시 마포구 양화로 45",
    tempC: 26,
    capacityKWp: 27.06,
    type: "상업용",
    todayKwh: 37,
    cumulativeKwh: 17329,
    devices: ["옵티마이저"],
    status: "online",
    bookmarked: false,
  },
  {
    id: "p003",
    name: "수원 영통 주택단지",
    address: "경기도 수원시 영통구 광교호수공원로 132",
    tempC: 19,
    capacityKWp: 12.28,
    type: "주택용",
    todayKwh: 23,
    cumulativeKwh: 23955,
    devices: ["옵티마이저"],
    status: "online",
    bookmarked: false,
  },
  {
    id: "p004",
    name: "당진 자재 물류단지",
    address: "충청남도 당진시 석문면 산단로 88",
    tempC: 27,
    capacityKWp: 470.64,
    type: "상업용",
    todayKwh: 839,
    cumulativeKwh: 844054,
    devices: ["차단기"],
    status: "online",
    bookmarked: false,
  },
  {
    id: "p005",
    name: "포항 테스트 발전소",
    address: "경상북도 포항시 북구 흥해읍 한동로 7",
    tempC: 27,
    capacityKWp: 59.4,
    type: "주택용",
    todayKwh: 151,
    cumulativeKwh: 168878,
    devices: ["차단기"],
    status: "online",
    bookmarked: false,
  },
];

/* ---------------- Top summary cards ---------------- */

export const plantSummary = {
  plants: { total: 5, capacityKWp: 577 },
  status: { online: 4, offline: 1 },
  health: {
    score90: 3,
    score80to90: 1,
    scoreUnder80: 1,
  },
  fault: {
    warning: 0,
    unprocessed: 0,
  },
};

/* ---------------- Filter options ---------------- */

export const PLANT_TYPE_OPTIONS: { value: PlantType | "전체"; label: string }[] = [
  { value: "전체", label: "전체 유형" },
  { value: "주택용", label: "주택용" },
  { value: "상업용", label: "상업용" },
];

export const REGION_OPTIONS: { value: string; label: string }[] = [
  { value: "전체", label: "전체 지역" },
  { value: "서울", label: "서울" },
  { value: "경기", label: "경기" },
  { value: "충남", label: "충남" },
  { value: "경북", label: "경북" },
];
