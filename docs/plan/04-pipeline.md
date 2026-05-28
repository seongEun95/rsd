# 04. 실행 파이프라인

`clone-orchestrator` 스킬을 트리거하여 아래 순서로 진행한다. 각 단계 종료 시 사용자에게 산출물을 보고하고 **다음 단계로 넘어가기 전 컨펌**을 받는다.

오케스트레이션은 **Opus**, 하위 실행 에이전트는 **Sonnet** (AGENTS.md 규정).

---

## Stage 0 — 프로젝트 부트스트랩 (메인 에이전트)

**산출물:**
- `package.json` 의존성 추가: `framer-motion`, `recharts`, `lucide-react`, `clsx`, `next-themes`(or 자체), 폰트
- `app/layout.tsx` 기본 골격 + `globals.css` (`@theme` 토큰)
- `lib/theme.ts` 토큰 TS 상수
- `tsconfig.json`, `next.config.ts`, `postcss.config.mjs` Tailwind 4에 맞춰 검증
- `next build` 1회 통과 (빈 셸로)

**컨펌 포인트:** 의존성 후보 / 폰트 선택 / 다크-라이트 전략(`class` vs `data-attr`) 확정.

---

## Stage 1 — shell-architect (Sonnet 에이전트)

**입력:** `docs/page/*.md` 4개 + 본 플랜
**작업:**
- 4개 스크랩본에서 공통 셸 추출 (사이드바, 토픽 헤더, 글로벌 배경)
- `app/layout.tsx`, `components/layout/{Sidebar,Topbar,AppShell}.tsx` 구현
- `lib/theme.ts` 및 `globals.css` 토큰 최종화
- 사이드바: 4개 항목만 (`/workspace`, `/plant-list`, `/plant-report`, `/alarm-list`)
- 테마 토글, 시계, 활성 인디케이터(`layoutId`) 포함
- 빈 라우트 4개에 placeholder page.tsx 두어 `next build` 통과

**산출물 보고:** 스크린샷 + 변경 파일 목록 → 사용자 컨펌

---

## Stage 2 — page-cloner ×4 병렬 (Sonnet 에이전트, 4 인스턴스)

각 인스턴스는 1개 페이지를 담당:
- A: `workspace.md` → `/workspace`
- B: `plant-list.md` → `/plant-list`
- C: `plant-report.md` → `/plant-report`
- D: `alarm-list.md` → `/alarm-list`

**각 인스턴스 작업 절차:**
1. `html-scrape-analysis` 스킬로 스크랩본 구조 추출
2. 섹션 트리 / 데이터 모델을 한 줄 요약하여 메인에게 보고 (사용자가 검수 가능하도록 메인이 중계)
3. `views/<route>/` 컴포넌트 작성, `lib/mock/<page>.ts` 생성
4. Recharts로 차트 재구성 (`lib/theme.ts` 색상 토큰 사용)
5. Framer Motion variants는 `lib/utils/motion.ts`의 공통 패턴 사용
6. 페이지 단위 `next build`/`lint` 통과 확인

**병렬 조율:** 동일 공용 컴포넌트가 필요해지면 page-cloner는 새로 만들지 않고 메인에게 보고 → 메인이 `components/ui/`에 추가하고 4개 인스턴스에 통지.

**산출물 보고:** 페이지별 스크린샷 (다크/라이트) + 변경 파일 → 사용자 컨펌

---

## Stage 3 — clone-qa (Sonnet 에이전트)

**검증 항목:** [05-qa-checklist.md](05-qa-checklist.md) 참고. 결함은 페이지별로 보고하고 **메인이 수정 → 재검증** 루프.

---

## Stage 4 — 최종 점검 (메인)

- `next build`, `next lint`, `tsc --noEmit` 모두 통과
- `next start`로 4개 라우트 200, 콘솔 에러 0 (Puppeteer/Playwright MCP가 있으면 자동, 없으면 사용자 수동 확인 요청)
- 다크/라이트 토글 동작
- `prefers-reduced-motion` 동작
- 키보드 내비게이션
- 사용자에게 최종 데모 및 인수 컨펌 요청

---

## 컨펌 게이트 요약

| Gate | 시점 | 사용자 컨펌 필요 |
|---|---|---|
| G0 | 플랜 문서 5종 검토 후 | ✅ (지금) |
| G1 | Stage 0 부트스트랩 완료 | ✅ |
| G2 | Stage 1 셸 완료 | ✅ |
| G3 | Stage 2 페이지별 완료 (페이지마다) | ✅ ×4 |
| G4 | Stage 3 QA 통과 | ✅ |
| G5 | 최종 인수 | ✅ |
