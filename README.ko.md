# UIWhiz — AI 친화적 UI 모션 컴포넌트 라이브러리

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**프로덕션에 바로 쓸 수 있는 UI 모션 컴포넌트 128개**, Apache-2.0으로 완전 오픈소스입니다. 유료 등급도 라이선스 키도 없습니다 — 전체 라이브러리를 Apache-2.0에 따라 자유롭게 사용·연구·수정·재배포할 수 있습니다.

독립 개발자와 AI 코딩 워크플로를 위해 만들었습니다: 각 컴포넌트는 의존성 없는 단일 자립형 HTML 파일(≤30KB)로, 여러분이나 AI 코딩 에이전트가 어떤 프로젝트에도 복사해 adapt할 수 있습니다.

## 왜 "AI 친화적"인가

- **단일 파일, 의존성 제로**
- **디자인 토큰이 단일 진실 공급원 (`--uiw-*` CSS 변수, design-tokens.yaml 참조)**
- **기계가 읽을 수 있는 명세 docs/DESIGN.md, docs/INTERACTIONS.md**
- **통일된 데이터 계약 (uiw-params + postMessage)**
- **자체 검증: node tests/validate-component.mjs가 128개 전체 검증**
- **AI 에이전트 인터페이스 컴포넌트 24개**

## AI 에이전트를 위해

이 라이브러리는 사람이 읽는 것뿐 아니라 AI 코딩 에이전트가 배포하도록 만들어졌습니다. 에이전트가 다음 파일을 순서대로 읽게 하세요:

1. [`llms.txt`](llms.txt) — 에이전트 진입점: 128개 컴포넌트 전체 카탈로그, 요약, 각 사양 페이지 링크.
2. [`manifest.json`](manifest.json) — 기계 판독 카탈로그: 컴포넌트 메타데이터, 파라미터 스키마, 테마 패밀리, 디자인 토큰.
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — `--uiw-*` 토큰의 단일 진실 원본; 컴포넌트를 수정하지 말고 변수를 덮어쓰세요.
4. [`docs/DESIGN.md`](docs/DESIGN.md)와 [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — 에이전트가 직접 소비하도록 작성된 디자인 시스템 및 인터랙션 규칙.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — 각 컴포넌트는 의존성 없는 단일 파일이며, `uiw-params` JSON 블록이 모든 파라미터를 선언하고 테마/대비/변형은 통일된 `postMessage` + CSS 변수 계약을 따릅니다. 파일을 복사하고 파라미터를 설정하면 끝 — 빌드 단계 없음.
6. [`i18n/`](i18n/) — 컴포넌트 이름·요약·카테고리 8개 언어(`en` 원본; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — 기계 판독 공휴일 캘린더와 21개 시즌 테마 팩.

그다음 에이전트가 스스로 검증하게 하세요:

```bash
node tools/validate.mjs            # 128개 컴포넌트 전체
node tests/validate-themes.mjs     # 공휴일 팩 21개, 168개 검사
```

로드맵(아직 저장소에 없음): `llms-full.txt`, MCP 서버, Agent Skill 배포 패키지.

## 구성

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

축제 테마 팩 21개(themes/)와 테마 패밀리 7종 + 고대비 모드, prefers-reduced-motion 존중. 컴포넌트는 실제 프로덕션 사이트에서 검증 후 수록되며 활발히 유지보수됩니다.

## 프로덕션 적용

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — 8개 언어 브라우저 게임 포털
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — 8개 언어 온라인 도구 사이트, 도구 240+개

## 언어 (i18n)

컴포넌트 이름·요약·카테고리를 i18n/에 8개 언어로 제공합니다: English(원본), 中文, Deutsch, Português, Français, Español, 한국어, 日本語. 영어가 원본이며 나머지 7개 언어는 기계 번역으로 pending native review 표시 — 풀 리퀘스트 교정 환영합니다.

## 빠른 시작

브라우저에서 컴포넌트를 바로 열거나, 파일을 프로젝트에 복사해 --uiw-* 변수를 덮어쓰세요.

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## 로드맵

MCP 서버와 Agent Skill 배포 패키지(개발 중); 에이전트/엔터프라이즈 컴포넌트 추가; 축제 팩과 테마 추가.

## 라이선스

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY. 상용 웹·macOS·iOS App Store 배포에도 적합한 허용적 오픈소스 라이선스입니다.
