# 02. 아키텍처 / 폴더 구조

## 1. 스택

- **Next.js 16** (App Router, Turbopack 기본). `node_modules/next/dist/docs/`의 최신 가이드 기준.
- **React 19**
- **TypeScript** strict
- **Tailwind 4** (`@theme` 토큰 기반, PostCSS 플러그인)
- **Framer Motion** (motion/react 진입점, 절제 사용)
- **Recharts** (차트)
- **lucide-react** (아이콘)
- **next-themes** 또는 자체 `ThemeProvider` (다크/라이트 토글, `class` 전략)

## 2. 폴더 구조

```
app/
  layout.tsx                  # 서버 컴포넌트, 글로벌 셸 (Sidebar + Topbar)
  page.tsx                    # /  → redirect("/workspace")
  globals.css                 # @theme 토큰, base reset
  workspace/page.tsx          # 얇은 껍데기, views/workspace 렌더
  plant-list/page.tsx
  plant-report/page.tsx
  alarm-list/page.tsx
  loading.tsx                 # 공통 스켈레톤
  not-found.tsx

components/
  ui/                         # Card, Badge, Pill, StatusDot, KpiNumber, ...
  charts/                     # AreaChartCard, BarChartCard, ...
  layout/
    Sidebar.tsx               # client (active state, theme toggle)
    Topbar.tsx                # client (clock, theme toggle)
    AppShell.tsx              # 서버, layout에서 사용

views/
  workspace/
    WorkspaceView.tsx         # "use client" 진입점
    sections/                 # SolarPanel, WeatherPanel, RoofSafetyPanel, InverterPanel, ...
  plant-list/PlantListView.tsx
  plant-report/PlantReportView.tsx
  alarm-list/AlarmListView.tsx

lib/
  theme.ts                    # 토큰 TS 상수 (Recharts/Framer 참조)
  mock/
    workspace.ts
    plants.ts
    report.ts
    alarms.ts
  utils/
    format.ts                 # 숫자/날짜 포맷
    motion.ts                 # 공통 variants

hooks/
  useReducedMotion.ts
  useNow.ts                   # 헤더 시계

public/
  fonts/                      # Pretendard variable (옵션)
  icons/                      # 패널·게이지 SVG (필요 시)
```

## 3. 서버/클라이언트 경계 (AGENTS.md 강제 규칙)

- `app/**/page.tsx`, `app/**/layout.tsx`, `loading.tsx`는 **항상 서버 컴포넌트**. `"use client"` 금지.
- 라우트 파일은 `views/<route>/<Route>View.tsx`를 import만 한다.
- `views/`는 `"use client"`. 차트·모션·토글·시계 등 인터랙티브 로직 보유.
- 정적 마크업만 있는 sub-section은 가능한 서버 컴포넌트로 두고 view 안에서 동적인 부분만 client로 isolate.
- 사이드바·테마 토글·시계 등 layout 내부 인터랙티브는 `components/layout/Sidebar.tsx` 등 client island로 격리.

## 4. 데이터 / 상태

- 정적 mock은 `lib/mock/*.ts`에서 `export const` typed 데이터로 제공.
- 차트 시리즈는 사전 생성된 결정적 배열 (`generatedAt` 키 없음 → SSR 안정).
- "실시간 1초 전 업데이트" 표시는 mount 후 `useNow()`로 클라이언트에서만 갱신 (hydration mismatch 방지).
- 전역 상태 불필요. 테마만 `ThemeProvider` context.

## 5. 빌드/품질

- `tsc --noEmit` 통과
- `next lint` 통과
- `next build` 통과
- 콘솔 에러 0
- `prefers-reduced-motion` 처리
- 접근성: 사이드바 키보드 포커스, 차트 ARIA 라벨, 색만으로 정보 전달 금지 (상태 라벨 텍스트 동반).
