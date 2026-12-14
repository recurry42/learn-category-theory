const typeExpression = document.querySelector("#type-expression");
const syntaxStage = document.querySelector("#syntax-stage");
const typeStage = document.querySelector("#type-stage");
const valueStage = document.querySelector("#value-stage");
const checkResult = document.querySelector("#check-result");

const showTypeCheck = () => {
  const syntaxValid = typeExpression.value !== "syntax";
  const typeValid = typeExpression.value === "valid";
  syntaxStage.textContent = syntaxValid ? "문법 ✓" : "문법 오류";
  typeStage.textContent = syntaxValid ? (typeValid ? "타입 ✓" : "타입 오류") : "타입 미검사";
  valueStage.textContent = typeValid ? "결과 False" : "실행 전 중단";
  checkResult.textContent = {
    valid: "True는 Bool 값이므로 not에 전달할 수 있습니다.",
    type: '"True"는 문자열입니다. not은 Bool을 받습니다.',
    syntax: "닫는 괄호가 없으므로 문법 검사에서 멈춥니다.",
  }[typeExpression.value];
};

const compositionTarget = document.querySelector("#composition-target");
const compositionOutput = document.querySelector("#composition-output");
const compositionResult = document.querySelector("#composition-result");

const showComposition = () => {
  const [value, message] = {
    length: ["정수 2", "타입 검사 통과. 문자열의 길이는 2입니다."],
    zero: ["정수 0", "타입 검사 통과. 결과 0은 문자열의 실제 길이와 다릅니다."],
    increment: ["연결 불가", "앞 함수가 반환한 문자열을 뒤 함수의 정수 인수로 넘길 수 없습니다."],
  }[compositionTarget.value];
  compositionOutput.textContent = value;
  compositionResult.textContent = message;
};

const setFunction = document.querySelector("#set-function");
const trueImage = document.querySelector("#true-image");
const setResult = document.querySelector("#set-result");

const showSetMapping = () => {
  const constant = setFunction.value === "constant";
  trueImage.textContent = constant ? "True" : "False";
  setResult.textContent = constant
    ? "False와 True가 모두 True로 갑니다."
    : "두 입력이 서로 다른 출력으로 갑니다.";
};

const bottomInput = document.querySelector("#bottom-input");
const bottomValues = document.querySelectorAll(".bottom-value");
const totalOutput = document.querySelector("#total-output");
const partialOutput = document.querySelector("#partial-output");
const bottomResult = document.querySelector("#bottom-result");

const showBottom = () => {
  const diverges = bottomInput.value === "True";
  bottomValues.forEach((value) => {
    value.textContent = bottomInput.value;
  });
  totalOutput.textContent = diverges ? "False" : "True";
  partialOutput.textContent = diverges ? "⊥" : "True";
  bottomResult.textContent = diverges
    ? "입력이 True일 때 not은 False를 반환합니다. 예제의 부분 함수는 계산이 끝나지 않습니다."
    : "입력이 False일 때 두 함수 모두 True를 반환합니다.";
};

const factorialInput = document.querySelector("#factorial-input");
const factorialView = document.querySelector("#factorial-view");
const factorialResult = document.querySelector("#factorial-result");

const factorialSteps = (number) => {
  const steps = [1];
  for (let factor = 2; factor <= number; factor += 1) {
    steps.push(steps.at(-1) * factor);
  }
  return steps;
};

const showFactorial = () => {
  const number = Number(factorialInput.value);
  const steps = factorialSteps(number);
  const factors = Array.from({ length: number }, (_, index) => index + 1);
  const product = factors.length ? factors.join(" × ") : "빈 곱";
  factorialResult.textContent = factorialView.value === "steps"
    ? `누적값 ${steps.join(" → ")}`
    : `${number}! = ${product} = ${steps.at(-1)}`;
};

const purityMode = document.querySelector("#purity-mode");
const callFunction = document.querySelector("#call-function");
const purityResult = document.querySelector("#purity-result");
let calls = 0;
let logEntries = 0;
let runningTotal = 0;

purityMode.addEventListener("change", () => {
  calls = 0;
  logEntries = 0;
  runningTotal = 0;
  purityResult.textContent = "아직 호출하지 않았습니다.";
});

callFunction.addEventListener("click", () => {
  const input = 3;
  calls += 1;
  if (purityMode.value === "log") {
    logEntries += 1;
  }
  if (purityMode.value === "accumulate") {
    runningTotal += input;
  }
  const output = purityMode.value === "accumulate" ? runningTotal : input ** 2;
  purityResult.textContent = `${calls}번째 호출: 반환값 ${output}, 로그 ${logEntries}개, 누적 상태 ${runningTotal}`;
});

const smallDomain = document.querySelector("#small-domain");
const smallInput = document.querySelector("#small-input");
const smallResult = document.querySelector("#small-result");

const showSmallDomain = () => {
  const empty = smallDomain.value === "void";
  smallInput.textContent = empty ? "∅" : "()";
  smallResult.textContent = empty
    ? "Void → Bool은 1개입니다. 대응시킬 입력이 없습니다."
    : "() → Bool은 2개입니다. 유일한 입력 ()을 False 또는 True로 보낼 수 있습니다.";
};

const predicateInput = document.querySelector("#predicate-input");
const predicateResult = document.querySelector("#predicate-result");

const showPredicate = () => {
  const [character] = predicateInput.value;
  predicateResult.textContent = character === undefined
    ? "검사할 문자를 입력하세요."
    : `${JSON.stringify(character)} → ${/[0-9]/.test(character) ? "True" : "False"}`;
};

const memoInput = document.querySelector("#memo-input");
const memoCall = document.querySelector("#memo-call");
const memoResult = document.querySelector("#memo-result");
const cachedFactorials = new Map();
let evaluations = 0;

memoCall.addEventListener("click", () => {
  const input = Number(memoInput.value);
  const cached = cachedFactorials.has(input);
  if (!cached) {
    cachedFactorials.set(input, factorialSteps(input).at(-1));
    evaluations += 1;
  }
  memoResult.textContent = `${input}! = ${cachedFactorials.get(input)}. ${cached ? "저장값 재사용" : "새로 계산"} (실제 계산 ${evaluations}회)`;
});

typeExpression.addEventListener("change", showTypeCheck);
compositionTarget.addEventListener("change", showComposition);
setFunction.addEventListener("change", showSetMapping);
bottomInput.addEventListener("change", showBottom);
factorialInput.addEventListener("change", showFactorial);
factorialView.addEventListener("change", showFactorial);
smallDomain.addEventListener("change", showSmallDomain);
predicateInput.addEventListener("input", showPredicate);
showTypeCheck();
showComposition();
showSetMapping();
showBottom();
showFactorial();
showSmallDomain();
showPredicate();
