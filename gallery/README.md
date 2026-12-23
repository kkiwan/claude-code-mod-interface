# gallery

Claude Code의 UI 컴포넌트 샘플을 하나씩 그려 보는 패널(pane) 플러그인입니다.
`$.ui.resolve(e)`가 돌려주는 컴포넌트(`Box`, `Text`, `Button`, `Input`, `Select`, `Link`, `Markdown`, `Code`, `Raster`, `Svg`)가 실제로 어떻게 보이는지 확인하는 용도입니다.

## 기능

- `/gallery` 명령으로 "Gallery" pane을 엽니다.
- pane에는 샘플 **하나**만 그려집니다. 현재 활성화된 샘플은 `Svg`(높이가 점점 높아지는 세 개의 막대)입니다.
- 나머지 샘플은 `hooks/register.js`에 주석으로 들어 있습니다.
- `Esc`로 pane을 닫습니다.

## 샘플 목록

| 컴포넌트          | 보여 주는 내용                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| `Text`            | 일반 텍스트, `bold`, `weight`, `italic`, `underline`, `strikethrough`, `dimColor`, `inverse`, 글자색/배경색 |
| `Markdown`        | 제목, 굵게, 인라인 코드, 목록, 인용문이 들어간 마크다운                                              |
| `Link`            | `href`와 `label`이 있는 링크                                                                         |
| `Code`            | `language`와 `startLine`을 지정한 JavaScript 코드                                                    |
| `Code` (diff)     | `format: "diff"`로 그린 변경 내역                                                                    |
| `Box`             | `flexDirection`, `gap`, `columnGap`을 쓴 행/열 배치와 `borderStyle: "round"` 테두리                  |
| `Button`          | 기본 버튼, `hotkey`와 `plain`을 쓴 버튼, `dimColor` 버튼                                             |
| `Input`           | `label`, `placeholder`, `submitLabel`이 있는 입력란                                                  |
| `Select`          | 세 가지 형식(MarkDown / HTML / Plain text) 중 하나를 고르는 선택 목록                                |
| `Raster`          | 3×2 칸에 색을 입힌 그리드 (`cellsOf`로 칸을 base64로 압축)                                           |
| `Svg` _(활성)_    | `alt`, `width`, `height`, `source`로 그린 SVG 막대 그래프                                            |

## 사용법

1. 이 폴더를 플러그인으로 불러온 채 Claude Code를 실행합니다.

   ```sh
   claude --plugin-dir /path/to/gallery
   ```

2. 프롬프트에 `/gallery`를 입력합니다.

### 다른 샘플 보기

`hooks/register.js`의 `ui.render` hook에서 현재 활성화된 `return Svg({...})`를 주석 처리하고, 보고 싶은 샘플의 `return ...` 블록 주석을 풉니다. 한 번에 하나의 `return`만 활성화되어 있어야 합니다.

## 프로젝트 구조

```
gallery/
├── .claude-plugin/
│   ├── plugin.json        # 플러그인 이름, 버전, 설명
│   └── types/             # 에디터용 타입 정의 (claude-code, tools, mcp)
├── hooks/
│   ├── hooks.json         # 불러올 hook 모듈 목록
│   └── register.js        # 명령 등록, pane 열기, 샘플 렌더링
└── tsconfig.json          # 타입 검사 설정 (.claude-plugin/types 상속)
```

## 동작 방식

`hooks/register.js`의 `register(on)`이 세 가지 이벤트에 hook을 겁니다.

- **`session.start`**: `/gallery` 명령을 등록합니다.
- **`command.run`** (`gallery`): `$.ui.open`으로 id가 `gallery`인 pane을 열고 포커스를 줍니다 (`closeOnEscape: true`).
- **`ui.render`** (`Pane`): `requestId`가 `gallery`인 pane만 그리고, 나머지는 `next(e)`로 넘깁니다. `$.ui.resolve(e)`로 컴포넌트를 받아 샘플 하나를 반환합니다.

파일 상단의 보조 코드:

- `noop`: 콜백이 필요한 샘플(`Button`, `Input`)에 넘기는 빈 함수
- `picked`: `Select` 샘플이 선택한 값을 담아 두는 변수
- `cellsOf(rows)`: `[문자, 색]` 2차원 배열을 `Raster`가 받는 base64 칸 데이터로 바꾸는 함수

## 타입 검사

`tsconfig.json`은 `.claude-plugin/types`의 타입 정의를 사용하므로, 에디터에서 `$` API 자동 완성과 타입 검사를 받을 수 있습니다 (`noEmit` — 빌드 산출물은 없습니다).

## 정보

- 버전: 0.1.0
- 작성자: Kim,Kiwan
