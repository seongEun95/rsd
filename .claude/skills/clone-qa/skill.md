---
name: clone-qa
description: 클론 산출물의 경계면(셸 ↔ 페이지) 정합성을 검증하는 절차. 빌드 통과, 라우트 200, 토큰 일관 사용, 클라이언트 경계 적정성, 콘솔 에러 부재를 확인. clone-qa 에이전트의 메인 스킬.
---

# Clone QA

검증은 **점진적**으로: 셸 완료 시 1회, 각 페이지 완료 시마다 1회, 전체 완료 후 통합 1회.

## 1. 정적 검증

```bash
pnpm exec next build         # 반드시 통과
pnpm exec eslint .           # 경고 0 또는 의도 설명
```

빌드 실패 → 즉시 보고, QA 중단. 다른 단계 검증 진행하지 않음.

## 2. 셸 ↔ 페이지 경계면 (가장 중요)

MANIFEST가 약속한 export와 실제 페이지 import의 매칭을 확인:

```bash
# MANIFEST에 선언된 컴포넌트
grep -oE 'components/[a-zA-Z/]+' _workspace/01_shell/MANIFEST.md | sort -u > /tmp/manifest_exports.txt

# 페이지에서 실제 import
grep -rhoE "from ['\"]@/components/[^'\"]+['\"]" app/ components/{alarm-list,plant-list,plant-report,workspace}/ 2>/dev/null \
  | sed -E "s/from ['\"]@\///;s/['\"]$//" | sort -u > /tmp/page_imports.txt
```

- `page_imports - manifest_exports` 차이는 페이지가 셸에 없는 걸 import하는 경우 → 셸 보완 또는 페이지 자체 컴포넌트로 강등.
- `manifest_exports - page_imports`는 셸의 미사용 export → 추후 정리 후보, 즉시 결함은 아님.

## 3. 토큰 사용 일관성

하드코딩 색상 검출:
```bash
grep -rnE '#[0-9a-fA-F]{3,8}\b' app/ components/ lib/ \
  | grep -v 'globals.css\|theme.ts\|lib/mocks' \
  | grep -v '//\s*ok:'
```
출력이 있으면 결함. 예외는 `// ok:` 주석 필요.

Tailwind 임의값(`bg-[#xxxxxx]`)도 동일 검출:
```bash
grep -rnE '\[(#[0-9a-fA-F]+|rgb)' app/ components/
```

## 4. 클라이언트 경계 검증

```bash
# "use client" 위치
grep -rn '"use client"' app/ components/
```

- layout/page에 `"use client"` 있으면 의심 → 사유 확인.
- 차트/드로어/필터 잎에 없으면 누락 가능성 → 빌드는 통과해도 실행 시 에러.

## 5. 런타임 검증

```bash
pnpm dev &   # 백그라운드
sleep 5
for r in / /plant-list /plant-report /alarm-list; do
  curl -s -o /dev/null -w "%{http_code} $r\n" http://localhost:3000$r
done
```
모두 200이어야 한다. 가능하면 Playwright/Puppeteer로 콘솔 에러 캡처:
```bash
# 가벼운 대안: 브라우저 devtools 수동 확인 후 결과 기재
```

## 6. 보고서 형식

`_workspace/03_qa/{phase}_{target}_REPORT.md`:

```md
# QA Report — {phase} / {target}

## 요약
- 정적: PASS / FAIL
- 경계면: PASS / FAIL (n건)
- 토큰: PASS / FAIL (n건)
- 클라이언트 경계: PASS / FAIL (n건)
- 런타임: PASS / FAIL (n건)

## 결함
### [FAIL] components/plant-list/PlantTable.tsx:14
- 기대: theme.primary 또는 Tailwind 토큰
- 실제: `style={{ color: "#409EFF" }}`
- 수정 힌트: `text-primary` 클래스로 교체. 토큰 정의는 lib/theme.ts:3.
- 담당: page-cloner(plant-list)
```

수정은 QA가 하지 않는다. 보고 후 leader가 담당 에이전트에 재작업 지시.
