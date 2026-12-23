# hello-tabs

탭 두 개와 카운터가 있는 패널(pane)을 여는 Claude Code 플러그인입니다.
Claude Code의 hook 모듈로 명령을 등록하고, pane을 그리고, 값을 저장하는 방법을 보여 주는 작은 예제입니다.

## 기능

- `/hello-tabs` 명령으로 "Hello tabs" pane을 엽니다.
- **One** 탭: 안내 문구를 보여 줍니다.
- **Two** 탭: `Add one` 버튼으로 카운터를 1씩 올립니다.
- 카운터 값은 `$.store`에 저장되어, 세션을 다시 시작해도 유지됩니다.

## 단축키

| 키    | 동작                 |
| ----- | -------------------- |
| `1`   | One 탭으로 이동      |
| `2`   | Two 탭으로 이동      |
| `a`   | 카운터 +1 (Two 탭)   |
| `Esc` | pane 닫기            |

## 사용법

1. 이 폴더를 플러그인으로 불러온 채 Claude Code를 실행합니다.

   ```sh
   claude --plugin-dir /path/to/hello-tabs
   ```

2. 프롬프트에 `/hello-tabs`를 입력합니다.

## 프로젝트 구조

```
hello-tabs/
├── .claude-plugin/
│   ├── plugin.json        # 플러그인 이름, 버전, 설명
│   └── types/             # 에디터용 타입 정의 (claude-code, tools, mcp)
├── hooks/
│   ├── hooks.json         # 불러올 hook 모듈 목록
│   └── register.js        # 명령 등록, pane 열기, 렌더링 로직
├── tests/
│   └── hello-tabs.test.ts # pane 조작과 카운터 저장 테스트
└── tsconfig.json          # 타입 검사 설정 (.claude-plugin/types 상속)
```

## 동작 방식

`hooks/register.js`의 `register(on)`이 세 가지 이벤트에 hook을 겁니다.

- **`session.start`**: `/hello-tabs` 명령을 등록하고, 저장된 카운터 값을 불러옵니다.
- **`command.run`** (`hello-tabs`): `$.ui.open`으로 pane을 열고 포커스를 줍니다.
- **`ui.render`** (`Pane`): id가 `hello-tabs`인 pane만 그립니다. 탭 버튼과 본문을 `Box` / `Text` / `Button`으로 구성하고, 상태가 바뀌면 `$.ui.invalidate("ui.render")`로 다시 그립니다.

## 테스트

`tests/hello-tabs.test.ts`는 `claude-code/testing` 키트로 작성되어 있습니다. `PANE` 상수는 Claude Code가 이 pane의 `ui.render` hook에 넘기는 값(앱 종류 `surface` 제외)을 흉내 냅니다.

- **두 번째 탭 카운터 저장**: `store.get` / `store.set`을 `Map`으로 stub한 뒤, `terminal`과 `desktop` 앱에서 각각 pane을 `$.ui.mount`로 그립니다. 버튼 `key`(`tab-two`, `more`)로 눌러 `Count: N` 줄이 그려지는지, 저장된 `count`가 `2`인지 확인합니다.
- **`/clear` 뒤 카운트 복원**: store에 `7`이 저장된 상태에서 `$.classic.SessionStart({ source: "clear" })`를 일으킨 뒤, 둘째 탭에 `Count: 7`이 보이는지 확인합니다.

```sh
claude plugin test ./hello-tabs
```

> 현재 `/clear` 테스트는 실패합니다. 저장된 카운트를 `session.start`에서만 불러오고 `classic.SessionStart`에는 hook이 없기 때문입니다.

## 타입 검사

`tsconfig.json`은 `.claude-plugin/types`의 타입 정의를 사용하므로, 에디터에서 `$` API 자동 완성과 타입 검사를 받을 수 있습니다 (`noEmit` — 빌드 산출물은 없습니다).

## 정보

- 버전: 0.1.0
- 작성자: Kim,KiWan
