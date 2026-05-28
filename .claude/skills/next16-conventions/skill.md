---
name: next16-conventions
description: 이 프로젝트의 Next.js 16 + React 19 + Tailwind 4 규약 가드레일. Next.js 코드를 작성하거나 수정하기 전에 반드시 이 스킬을 로드하라. App Router 파일 구조, Server/Client Component 경계, Tailwind 4 @theme, 그리고 이 프로젝트가 강조한 "이건 네가 아는 Next.js가 아니다" breaking change를 다룬다. Next.js 라우트, layout, page, metadata, image, font, css, route handler 작업 시 즉시 트리거할 것.
---

# Next 16 Conventions (이 프로젝트 전용)

`AGENTS.md`는 분명히 경고한다: **"This is NOT the Next.js you know."** 학습 데이터의 패턴을 그대로 쓰지 말고, 작업 직전에 관련 문서를 읽어라.

## 작업 전 필독

대상 작업과 매칭되는 문서를 먼저 읽는다 (1~2개로 충분, 전체 통독 금지):

| 작업 | 읽을 파일 |
|------|----------|
| 새 라우트 / layout / page | `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` |
| Server vs Client Component | `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md` |
| metadata / `<head>` | `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` |
| 이미지 | `.../12-images.md` |
| CSS / Tailwind | `.../11-css.md` |
| 라우트 핸들러 (mock API) | `.../15-route-handlers.md` |
| 캐싱 / fetch | `.../08-caching.md` |
| 업그레이드 / deprecation | `.../18-upgrading.md` |

문서 상단의 `{/* AI agent hint: ... */}` 주석은 새로운 규약을 직접 알려준다. **반드시 읽고 따른다.** (예: `unstable_instant` export, suspense 변경 등.)

## 절대 원칙

1. **추측 금지**: 함수명/옵션명이 기억나면 grep 또는 위 문서로 1회 확인 후 사용.
2. **deprecated API 금지**: 문서에 `Deprecated` 표시된 API는 새 코드에서 사용하지 않는다.
3. **`use client` 최소화**: 상호작용(이벤트, 상태, 브라우저 API)이 진짜 필요한 잎(leaf) 컴포넌트에만 둔다. Layout/Page는 기본 Server.
4. **`pages/` 디렉토리 만들지 않음**: 이 프로젝트는 App Router 전용. 혼합 금지.
5. **Tailwind 4 사용**: `tailwind.config.js`가 없다. 토큰은 `app/globals.css`의 `@theme {}` 블록 또는 `@import "tailwindcss"` 뒤 CSS 변수로 정의.

## 파일 구조

```
app/
  layout.tsx           # 루트 — <html><body> 필수
  globals.css          # @import "tailwindcss"; + @theme {}
  page.tsx             # /
  {route}/page.tsx     # /{route}
components/            # 라우트 외부, 공유 UI
lib/                   # 유틸/토큰/목업
public/                # 정적 자산
```

## 흔한 함정

- `next/image`의 `src`에 외부 URL 쓰려면 `next.config.ts`에 `images.remotePatterns` 설정 필요 → 이 프로젝트에선 가급적 `public/`에 두거나 `<img>` 사용.
- Server Component에서 `useState`/`onClick` 쓰면 빌드 에러 → `"use client"` 추가 또는 컴포넌트 분리.
- `metadata` export는 Server Component에서만 동작.
- 클라이언트 전용 라이브러리(echarts, recharts 등)는 `"use client"` 컴포넌트로 격리.

## 검증

코드를 쓴 후 반드시:

```bash
pnpm exec next build
```

빌드 에러는 무시 금지. lint 경고도 의도된 게 아니면 수정.
