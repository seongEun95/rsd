---
name: clone-orchestrator
description: andsolar 사이트 클론 작업 전체를 조율하는 최상위 오케스트레이터. 사용자가 "사이트 클론해줘", "andsolar 클론", "docs/page 기반으로 페이지 만들어줘" 같은 요청을 하면 즉시 이 스킬을 트리거하라. shell-architect → page-cloner 팀 → clone-qa 순으로 파이프라인을 운영한다.
---

# Clone Orchestrator

clone-leader 에이전트가 사용하는 마스터 워크플로우.

## 입력 / 출력 계약

- 입력: `docs/page/*.md` 4개
- 출력: 작동하는 Next.js 16 사이트 (`app/`, `components/`, `lib/`)
- 중간 산출물: `_workspace/{01_shell,02_pages,03_qa}/`

## 사전 점검

```bash
ls docs/page/{alarm-list,plant-list,plant-report,workspace}.md
ls AGENTS.md node_modules/next/dist/docs/01-app/index.md
mkdir -p _workspace/{01_shell,02_pages,03_qa,scrape}
```

하나라도 빠지면 사용자에 보고 후 중단.

## Phase 1 — Shell Architecture

1. shell-architect 에이전트를 단일 호출 (서브 에이전트 또는 1인 팀).
2. 입력: 4개 md 경로, AGENTS.md 경고, 출력 경로.
3. 산출물 게이트:
   - `app/layout.tsx`, `app/globals.css`, `lib/theme.ts` 존재
   - `components/shell/AppShell.tsx`, `Sidebar.tsx`, `Header.tsx` 존재
   - `_workspace/01_shell/MANIFEST.md` 존재
4. clone-qa 호출 (대상=shell). FAIL이면 shell-architect 1회 재호출. 재실패 시 사용자 에스컬레이션.

## Phase 2 — Pages (Team)

`TeamCreate`로 page-cloner 4명 팀 구성:
- `pc-workspace`, `pc-plant-list`, `pc-plant-report`, `pc-alarm-list`

`TaskCreate`로 4개 작업 동시 할당 (의존성 없음 — 모두 셸에만 의존). 팀원에게 전달할 컨텍스트:
- 담당 md 경로
- 담당 라우트 (`workspace` → `/`, 나머지는 동일명)
- MANIFEST 경로
- 다른 팀원과의 합의 채널 (셸 승격이 필요할 때 메시지로 논의)

각 페이지 완료 즉시 clone-qa 호출 (incremental). FAIL이면 해당 page-cloner에 재작업 지시 후 재검증. 동일 결함이 2회 재실패하면 사용자 에스컬레이션.

## Phase 3 — Integration QA

모든 페이지 PASS 후 clone-qa를 전체 대상으로 1회 실행:
- 4개 라우트 동시 200 확인
- 토큰/경계면 통합 검사
- `next build` 최종 통과

## 데이터 전달

| 종류 | 방식 | 위치 |
|------|------|------|
| 셸 API 계약 | 파일 | `_workspace/01_shell/MANIFEST.md` |
| 페이지 산출물 보고 | 파일 | `_workspace/02_pages/{page}_REPORT.md` |
| QA 결과 | 파일 | `_workspace/03_qa/{phase}_{target}_REPORT.md` |
| 페이지 ↔ 셸 협상 | 메시지 | SendMessage (셸 승격, MANIFEST 보완) |
| 작업 진행 | 태스크 | TaskCreate/TaskUpdate |

## 에러 핸들링

- 빌드 실패: 즉시 해당 Phase 중단, 담당 에이전트 재호출 (1회), 재실패 시 사용자에 보고.
- 다른 페이지의 결함은 해당 페이지로 격리. 1개 페이지 실패가 다른 페이지를 막지 않음.
- 셸 변경이 페이지에 영향을 주면 영향받는 페이지 에이전트만 재호출 (전체 재작업 금지).

## 테스트 시나리오

**정상 흐름**: 4개 md 존재 → Phase 1 PASS → Phase 2 팀 4명 동시 진행 → 각 PASS → Phase 3 통합 PASS → 사용자에 라우트 4개와 dev 서버 안내.

**에러 흐름**: plant-list의 차트 라이브러리 결정과 셸 MANIFEST가 충돌 → pc-plant-list가 shell-architect에 SendMessage로 보완 요청 → shell-architect가 MANIFEST 업데이트 → pc-plant-list 재개. 다른 3개 페이지는 영향 없이 진행.

## 완료 조건

- `_workspace/03_qa/integration_REPORT.md`가 모두 PASS
- `next build` 통과
- 사용자에게: 라우트 목록, 실행 명령(`pnpm dev`), 알려진 한계(목업 데이터, 미구현 상호작용) 보고
