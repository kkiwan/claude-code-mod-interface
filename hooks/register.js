// pane의 id. pane을 열 때와 그릴 때 알아보는 데 씁니다
const PANE = "hello-tabs";

// pane이 보여 줄 상태: 열린 탭과 카운터 값
let tab = "one";
let count = 0;

export function register(on) {
  // 첫 프롬프트 전에 실행되고, 리로드 뒤에도 다시 실행됩니다
  on("session.start", async ($, e, next) => {
    await $.command.register({
      name: "hello-tabs",
      description: "Open the hello-tabs pane",
    });
    // 이전 세션이 저장한 숫자가 있으면 불러옵니다
    const saved = await $.store.get("count");
    if (typeof saved === "number") count = saved;
    return next(e);
  });

  // /hello-tabs를 입력하면 실행됩니다
  on("command.run", { command: "hello-tabs" }, async ($) => {
    // pane을 열고, 키보드를 주고, Esc로 닫을 수 있게 합니다
    await $.ui.open({
      id: PANE,
      title: "Hello tabs",
      focus: true,
      closeOnEscape: true,
    });
    // transcript에는 아무것도 출력하지 않습니다
    return {};
  });

  // Claude Code가 pane을 그릴 때마다 실행됩니다
  on("ui.render", { component: "Pane" }, async ($, e, next) => {
    // 다른 mod의 pane은 건드리지 않습니다
    if (e.requestId !== PANE) return next(e);
    // 이 앱이 그릴 수 있는 요소를 가져옵니다
    const { Box, Text, Button } = $.ui.resolve(e);
    // Claude Code에 이 hook을 다시 실행해 달라고 요청합니다
    const redraw = () => $.ui.invalidate("ui.render");

    // 탭 하나: 누르면 그 탭으로 바뀌는 버튼
    const tabButton = (name, label, hotkey) =>
      Button({
        key: "tab-" + name,
        label,
        hotkey,
        plain: true,
        // 열려 있지 않은 탭은 흐리게 그립니다
        dimColor: tab !== name,
        onPress: () => {
          tab = name;
          redraw();
        },
      });

    // 탭 아래에 들어갈 내용. 열린 탭에 따라 달라집니다
    const body =
      tab === "one"
        ? [Text({ children: ["This is the first tab."] })]
        : [
            Box({
              flexDirection: "row",
              columnGap: 2,
              children: [
                Button({
                  key: "more",
                  label: "Add one",
                  hotkey: "a",
                  onPress: async () => {
                    count += 1;
                    redraw();
                    // 다시 시작해도 남도록 숫자를 저장합니다
                    await $.store.set("count", count);
                  },
                }),
                Text({ children: ["Count: " + count] }),
              ],
            }),
          ];

    // pane 전체: 탭 줄, 빈 줄, 본문
    return Box({
      flexDirection: "column",
      children: [
        Box({
          flexDirection: "row",
          columnGap: 3,
          children: [
            tabButton("one", "One", "1"),
            tabButton("two", "Two", "2"),
          ],
        }),
        Text({ children: [" "] }),
        ...body,
      ],
    });
  });
}
