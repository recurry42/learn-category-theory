const nextFunction = document.querySelector("#next-function");
const arrow = document.querySelector("#arrow-label");
const typeResult = document.querySelector("#type-result");

const showTypeMatch = () => {
  const matches = nextFunction.value === "length";
  arrow.textContent = matches ? "g" : "d ×";
  arrow.classList.toggle("blocked", !matches);
  typeResult.textContent = matches
    ? '정수 42 → 문자열 "42" → 정수 2'
    : '정수 42 → 문자열 "42". 두 번째 함수 d는 정수를 받으므로 연결할 수 없습니다.';
};

const grouping = document.querySelector("#grouping");
const groupParts = document.querySelector("#group-path").children;
const groupResult = document.querySelector("#group-result");

const showGrouping = () => {
  const firstPair = grouping.value === "gf";
  groupParts[1].textContent = firstPair ? "g ∘ f" : "f";
  groupParts[2].textContent = firstPair ? "C" : "B";
  groupParts[3].textContent = firstPair ? "h" : "h ∘ g";
  groupResult.textContent = firstPair
    ? "1 → (1 + 2) × 3 = 9 → 9 − 1 = 8"
    : "1 → 1 + 2 = 3 → 3 × 3 − 1 = 8";
};

const identityPosition = document.querySelector("#identity-position");
const identityParts = document.querySelector("#identity-path").children;
const identityResult = document.querySelector("#identity-result");

const showIdentity = () => {
  const before = identityPosition.value === "before";
  identityParts[1].textContent = before ? "idₐ" : "f";
  identityParts[2].textContent = before ? "A" : "B";
  identityParts[3].textContent = before ? "f" : "idᵦ";
  identityResult.textContent = before
    ? '정수 42 → 정수 42 → 문자열 "42"'
    : '정수 42 → 문자열 "42" → 문자열 "42"';
};

const textInput = document.querySelector("#text-input");
const textResult = document.querySelector("#text-result");
const clean = (value) => value.trim().replace(/\s+/g, " ");
const count = (value) => [...value].length;

const showTextLength = () => {
  const cleaned = clean(textInput.value);
  textResult.textContent = `${JSON.stringify(cleaned)} → ${count(cleaned)}`;
};

nextFunction.addEventListener("change", showTypeMatch);
grouping.addEventListener("change", showGrouping);
identityPosition.addEventListener("change", showIdentity);
textInput.addEventListener("input", showTextLength);
showTypeMatch();
showGrouping();
showIdentity();
showTextLength();
