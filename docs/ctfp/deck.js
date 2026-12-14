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
