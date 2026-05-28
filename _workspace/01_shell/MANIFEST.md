# Shell Manifest — Phase 1 완료

> page-cloner Phase 2 진입 시 이 문서를 1순위로 읽어라.

---

## 1. 스크랩 공통 패턴 요약

| 요소 | 모든 페이지(4/4) | 셸 처리 |
|---|---|---|
| 좌측 아이콘-only 사이드바 | ✅ | `Sidebar.tsx` (client) |
| 상단 고정 헤더 (날짜/시계 우측) | ✅ | `Topbar.tsx` (client) |
| 고정-header `.fixed-header` | ✅ | `Topbar`의 `h-14 shrink-0` |
| 사이드바 로고 영역 | ✅ | `Sidebar` 상단 Sun 아이콘 |
| 다크/라이트 테마 토글 | ✅ | `ThemeToggle.tsx` (Sidebar 하단) |
| `el-tag` 상태 태그 | 3/4 (plant-list, alarm-list, plant-report) | `Badge.tsx` |
| 카드/패널 래퍼 | 모든 페이지 | `Card` + `CardHeader` + `CardBody` |
| ECharts 차트 | workspace, plant-report | 페이지별 client 컴포넌트로 격리 |
| `el-drawer` 상세 패널 | workspace, alarm-list | 페이지 전용 (셸 미포함) |
| 사이드바 4개 항목 고정 | ✅ | NAV 배열 고정 |

---

## 2. Shell API — 사용 가능한 export

### Layout

| 모듈 | export | 타입 | props | 비고 |
|---|---|---|---|---|
| `components/layout/AppShell` | `AppShell` | RSC | `{ children }` | `layout.tsx`에서만 사용 |
| `components/layout/Sidebar` | `Sidebar` | Client | — | `AppShell` 내부에서 사용 |
| `components/layout/Topbar` | `Topbar` | Client | — | 시계·알림 포함 |
| `components/layout/ThemeToggle` | `ThemeToggle` | Client | — | `Sidebar` 내부에 이미 포함 |
| `components/providers/ThemeProvider` | `ThemeProvider` | Client | `ComponentProps<NextThemesProvider>` | `layout.tsx`에서 사용 |

### UI Atoms

| 모듈 | export | 타입 | 핵심 props | 언제 쓰나 |
|---|---|---|---|---|
| `components/ui/Card` | `Card` | RSC | `{ variant?, className? }` | 모든 카드/패널 래퍼 |
| `components/ui/Card` | `CardHeader` | RSC | `{ className? }` | 카드 상단 타이틀 행 |
| `components/ui/Card` | `CardTitle` | RSC | — | `CardHeader` 안의 h3 |
| `components/ui/Card` | `CardBody` | RSC | `{ className? }` | 카드 콘텐츠 영역 |
| `components/ui/StatusDot` | `StatusDot` | Client | `{ status, pulse? }` | 인라인 상태 표시 점 |
| `components/ui/Badge` | `Badge` | RSC | `{ variant }` | 태그/상태 라벨 |
| `components/ui/Pill` | `Pill` | RSC | `{ active? }` | 토글 칩 (필터 등) |
| `components/ui/SectionTitle` | `SectionTitle` | RSC | `{ as? }` | 섹션 h2/h3 |
| `components/ui/SectionTitle` | `Caption` | RSC | — | xs 보조 텍스트 |
| `components/ui/KpiNumber` | `KpiNumber` | Client | `{ value, decimals?, unit?, size? }` | 애니 카운터 숫자 |
| `components/ui/PageHeader` | `PageHeader` | RSC | `{ title, description?, actions? }` | 페이지 최상단 h1 + 액션 슬롯 |

### Lib / Hooks

