const slides = [...document.querySelectorAll(".slide")];
const controls = document.querySelector(".deck-controls");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const slideSelect = document.querySelector("#slide-select");
let currentSlide = 0;

slides.forEach((slide, index) => {
  slideSelect.add(new Option(`${index + 1}/${slides.length} ${slide.dataset.title}`, slide.id));
});

const showSlide = (moveFocus) => {
  const index = slides.findIndex((slide) => slide.id === location.hash.slice(1));
  currentSlide = index < 0 ? 0 : index;
  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== currentSlide;
  });
  slideSelect.selectedIndex = currentSlide;
  previous.disabled = currentSlide === 0;
  next.disabled = currentSlide === slides.length - 1;

  if (moveFocus) {
    slides[currentSlide].querySelector("h1, h2").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
};

const goToSlide = (index) => {
  if (index >= 0 && index < slides.length && index !== currentSlide) {
    location.hash = slides[index].id;
  }
};

previous.addEventListener("click", () => goToSlide(currentSlide - 1));
next.addEventListener("click", () => goToSlide(currentSlide + 1));
slideSelect.addEventListener("change", () => goToSlide(slideSelect.selectedIndex));
window.addEventListener("hashchange", () => showSlide(true));
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest("input, select, button, a, summary, [contenteditable]")) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    goToSlide(currentSlide + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
controls.hidden = false;
showSlide(false);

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
