# Andsolar Clone — 전체 플랜 개요

> 이 문서는 `docs/page/*.md` 4개 스크랩본을 Next.js 16 + React 19 + Tailwind 4 + Framer Motion 환경으로 클론하는 작업의 마스터 플랜이다. 세부는 [01-design-system.md](01-design-system.md), [02-architecture.md](02-architecture.md), [03-pages.md](03-pages.md), [04-pipeline.md](04-pipeline.md), [05-qa-checklist.md](05-qa-checklist.md) 참고.

---

## 1. 목표

레퍼런스 이미지의 **dark navy 대시보드 톤** + **현대적인 마이크로 모션**으로, 아래 4개 페이지를 완성도 높은 React 앱으로 옮긴다.

| 라우트 | 스크랩 원본 | 역할 |
|---|---|---|
| `/workspace` | `docs/page/workspace.md` | 메인 모니터링 워크스페이스 |
| `/plant-list` | `docs/page/plant-list.md` | 발전소 목록 |
| `/plant-report` | `docs/page/plant-report.md` | 발전소 리포트 |
| `/alarm-list` | `docs/page/alarm-list.md` | 알람 리스트 |

원본 스크랩은 Element Plus + Vue + ECharts 기반이지만, 클론은 **React 19 / Tailwind 4 / Recharts** 스택으로 재구성한다.

---

## 2. 사용자 확정 결정사항 (Locked)

| # | 결정 사항 | 값 |
|---|---|---|
| 1 | 레퍼런스 이미지 역할 | **스타일 레퍼런스만** (5번째 페이지로 추가하지 않음) |
| 2 | 차트 라이브러리 | **Recharts** (SSR 안전·번들 가벼움) |
| 3 | 사이드바 항목 | **docs/page 4개 페이지만** 노출 |
| 4 | 테마 | **다크/라이트 토글** (다크 기본) |
| 5 | 카피 언어 | **한국어 유지** (원본 스크랩 그대로) |
| 6 | 라우트 슬러그 | **docs 파일명 그대로** (`/workspace`, `/plant-list`, `/plant-report`, `/alarm-list`) |
| 7 | 목업 데이터 | **정적 TS/JSON** (`lib/mock/*.ts`) |
| 8 | 파이프라인 | **clone-orchestrator 스킬** (shell-architect → page-cloner ×4 → clone-qa) |
| 9 | Framer Motion 강도 | **절제된 활용** (150~250ms, 페이지 전환 + 카드 stagger + 마이크로 hover + 수치 카운터) |

---

## 3. 다음 단계

1. 이 플랜 5개 문서를 사용자가 검토하고 승인.
2. 승인 후 `clone-orchestrator` 스킬을 트리거하여 파이프라인 시작.
3. 단계별 산출물(셸 → 페이지 4개 → QA 리포트)을 사용자에게 보고하고 컨펌받은 뒤 다음 단계로 진행.

> **컨펌 정책:** 작업 도중 명세에 없는 결정이 발생하면 어떤 사소한 것이라도 즉시 사용자에게 확인을 구한 뒤 진행한다 (AGENTS.md 정책 + 사용자 요청사항 #6).
