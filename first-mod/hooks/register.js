// 아래의 훅들이 공유하는 카운트
let calls = 0;

// 클로드 코드는 모드가 로드될 때 이 함수를 한 번 호출
export function register(on) {
  // 세션이 시작될 때(첫 프롬프트 전) 실행
  on("session.start", async ($, e, next) => {
    // /tally 명령 추가
    await $.command.register({
      name: "tally",
      description: "클로드가 몇 번의 도구 호출을 수행했는지 표시하세요",
    });
    // /tally-reset 명령 추가
    await $.command.register({
      name: "tally-reset",
      description: "도구 호출 카운트를 0으로 초기화합니다",
    });
    // 평소처럼 세션 시작
    return next(e);
  });

  // 클로드가 도구를 쓰려고 할 때마다 실행
  on("tool.call", async ($, e, next) => {
    calls += 1;
    // 클로드 코드에게 인터페이스를 다시 그려달라고 요청, 새로운 개수가 표시
    $.ui.invalidate("ui.render");

    // 평소처럼 도구 호출
    return next(e);
  });

  // /tally를 입력할 때 실행, 매처 덕분에 그 외에는 미실행
  on("command.run", { command: "tally" }, async () => {
    // transcript에 표시할 내용
    return {
      text: "Claude has made " + calls + " tool calls since this mod loaded",
    };
  });

  // /tally-reset을 입력할 때 실행: 카운트를 0으로 초기화
  on("command.run", { command: "tally-reset" }, async ($) => {
    calls = 0;
    // 스피너의 카운트도 다시 그리기
    $.ui.invalidate("ui.render");
    return { text: "Tally reset to 0" };
  });

  // 클로드 코드가 스피너를 그릴 때마다 실행
  on("ui.render", { component: "Spinner" }, async ($, e, next) => {
    // 스피너 단어 뒤에 카운트 추가
    return next({
      ...e,
      // props: { ...e.props, suffix: " · tool calls: " + calls + "..." },
      props: { ...e.props, suffix: " · tool used: " + calls + "..." },
    });
  });
}
