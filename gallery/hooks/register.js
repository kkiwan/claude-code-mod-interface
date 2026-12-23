// 콜백이 필요한 샘플에서 내 콜백 대신 쓰는 빈 함수
const noop = () => {};
// Select 샘플이 선택을 담아 두는 변수
let picked = "md";

// Raster 샘플이 칸을 압축할 때 쓰는 함수
const DEFAULT_COLOR = 0x01000000;
function cellsOf(rows) {
  const numbers = rows
    .flat()
    .flatMap(([char, color]) => [char.codePointAt(0), color, DEFAULT_COLOR]);
  return new Uint8Array(Uint32Array.from(numbers).buffer).toBase64();
}

export function register(on) {
  on("session.start", async ($, e, next) => {
    await $.command.register({
      name: "gallery",
      description: "샘플 창을 엽니다",
    });
    return next(e);
  });

  on("command.run", { command: "gallery" }, async ($, e, next) => {
    await $.ui.open({
      id: "gallery",
      title: "Gallery",
      focus: true,
      closeOnEscape: true,
    });
    return {};
  });

  on("ui.render", { component: "Pane" }, async ($, e, next) => {
    if (e.requestId !== "gallery") return next(e);
    const {
      Box,
      Text,
      Button,
      Input,
      Select,
      Link,
      Markdown,
      Code,
      Raster,
      Svg,
    } = $.ui.resolve(e);

    // return h(Text, null, "Plain text");
    // return Box({
    //   flexDirection: "column",
    //   children: [
    //     Text({ children: ["Plain text"] }),
    //     Text({ bold: true, children: ["bold"] }),
    //     Text({ weight: "semibold", children: ["weight: 'semibold'"] }),
    //     Text({ italic: true, children: ["italic"] }),
    //     Text({ underline: true, children: ["underline"] }),
    //     Text({ strikethrough: true, children: ["strikethrough"] }),
    //     Text({ dimColor: true, children: ["dimColor"] }),
    //     Text({ inverse: true, children: ["inverse"] }),
    //     Text({ color: "red", children: ["color: 'red'"] }),
    //     Text({
    //       backgroundColor: "blue",
    //       children: ["backgroundColor: 'blue'"],
    //     }),
    //   ],
    // });
    // return Markdown({
    //   text: "## 릴리스 노트\n\n이 빌드에는 **두 가지** 수정 사항과 하나의 `플래그`가 포함되어 있습니다:\n\n- 더 빠른 시작\n- 더 적은 확인 메시지\n\n> 인용된 텍스트",
    // });
    // return Link({
    //   href: "https://code.claude.com/docs",
    //   label: "Claude 코드 문서",
    // });
    // return Code({
    //   language: "javascript",
    //   startLine: 1,
    //   source: "const name = 'mods'\nconsole.log('hello ' + name)",
    // });
    // return Code({
    //   format: "diff",
    //   source:
    //     "@@ -1,3 +1,3 @@\n # Mods\n-A mod is a plugin.\n+A mod is a plugin that runs code.\n Read on.",
    // });
    // return Box({
    //   flexDirection: "column",
    //   gap: 1,
    //   children: [
    //     Box({
    //       flexDirection: "row",
    //       columnGap: 4,
    //       children: [
    //         Text({ children: ["a row"] }),
    //         Text({ children: ["of there"] }),
    //         Text({ children: ["items"] }),
    //       ],
    //     }),
    //     Box({
    //       borderStyle: "round",
    //       paddingX: 1,
    //       children: [Text({ children: ["borderStyle: 'round'"] })],
    //     }),
    //   ],
    // });
    // return Box({
    //   flexDirection: "column",
    //   children: [
    //     Button({ key: "save", label: "Save", onPress: noop }),
    //     Button({
    //       key: "next",
    //       label: "Next",
    //       hotkey: "n",
    //       plain: true,
    //       onPress: noop,
    //     }),
    //     Button({ key: "skip", label: "Skip", dimColor: true, onPress: noop }),
    //   ],
    // });
    // return Input({
    //   key: "title",
    //   label: "Title",
    //   placeholder: "제목을 입력하고 Enter 키를 누르세요",
    //   value: "",
    //   submitLabel: "save",
    //   onSubmit: noop,
    // });
    // return Select({
    //   key: "format",
    //   label: "Format",
    //   value: picked,
    //   options: [
    //     { value: "md", label: "MarkDown" },
    //     { value: "html", label: "HTML" },
    //     { value: "txt", label: "Plain text" },
    //   ],
    //   onSelect: (value) => {
    //     picked = value;
    //   },
    // });
    // return Raster({
    //   key: "grid",
    //   columns: 3,
    //   rows: 2,
    //   cells: cellsOf([
    //     [
    //       ["█", 0x2e7d32],
    //       ["█", 0xf9a825],
    //       ["█", 0xc62828],
    //     ],
    //     [
    //       ["█", 0x2e7d32],
    //       ["█", 0x2e7d32],
    //       ["█", 0xf9a825],
    //     ],
    //   ]),
    // });
    return Svg({
      alt: "높이가 점점 높아지는 세 개의 막대",
      width: 120,
      height: 60,
      source:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><rect x="10" y="40" width="20" height="20" fill="#2e7d32"/><rect x="50" y="25" width="20" height="35" fill="#f9a825"/><rect x="90" y="5" width="20" height="55" fill="#c62828"/></svg>',
    });
  });
}
