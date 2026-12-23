import { expect, test } from "claude-code/testing";

// 앱을 제외하고, Claude Code가 이 pane의 ui.render hook에 넘기는 값입니다
const PANE = {
  plugin: "hello-tabs",
  component: "Pane",
  requestId: "hello-tabs",
  viewport: { columns: 100, rows: 30 },
  props: {
    title: "Hello tabs",
    isFocused: true,
    bodyColumns: 60,
    placement: "inline",
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const;

test("두 번째 탭은 누른 횟수를 집계하고 그 수치를 저장합니다", async ($, on) => {
  // $.store를 Map으로 스텁해 mod가 저장한 값을 테스트가 읽을 수 있게 합니다
  const saved = new Map<string, unknown>();
  on("store.get", ($, e) => ({ value: saved.get(e.key) }));
  on("store.set", ($, e) => {
    saved.set(e.key, e.value);
    return { value: undefined };
  });

  // 앱마다 pane을 한 번씩 그립니다
  for (const surface of ["terminal", "desktop"] as const) {
    const ui = await $.ui.mount({ ...PANE, surface });
    // mod가 버튼에 준 key로 누릅니다
    await ui.press({ key: "tab-two" });
    await ui.press({ key: "more" });
    // 둘째 탭의 카운트 줄이 그려졌는지 봅니다
    expect(await ui.find({ type: "Text", text: /^Count: \d+$/ })).toBeDefined();
    await ui.unmount();
  }

  // 앱마다 한 번씩 눌렀으니 합이 2입니다
  expect(saved.get("count")).toBe(2);
});

test("/clear 명령어를 실행한 후 저장된 카운트가 다시 나타납니다.", async ($, on) => {
  on("store.get", () => ({ value: 7 })); // store에는 이미 7이 들어 있습니다
  on("classic.SessionStart", () => ({})); // hook이 next(e)로 넘긴 이벤트에 답합니다
  await $.classic.SessionStart({ source: "clear" });

  const ui = await $.ui.mount({ ...PANE, surface: "terminal" });
  await ui.press({ key: "tab-two" });
  // 기본값 0이 아니라 저장된 카운트가 보여야 합니다
  expect(await ui.find({ type: "Text", text: "Count: 7" })).toBeDefined();
});
