# Vibe Coding

> 프롬프트를 입력하면 AI가 코드를 생성하고, 실시간으로 미리보기를 보여주는 웹 기반 바이브 코딩 도구

## 소개

Vibe Coding은 사용자가 자연어로 원하는 웹 컴포넌트나 페이지를 설명하면, Google Gemini AI가 HTML/CSS/JS 코드를 자동 생성하고 실시간으로 결과를 미리보기할 수 있는 도구입니다.

## 주요 기능

- **자연어 코드 생성** — 프롬프트 입력만으로 완성된 웹 코드를 생성
- **실시간 미리보기** — 생성된 코드가 즉시 iframe 미리보기에 렌더링
- **코드 에디터** — Monaco Editor로 생성된 코드를 하이라이팅과 함께 확인
- **대화형 수정** — 대화 히스토리를 유지하여 "버튼 색 바꿔줘" 같은 후속 수정 가능
- **코드 복사** — 원클릭으로 생성된 코드 클립보드 복사
- **반응형 디자인** — 데스크톱 / 모바일 대응

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | React + TypeScript |
| 빌드 도구 | Vite |
| 코드 에디터 | Monaco Editor (`@monaco-editor/react`) |
| AI API | Google Gemini API (무료 티어) |
| 스타일링 | CSS Modules + CSS Custom Properties |
| 디자인 | 다크 테마 |

## 프로젝트 구조

```
src/
├── main.tsx                  # 앱 진입점
├── App.tsx                   # 최상위 레이아웃
├── App.module.css
├── types/
│   └── index.ts              # TypeScript 타입 정의
├── services/
│   └── geminiApi.ts          # Gemini API 호출 로직
├── hooks/
│   └── useGemini.ts          # AI 상태 관리 커스텀 훅
├── utils/
│   └── codeExtractor.ts      # AI 응답에서 코드 추출
├── styles/
│   └── global.css            # 글로벌 스타일 (다크 테마)
└── components/
    ├── Header.tsx            # 상단 헤더
    ├── ChatPanel.tsx         # 왼쪽 채팅 패널
    ├── ChatMessage.tsx       # 채팅 메시지 버블
    ├── PromptInput.tsx       # 프롬프트 입력창
    ├── LoadingIndicator.tsx  # AI 응답 대기 애니메이션
    ├── CodeEditor.tsx        # Monaco 코드 에디터
    ├── CopyButton.tsx        # 코드 복사 버튼
    └── LivePreview.tsx       # 실시간 미리보기 (iframe)
```

## 화면 구성

```
┌──────────────────────────────────────────────┐
│  Header — Vibe Coding                        │
├──────────────┬───────────────────────────────┤
│              │  Generated Code (Monaco)       │
│  Chat Panel  │                               │
│              ├───────────────────────────────┤
│  프롬프트     │  Live Preview (iframe)        │
│  입력창      │                               │
└──────────────┴───────────────────────────────┘
```

## 시작하기

### 1. 의존성 설치

```bash
cd vibe-coding
npm install
```

### 2. API 키 설정

[Google AI Studio](https://aistudio.google.com/apikey)에서 무료 Gemini API 키를 발급받은 후, `.env` 파일을 수정합니다.

```
VITE_GEMINI_API_KEY=발급받은_API_키
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

### 4. 프로덕션 빌드

```bash
npm run build
```

## 사용 방법

1. 채팅 입력창에 만들고 싶은 것을 설명합니다 (예: "깔끔한 로그인 폼을 만들어줘")
2. AI가 코드를 생성하면 오른쪽 상단 에디터에 코드가 표시됩니다
3. 오른쪽 하단에서 생성된 결과물을 실시간으로 확인합니다
4. 추가 수정이 필요하면 채팅으로 요청합니다 (예: "배경색을 파란색으로 바꿔줘")

## 데이터 흐름

```
사용자 프롬프트 입력
       ↓
  useGemini 훅 → Gemini API 호출
       ↓
  AI 응답 수신 → codeExtractor로 코드 추출
       ↓
  ┌─────────────────────────────┐
  │ ChatPanel ← 대화 메시지 표시 │
  │ CodeEditor ← 코드 표시       │
  │ LivePreview ← 실시간 렌더링  │
  └─────────────────────────────┘
```
