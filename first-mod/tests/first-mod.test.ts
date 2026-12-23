import { expect, test } from "claude-code/testing";

test("/tally는 해당 모드가 감지한 도구 호출 횟수를 보고합니다", async ($, on) => {
  // Claude Code 대신 도구 호출에 답하므로 실제 도구는 실행되지 않습니다
  on("tool.call", () => ({ result: "ok" }));

  // mod의 tool.call hook이 세는 도구 호출을 두 번 일으킵니다
  await $.tool.call({ tool: "Bash", command: "ls" });
  await $.tool.call({ tool: "Read", file_path: "README.md" });

  // /tally를 실행하고 hook이 돌려준 텍스트를 검사합니다
  const answer = await $.command.run({ command: "tally", args: "" });
  expect(answer.text).toBe(
    `Claude has made 2 tool calls since this mod loaded`,
  );
});