| 모듈 | export | 용도 |
|---|---|---|
| `lib/theme` | `themeTokens`, `cssVar`, `chartColors` | Recharts stroke/fill, 동적 색상 |
| `lib/utils/cn` | `cn` | clsx + tailwind-merge 단일 진입점 |
| `lib/utils/motion` | `pageVariants`, `cardContainer`, `cardItem`, `hoverLift`, `listContainer`, `listItem`, `fadeIn`, `slideInRight`, `ease` | Framer Motion variants |
| `lib/utils/format` | `formatKwh`, `formatMwh`, `formatPercent`, `formatDate`, `formatDateTime` | 숫자/날짜 표시 |
| `hooks/useNow` | `useNow` | 실시간 시계 (client only) |
| `hooks/useReducedMotion` | `useReducedMotion` | prefers-reduced-motion 대응 |
| `lib/mock/workspace` | `kpiData`, `todayGeneration` | workspace 목업 |
| `lib/mock/plants` | `plants` | plant-list/plant-report 목업 |
| `lib/mock/alarms` | `alarms` | alarm-list 목업 |
| `lib/mock/report` | `monthlyReport`, `dailyMay`, `reportSummary` | plant-report 목업 |

---

## 3. 페이지 슬롯 위치

```
app/layout.tsx
  └── ThemeProvider
        └── AppShell                    ← 셸 외곽
              ├── Sidebar               ← 좌측 88px 고정
              ├── Topbar                ← 상단 h-14 고정
              └── <main px-8 py-6>      ← ★ 페이지 content 슬롯
                    {children}          ← app/{route}/page.tsx 출력
```

page-cloner는 `app/{route}/page.tsx`에서 `views/{route}/{Route}View.tsx`를 import하면 된다. AppShell 재정의 불필요.

---

## 4. Card 변형 사용 예

```tsx
// 기본 카드
<Card>
  <CardHeader><CardTitle>발전량 현황</CardTitle></CardHeader>
  <CardBody>...</CardBody>
</Card>

// 위험 강조 카드 (파괴/화재 감지)
<Card variant="danger">...</Card>

// KPI 숫자
<KpiNumber value={5.23} unit="kWh" size="text-4xl" />

// 상태 도트 (pulse=true → 위험 깜박임)
<StatusDot status="danger" pulse label="화재 감지" />

// 알람 뱃지
<Badge variant="danger">위험</Badge>
<Badge variant="success">정상</Badge>

// 페이지 헤더 (views/ 최상단)
<PageHeader
  title="발전소 목록"
  description="등록된 발전소를 필터링·검색합니다."
  actions={<SomeFilterButton />}
/>
```

---

## 5. Framer Motion 사용 패턴

```tsx
// 페이지 전환
<motion.section initial="initial" animate="enter" variants={pageVariants}>

// 카드 그리드 stagger
<motion.div initial="initial" animate="enter" variants={cardContainer}>
  {items.map(item => (
    <motion.div key={item.id} variants={cardItem}>
      <Card>...</Card>
    </motion.div>
  ))}
</motion.div>

// 클릭 가능한 카드 hover lift
<motion.div {...hoverLift}>
  <Card>...</Card>
</motion.div>

// 테이블 리스트 stagger
<motion.ul initial="initial" animate="enter" variants={listContainer}>
  {rows.map(row => (
    <motion.li key={row.id} variants={listItem}>...</motion.li>
  ))}
</motion.ul>
```

---

## 6. 결정 사항

| 항목 | 결정 값 |
|---|---|
| 차트 라이브러리 | **Recharts** (SSR 안전, 번들 경량) |
| qweather-icons | **미사용** — lucide-react로 통일 |
| 한국어 텍스트 | 원문 보존 (번역 금지) |
| 사이드바 항목 | workspace / plant-list / plant-report / alarm-list 4개 고정 |
| Topbar 중앙 텍스트 | **제거됨** (사용자 지시, 재추가 금지) |
| 다크 기본 | next-themes `defaultTheme="dark"` |
| 폰트 | Pretendard Variable self-host (`public/fonts/`) |

---

## 7. 미해결 / 오케스트레이터 확인 필요

1. **알림 벨 카운트**: Topbar에 Bell 아이콘 추가. 알람 count는 동적으로 주입할 slot이 없음 — 현재는 정적. `alarm-list` page-cloner가 전역 상태로 연결할지 확인 필요.
2. **Pretendard Variable woff2 파일**: `public/fonts/PretendardVariable.woff2` 경로가 참조되지만 파일 존재 여부 미확인. 빌드에는 영향 없으나 실제 서빙 시 폰트 로드 실패 가능 — 파일 배치 확인 필요.
3. **`/` 루트 redirect**: 현재 `/workspace`로 redirect. 다른 default 라우트가 필요하면 변경 요청.
