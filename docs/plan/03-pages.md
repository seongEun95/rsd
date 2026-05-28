# 03. 페이지별 클론 사양

각 페이지는 다음 절차로 진행한다:
1. `docs/page/<page>.md` 스크랩본 분석 (`html-scrape-analysis` 스킬)
2. 섹션/컴포넌트 트리 추출
3. 텍스트·수치는 원본 한국어 유지, 차트는 Recharts로 리빌드
4. mock 데이터는 `lib/mock/<page>.ts`로 분리
5. 진입 시 page fade+slide, 카드 stagger 진입
6. 작업 도중 모호한 결정이 나오면 **즉시 사용자에게 컨펌** 후 진행

> 페이지 스크랩 원본은 ECharts/Element Plus가 인라인된 거대한 HTML이라 직접 read는 page-cloner가 chunked로 수행한다. 본 플랜에는 알려진 화면 구성을 기준으로 한 큰 골격만 명시한다 — 세부 구성은 page-cloner가 스크랩본을 직접 분석하여 추출하고, 추가 결정이 필요한 시점에 사용자 컨펌을 받는다.

---

## 1. `/workspace` — 모니터링 워크스페이스

레퍼런스 이미지가 직접 표현하는 페이지에 가장 가까움.

### 섹션 (예상 / 스크랩 확인 후 조정)
- 상단 KPI 영역
  - **태양광 발전량** 카드 (실시간 5.23 kW, 오늘/이번달/총 누적, 정격 대비)
  - **기상 센서** 4분할 (표면 일사량, 경사 일사량, 외기 온도, 인버터 온도)
- 차트 영역
  - **금일 발전량** Area chart (00→24, peak 마커)
  - **월간 발전량** Bar chart (최근 30일)
- 하단
  - **지붕안전 / ZONE 1~5** — Z1~Z5 필터 칩, KPI 4종, 5개 zone 패널 카드 (파괴 감지 zone은 danger glow + pulse)
  - **인버터 현황** — #1/#2 인버터 상태
  - **접속함 현황** — 16채널 그리드(빨강/초록), 화재 경보 배지

### 상태/인터랙션
- Z1 클릭 시 해당 zone 강조 (layoutId 공유 indicator)
- "긴급 대피 알림" 버튼: hover lift + active scale, 클릭 시 토스트(`sonner`?) — **토스트 라이브러리 도입 여부 컨펌 필요**
- KPI 숫자 카운터 모션

### Files
- `app/workspace/page.tsx`
- `views/workspace/WorkspaceView.tsx`
- `views/workspace/sections/{Solar,Weather,RoofSafety,Inverters,Combiners}.tsx`
- `lib/mock/workspace.ts`

---

## 2. `/plant-list` — 발전소 목록

### 섹션 (스크랩 확인 후 확정)
- 상단 요약 통계 카드 (전체 발전소 수, 정상/경고/장애)
- 필터/검색 바 (지역, 상태, 키워드)
- 발전소 카드 그리드 또는 테이블 (Element Plus의 Table → 자체 `<table>` 또는 카드 그리드)
- 페이지네이션

### 인터랙션
- 행/카드 hover lift, 클릭 시 `/plant-report?id=...` 이동 — **링크 동작 여부 컨펌 필요**
- 필터 변경 시 결과 영역 `AnimatePresence` 페이드

### Files
- `app/plant-list/page.tsx`
- `views/plant-list/PlantListView.tsx`
- `views/plant-list/components/{FilterBar,PlantTable,PlantCard,Pagination}.tsx`
- `lib/mock/plants.ts`

---

## 3. `/plant-report` — 발전소 리포트

### 섹션 (스크랩 확인 후 확정)
- 발전소 헤더 (이름, 용량, 위치, 상태)
- 기간 선택 (일/주/월/연) — toggle group
- 발전량 추이 line/area chart
- 비교 차트 (예상 vs 실제 등)
- 상세 지표 그리드
- 다운로드 버튼 (PDF/CSV) — **실 다운로드 구현 여부 컨펌**, 기본은 UI만

### Files
- `app/plant-report/page.tsx`
- `views/plant-report/PlantReportView.tsx`
- `views/plant-report/components/{PeriodTabs,TrendChart,CompareChart,MetricGrid,DownloadActions}.tsx`
- `lib/mock/report.ts`

---

## 4. `/alarm-list` — 알람 리스트

### 섹션 (스크랩 확인 후 확정)
- 상단 요약: 활성 알람 수, 심각도별 카운트
- 필터 (심각도, 상태, 발전소, 기간)
- 알람 테이블 (시각, 발전소, 심각도, 메시지, 상태, 액션)
- 행 확장 시 상세 패널 (Framer `<motion.div>` height 애니메이션)

### 인터랙션
- 새 알람 행 진입 시 좌측 컬러 바 stripe 모션
- "확인" 액션 시 상태 토글 — mock 로컬 state

### Files
- `app/alarm-list/page.tsx`
- `views/alarm-list/AlarmListView.tsx`
- `views/alarm-list/components/{AlarmFilters,AlarmTable,AlarmRow,SeverityBadge}.tsx`
- `lib/mock/alarms.ts`

---

## 5. 공통 컨펌 포인트 (작업 시 발생할 결정)

다음 중 어떤 것이 발생하면 즉시 사용자에게 묻는다:
- 스크랩본에는 없지만 UX상 추가가 자연스러운 요소 (예: 빈 상태 일러스트, 토스트 도입, 로딩 스켈레톤 디테일)
- 차트 시리즈 색상이 토큰과 불일치하는 경우 매핑 방식
- 한국어 카피가 너무 어색하거나 의미가 모호한 경우 수정 여부
- 라우트 간 링크가 스크랩본상 어디로 가는지 확실치 않은 경우
- 인터랙션이 원본에 없는데 추가가 필요한 경우 (정렬, 검색, 페이지네이션 등)
