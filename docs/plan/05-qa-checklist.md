# 05. QA 체크리스트 (clone-qa 에이전트용)

`clone-qa` 스킬이 본 체크리스트를 기준으로 검증한다. 항목별 결과를 페이지별로 표로 보고한다.

---

## A. 빌드 / 정적 분석

- [ ] `pnpm build` (or `npm run build`) 통과 — 경고 0 목표, 불가피한 경고는 사유 명시
- [ ] `pnpm lint` 통과
- [ ] `tsc --noEmit` 통과 (strict)
- [ ] 사용하지 않는 export / 파일 없음

## B. 라우팅 / 렌더

- [ ] `/` → `/workspace` 리다이렉트 (또는 합의된 동작)
- [ ] `/workspace`, `/plant-list`, `/plant-report`, `/alarm-list` 모두 200
- [ ] hydration 경고 없음 (시각, 랜덤 등 SSR-불안정 요소는 mount 후 갱신)
- [ ] `next start` 콘솔 에러 0, 브라우저 콘솔 에러/경고 0

## C. 셸 ↔ 페이지 일관성

- [ ] 4개 페이지 모두 동일 `Sidebar`/`Topbar` 사용
- [ ] 활성 라우트 인디케이터 정확
- [ ] `app/**/page.tsx`·`layout.tsx` 어디에도 `"use client"` 없음
- [ ] 클라이언트 코드는 `views/` 또는 `components/{layout,ui,charts}/`의 client island에만 존재

## D. 디자인 토큰 일관성

- [ ] HEX 리터럴이 컴포넌트 내부에 직접 등장하지 않음 (모두 `--color-*` 또는 `lib/theme.ts` 경유)
- [ ] 다크/라이트 토글 시 모든 페이지의 텍스트 대비 WCAG AA 이상
- [ ] 차트 색상은 `lib/theme.ts` 토큰 사용

## E. 모션

- [ ] 모든 모션 150~250ms 범위 (예외: KPI 카운터 400ms, 상태 pulse loop)
- [ ] 페이지 진입 fade+slide 동작
- [ ] 카드 stagger 동작
- [ ] hover lift 동작
- [ ] `prefers-reduced-motion: reduce` 환경에서 모든 모션이 즉시 완료(durations → 0)
- [ ] `AnimatePresence` exit 정상 동작 (필터·확장 행 등)

## F. 접근성 / UX

- [ ] 사이드바 키보드 Tab 이동 / `Enter` 활성
- [ ] 테마 토글 `aria-pressed` 또는 `aria-label` 제공
- [ ] 상태(정상/경고/파괴)는 색상 + 텍스트 또는 아이콘 동반
- [ ] 차트에 `aria-label` 또는 시각화 외 텍스트 요약 제공

## G. 페이지별 스팟체크

### `/workspace`
- [ ] 실시간 발전량 카운터 모션
- [ ] Z1~Z5 칩 토글 인터랙션
- [ ] 파괴 감지 Zone은 danger glow + pulse
- [ ] 접속함 16채널 그리드 색상 정확

### `/plant-list`
- [ ] 필터 변경 시 결과 영역 페이드 전환
- [ ] 페이지네이션 또는 무한 스크롤 정상
- [ ] 행/카드 클릭 동작 (또는 의도된 비활성)

### `/plant-report`
- [ ] 기간 탭 전환 시 차트 데이터/스케일 정상 갱신
- [ ] 다운로드 액션 UI 노출 (실 다운로드 여부는 합의 사항)

### `/alarm-list`
- [ ] 행 확장 height 모션 자연스러움
- [ ] 심각도 배지 색상 일관
- [ ] 확인 액션 시 상태 토글 (mock)

## H. 보고 포맷

페이지별로 다음 표를 채워 보고:

| 항목 | 결과 | 비고 |
|---|---|---|
| Build | ✅/❌ | |
| Lint | ✅/❌ | |
| Console | ✅/❌ | |
| 셸 일관성 | ✅/❌ | |
| 토큰 일관성 | ✅/❌ | |
| 모션 정책 | ✅/❌ | |
| A11y | ✅/❌ | |
| 페이지 스팟체크 | ✅/❌ | |

결함은 `severity / route / 위치 / 재현 / 제안 수정`을 포함하여 리스트업.
