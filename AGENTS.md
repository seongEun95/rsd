<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project conventions

## 구조 / 컴포넌트
- 재사용 가능한 컴포넌트는 반드시 분리한다. 한 페이지에서만 쓰여도 의미 단위로 쪼개는 것을 우선한다.
- 폴더 구조는 가장 보편적인 Next.js App Router 컨벤션을 따른다 (`app/`, `components/`, `lib/`, `hooks/`, `views/`, `public/` 등).
- `app/` 하위의 라우팅 파일(`page.tsx`, `layout.tsx`, `loading.tsx` 등)은 **항상 서버 컴포넌트로 유지**한다. `"use client"`를 붙이지 않는다.
- 클라이언트 컴포넌트는 별도의 `views/` 폴더 하위에 둔다. 라우팅 파일은 `views/`의 클라이언트 컴포넌트를 import해서 렌더링하는 얇은 껍데기로 둔다.

## 스타일 / 애니메이션
- 애니메이션은 **Framer Motion**을 적극적으로 활용한다. 페이지 진입, 인터랙션, 마이크로 인터랙션 모두 자연스럽게 처리.

## 코드 품질
- 페이지 당 코드는 간결하게 유지하고 모듈화를 잘 한다. 한 파일이 비대해지면 즉시 분리한다.
- 그 외 문법·컨벤션은 가장 보편적인 표준(Next.js / React / TypeScript 공식 권장)을 따른다.

# Agent / orchestration

- **오케스트레이션 역할**(전체 파이프라인 조율, 계획 수립)은 **Opus** 모델을 사용한다.
- **하위 실행 에이전트**(page-cloner, shell-architect, clone-qa 등 단일 작업 수행)는 **Sonnet** 모델을 사용한다.
