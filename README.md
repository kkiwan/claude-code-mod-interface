# Claude Code mods

Claude Code의 hook 모듈로 만든 작은 플러그인(mod) 예제 모음입니다.
각 폴더가 독립된 플러그인이며, 폴더마다 자세한 설명이 담긴 README가 있습니다.

## 플러그인 목록

| 폴더                          | 명령           | 설명                                                                                   |
| ----------------------------- | -------------- | -------------------------------------------------------------------------------------- |
| [`first-mod`](./first-mod/)   | `/tally`, `/tally-reset` | Claude의 도구 호출 횟수를 세어 스피너 옆에 표시. `tool.call` 가로채기와 `Spinner` 렌더링 수정을 보여 줍니다. |
| [`hello-tabs`](./hello-tabs/) | `/hello-tabs`  | 탭 두 개와 카운터가 있는 pane. 명령 등록, pane 렌더링, `$.store` 저장을 보여 줍니다.   |
| [`gallery`](./gallery/)       | `/gallery`     | UI 컴포넌트(`Text`, `Box`, `Button`, `Input`, `Select`, `Code`, `Svg` 등) 샘플을 하나씩 그려 보는 pane |

## 사용법

원하는 플러그인 폴더를 지정해 Claude Code를 실행한 뒤, 해당 명령을 입력합니다.

```sh
claude --plugin-dir ./first-mod
claude --plugin-dir ./hello-tabs
claude --plugin-dir ./gallery
```

## 공통 구조

```
<plugin>/
├── .claude-plugin/
│   ├── plugin.json        # 플러그인 이름, 버전, 설명
│   └── types/             # 에디터용 타입 정의
├── hooks/
│   ├── hooks.json         # 불러올 hook 모듈 목록
│   └── register.js        # register(on)에서 이벤트에 hook을 겁니다
├── tests/                 # (선택) claude-code/testing으로 쓴 *.test.ts
└── tsconfig.json          # 타입 검사 설정 (.claude-plugin/types 상속)
```

## 테스트

`tests/` 폴더가 있는 플러그인(`first-mod`, `hello-tabs`)은 다음 명령으로 테스트를 실행합니다.

```sh
claude plugin test ./first-mod
claude plugin test ./hello-tabs
```
