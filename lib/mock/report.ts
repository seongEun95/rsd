/**
 * report.ts — Mock data for Plant Report page.
 * Mirrors the AndSolar plant-report screenshot (Custom Report + Report History).
 */

export type ReportStatus = "success" | "processing" | "failed";
export type ReportType = "Plant" | "Device";

export interface ReportRow {
  id: string;
  plantId: string;
  plantName: string;
  address: string;
  status: ReportStatus;
  type: ReportType;
  rangeStart: string; // YYYY-MM-DD
  rangeEnd: string;
  fields: string[]; // Data Field tags
}

export const STATUS_LABEL: Record<ReportStatus, string> = {
  success: "성공",
  processing: "진행중",
  failed: "실패",
};

export const TYPE_LABEL: Record<ReportType, string> = {
  Plant: "발전소",
  Device: "디바이스",
};

export const FIELD_LABEL: Record<string, string> = {
  PlantName: "발전소명",
  Capacity: "설치 용량",
  CumulativeYield: "누적 발전량",
  TodayYield: "금일 발전량",
  PlantAddress: "발전소 주소",
  Country: "국가",
  BelongingADCU: "ADCU",
  Branch: "분기",
  Modules: "모듈 수",
  TypeOfDay: "일자 유형",
  String: "스트링",
  DeviceSN: "디바이스 SN",
};

export const ALL_FIELDS = Object.keys(FIELD_LABEL);

export const reportHistory: ReportRow[] = [
  {
    id: "r001",
    plantId: "p004",
    plantName: "당진 자재 물류단지",
    address: "충청남도 당진시 석문면 산단로 88",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-01",
    rangeEnd: "2026-05-20",
    fields: ["PlantName", "Capacity", "CumulativeYield"],
  },
  {
    id: "r002",
    plantId: "p003",
    plantName: "수원 영통 주택단지",
    address: "경기도 수원시 영통구 광교호수공원로 132",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-08",
    rangeEnd: "2026-05-20",
    fields: ["PlantName", "PlantAddress", "Country"],
  },
  {
    id: "r003",
    plantId: "p005",
    plantName: "포항 테스트 발전소",
    address: "경상북도 포항시 북구 흥해읍 한동로 7",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-01",
    rangeEnd: "2026-05-20",
    fields: ["PlantName", "BelongingADCU", "Branch", "Modules"],
  },
  {
    id: "r004",
    plantId: "p004",
    plantName: "당진 자재 물류단지",
    address: "충청남도 당진시 석문면 산단로 88",
    status: "success",
    type: "Device",
    rangeStart: "2026-05-10",
    rangeEnd: "2026-05-17",
    fields: ["DeviceSN", "String", "TodayYield"],
  },
  {
    id: "r005",
    plantId: "p005",
    plantName: "포항 테스트 발전소",
    address: "경상북도 포항시 북구 흥해읍 한동로 7",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-01",
    rangeEnd: "2026-05-18",
    fields: ["PlantName", "Capacity", "Country"],
  },
  {
    id: "r006",
    plantId: "p005",
    plantName: "포항 테스트 발전소",
    address: "경상북도 포항시 북구 흥해읍 한동로 7",
    status: "success",
    type: "Plant",
    rangeStart: "2026-04-25",
    rangeEnd: "2026-05-15",
    fields: ["PlantName", "TypeOfDay"],
  },
  {
    id: "r007",
    plantId: "p005",
    plantName: "포항 테스트 발전소",
    address: "경상북도 포항시 북구 흥해읍 한동로 7",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-03",
    rangeEnd: "2026-05-19",
    fields: ["DeviceSN", "Branch", "Modules"],
  },
  {
    id: "r008",
    plantId: "p001",
    plantName: "안성 1호 태양광",
    address: "경기도 안성시 미양면 솔밭로 39",
    status: "success",
    type: "Plant",
    rangeStart: "2026-05-01",
    rangeEnd: "2026-05-20",
    fields: ["PlantName", "CumulativeYield", "TodayYield"],
  },
];
