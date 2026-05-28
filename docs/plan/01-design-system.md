# 01. 디자인 시스템 / 테마 토큰

레퍼런스 이미지의 **navy 다크 대시보드**를 기준으로, 현대적인 모니터링 SaaS 느낌을 더한다 (더 깊은 컨트라스트, glow 강조, 더 정돈된 타이포그래피).

---

## 1. 컬러 토큰 (Tailwind 4 `@theme`)

### Dark (기본)

| 토큰 | HEX | 용도 |
|---|---|---|
| `--color-bg-base` | `#0A1124` | 페이지 배경 (가장 어두운 navy) |
| `--color-bg-surface` | `#101A35` | 카드/패널 표면 |
| `--color-bg-surface-2` | `#15213F` | 카드 내부 하위 영역, hover 상태 |
| `--color-bg-elevated` | `#1B2A4E` | 모달·드롭다운 |
| `--color-border-subtle` | `#1E2C50` | 카드 외곽선 |
| `--color-border-strong` | `#2A3D6B` | 강조 외곽선 |
| `--color-text-primary` | `#E6ECFF` | 본문 |
| `--color-text-secondary` | `#9BA8CC` | 보조 라벨 |
| `--color-text-muted` | `#5F6E94` | 캡션·축 라벨 |
| `--color-accent` | `#3B82F6` | 주요 강조 (#1 인버터 그린 대비 푸른 톤으로 통일) |
| `--color-accent-glow` | `#60A5FA` | hover/active glow |
| `--color-success` | `#22C55E` | 정상 상태 |
| `--color-warning` | `#F59E0B` | 경고 |
| `--color-danger` | `#EF4444` | 파괴/화재/장애 |
| `--color-chart-1` | `#FBBF24` | 발전량 라인 (amber) |
| `--color-chart-2` | `#3B82F6` | 월간 막대 |
| `--color-chart-3` | `#22D3EE` | 보조 시리즈 (cyan) |
| `--color-chart-4` | `#A855F7` | 보조 시리즈 (purple) |

### Light (토글 시)

같은 의미 토큰에 라이트 매핑. `--color-bg-base: #F5F7FB`, `--color-bg-surface: #FFFFFF`, `--color-text-primary: #0F1A36` 등. 채도가 높은 accent/status는 약간 톤다운한 값(`--color-accent: #2563EB` 등) 적용.

> 토큰은 `lib/theme.ts`에 TypeScript 상수로도 정의해 Recharts·Framer Motion이 참조한다.

---

## 2. 타이포그래피

| 토큰 | 사양 |
|---|---|
| 본문 | `Inter` 또는 `Pretendard Variable` (한국어 우선). `next/font/local` 또는 `next/font/google`로 self-host |
| 숫자 강조 | `Inter`의 tabular-nums + `font-variant-numeric: tabular-nums` |
| 코드/메트릭 라벨 | `Geist Mono` 옵션 |
| 스케일 | `text-xs` 11px / `sm` 13px / `base` 14px / `lg` 16px / `xl` 20px / `2xl` 28px / `3xl` 40px |

레퍼런스의 거대한 발전량 숫자(`5.23`)는 `text-5xl`/`tabular-nums`/`tracking-tight`로 처리.

---

## 3. Elevation / Radius / Spacing

- Radius: `--radius-card: 16px`, `--radius-inner: 12px`, `--radius-pill: 9999px`
- Shadow: 다크에서는 그림자 대신 **inner glow + border**로 elevation 표현 (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), 0 0 0 1px var(--color-border-subtle)`)
- 강조 카드(파괴 감지 등)는 outer glow: `0 0 0 1px var(--color-danger), 0 0 24px -8px var(--color-danger)`
- Spacing scale: Tailwind 기본 (4px grid)

---

## 4. 모션 (Framer Motion)

> 절제 — duration 150~250ms, easing `[0.22, 1, 0.36, 1]` (out-expo 유사).

| 패턴 | 적용 위치 | 사양 |
|---|---|---|
| Page fade+slide | `app/(dashboard)/.../page.tsx` 진입 | `opacity 0→1`, `y 8→0`, 200ms |
| Card stagger | 카드 그리드 진입 | child 40ms stagger, 180ms duration |
| Hover lift | 클릭 가능한 카드 | `y: -2`, `border-color → accent-glow`, 120ms |
| Number counter | KPI 큰 숫자 | `motion value` + `useTransform`, 400ms (예외적으로 김. 시각적 핵심) |
| Status pulse | 위험/화재 알람 점 | `scale 1↔1.15`, opacity loop, 1.4s (장식) |
| Sidebar active indicator | 좌측 활성 표시 | `layoutId="sidebar-active"` 공유, 200ms |
| Theme toggle | 다크↔라이트 전환 | CSS color transition 200ms, framer는 미사용 |

`prefers-reduced-motion: reduce` 사용자는 모든 motion을 `duration: 0`으로 fallback.

---

## 5. 공통 UI 원자

`components/ui/` 하위에 둔다 (서버 컴포넌트 우선, 인터랙티브만 client).

- `Card`, `CardHeader`, `CardTitle`, `CardBody`
- `StatusDot` (success/warning/danger, pulse 옵션)
- `Pill` (Z1~Z5 같은 토글 칩)
- `Badge` ("정상", "파괴 감지", "경보")
- `KpiNumber` (애니메이션 카운터, client)
- `SectionTitle`, `Caption`
- `ThemeToggle` (client)
- `Sidebar`, `Topbar`

차트 래퍼는 `components/charts/`:
- `AreaChartCard` (금일 발전량)
- `BarChartCard` (월간 발전량)
- `Gauge` (있다면)

페이지 전용 조각은 `views/<route>/`에 둔다 (AGENTS.md 정책).
