# first-mod

Claude의 도구 호출 횟수를 세어 스피너 옆에 보여 주고, 그 횟수를 확인·초기화하는 명령을 추가하는 Claude Code 플러그인입니다.
hook 모듈로 이벤트를 가로채고(`tool.call`), 기존 UI를 고치고(`ui.render`의 `Spinner`), 명령을 추가하는(`command.run`) 방법을 보여 주는 첫 예제입니다.

## 기능

- Claude가 도구를 호출할 때마다 카운트를 1씩 올립니다.
- 작업 중 스피너 문구 뒤에 ` · tool used: N...`을 붙여 현재 카운트를 보여 줍니다.
- `/tally`: 이 mod가 로드된 뒤 Claude가 호출한 도구 횟수를 transcript에 출력합니다.
- `/tally-reset`: 카운트를 0으로 초기화합니다.
- 카운트는 메모리에만 있으므로, mod가 다시 로드되면 0부터 시작합니다.

## 사용법

1. 이 폴더를 플러그인으로 불러온 채 Claude Code를 실행합니다.

   ```sh
   claude --plugin-dir /path/to/first-mod
   ```

2. Claude에게 도구를 쓰는 작업을 시킨 뒤, 프롬프트에 `/tally`를 입력합니다.

## 프로젝트 구조

```
first-mod/
├── .claude-plugin/
│   ├── plugin.json        # 플러그인 이름(mod-test), 버전, 설명
│   └── types/             # 에디터용 타입 정의 (claude-code, tools, mcp)
├── hooks/
│   ├── hooks.json         # 불러올 hook 모듈 목록
│   └── register.js        # 명령 등록, 도구 호출 집계, 스피너 표시
├── tests/
│   └── first-mod.test.ts  # /tally 동작 테스트
└── tsconfig.json          # 타입 검사 설정 (.claude-plugin/types 상속)
```

## 동작 방식

`hooks/register.js`의 `register(on)`이 네 가지 이벤트에 hook을 겁니다. 모든 hook은 모듈 수준 변수 `calls`를 공유합니다.

- **`session.start`**: `/tally`와 `/tally-reset` 명령을 등록합니다.
- **`tool.call`**: `calls`를 1 올리고 UI를 다시 그리도록 요청한 뒤, `next(e)`로 원래 도구 호출을 그대로 진행합니다.
- **`command.run`** (`tally`): `{ text: "Claude has made N tool calls since this mod loaded" }`를 반환합니다.
- **`command.run`** (`tally-reset`): `calls`를 0으로 되돌리고 `"Tally reset to 0"`을 반환합니다.
- **`ui.render`** (`Spinner`): `e.props.suffix`에 카운트 문구를 넣어 `next`로 넘깁니다.

## 테스트

`tests/first-mod.test.ts`는 `claude-code/testing` 키트로 작성되어 있습니다.

- 도구 호출에 대신 답하는 stub(`on("tool.call", ...)`)을 걸어 실제 도구는 실행하지 않습니다.
- `$.tool.call`로 도구 호출을 두 번 일으킨 뒤, `/tally`가 `2`를 보고하는지 확인합니다.

```sh
claude plugin test ./first-mod
```

## 타입 검사

`tsconfig.json`은 `.claude-plugin/types`의 타입 정의를 사용하므로, 에디터에서 `$` API 자동 완성과 타입 검사를 받을 수 있습니다 (`noEmit` — 빌드 산출물은 없습니다).

## 정보

- 버전: 0.1.0
- 작성자: Kim,Kiwan
