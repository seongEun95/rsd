---
name: html-scrape-analysis
description: docs/page/*.md에 저장된 Element Plus + Vue + ECharts 사이트의 HTML 스크랩본을 분석하여 React/Tailwind로 옮길 구조를 추출하는 방법론. 페이지 클론, 셸 추출, 컴포넌트 식별 작업 시 즉시 트리거.
---

# HTML Scrape Analysis

`docs/page/*.md`는 마크다운이 아니라 **렌더링된 HTML 전체 덤프**다. 약 600KB / 56줄 (긴 한 줄). Element Plus + Vue + ECharts 기반 PV 관리 대시보드(원본: andsolar/hgty 계열).

## 파일을 다루는 방법

1. **절대 통째로 Read 하지 말 것** — 컨텍스트 폭발. 항상 grep으로 좁힌다.
2. 빠른 구조 파악:
   ```bash
   grep -oE 'class="[^"]{1,80}"' docs/page/{file}.md | sort -u | head -50
   grep -oE '<(header|aside|nav|main|section|footer)[^>]*' docs/page/{file}.md | head -20
   grep -oE 'el-[a-z-]+' docs/page/{file}.md | sort -u
   grep -n 'x-vue-echarts\|<canvas\|<svg' docs/page/{file}.md | head -20
   ```
3. 특정 영역만 보고 싶으면 `awk` / `sed`로 라인 내 범위 추출 또는 grep `-o`로 토큰만 본다.
4. 스크린샷이 필요하면 `_workspace/scrape/{file}.html`로 복사한 뒤 브라우저로 열어 시각 참조.

## 추출 대상

각 페이지에서 다음을 분리해 식별:

- **셸 후보**: `<aside>` 사이드바, 상단 `<header>`, 글로벌 네비, 사용자 메뉴, 알림 벨
- **페이지 골격**: 페이지 제목, 브레드크럼, 탭, 필터 바
- **데이터 위젯**: 카드, 통계 박스, 테이블, 차트(`x-vue-echarts`), 게이지(`el-progress-circle`)
- **상호작용**: 드로어(`el-drawer`), 다이얼로그, 툴팁, 셀렉트
- **테마 토큰**: `style` 속성의 `--el-color-*` CSS 변수 (스크랩 상단 `<html style="...">`에 정의)

## React/Tailwind 매핑 가이드

| 원본 | 클론 |
|------|------|
| `el-card` | `<div className="rounded-lg border bg-card p-4 shadow-sm">` |
| `el-button` | 표준 `<button>` + Tailwind 변형 |
| `el-table` | 단순 `<table>` (필요 시 TanStack Table — 단, 차트와 같은 클라이언트 컴포넌트로 격리) |
| `el-progress-circle` | SVG 직접 구현 또는 `react-circular-progressbar` |
| `x-vue-echarts` | `"use client"` 래퍼 + ECharts/Recharts. ECharts option은 스크랩의 `script` 태그에서 추출하거나 시각적으로 근사 |
| `el-drawer` | Radix `Dialog` + side variant 또는 자체 구현 |
| `el-icon` + qweather-icons | `lucide-react` 또는 `<i>` 태그 유지 + CSS import |

## 텍스트·색상 추출

- 한국어/중국어 원본 텍스트는 그대로 보존(번역 금지). 명확히 datasource임이 드러나는 숫자만 목업화.
- 색상은 원본 `--el-color-*` 매핑을 `lib/theme.ts`에 보관 → Tailwind `@theme`로 노출 → 코드에서는 `text-primary`, `bg-primary-light-3` 등 의미명으로 사용.

## 출력 형식

분석 결과는 `_workspace/`의 보고서에 다음 표로 정리:

```
## {page} 구조 요약
- 셸 의존: Sidebar, Header, ThemeProvider
- 페이지 섹션: [PageHeader, FilterBar, StatsRow, MainChart, RecentTable]
- 차트: 1× line(발전량), 1× pie(상태)
- 다이얼로그: 알람 상세
- 추출 토큰: --el-color-primary=#409EFF 등
```
