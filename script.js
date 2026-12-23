
const container = document.querySelector(".cocktails_container");
const list = document.querySelector(".cocktails_list");
const prevBtn = document.querySelector(".cocktails_btn-prev");
const nextBtn = document.querySelector(".cocktails_btn-next");

const AUTO_DELAY = 6000; 
let timer = null;       

function getStep() {
  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  return list.clientWidth + gap;
}

function scrollList(direction) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduceMotion ? "auto" : "smooth";
  const maxScroll = list.scrollWidth - list.clientWidth;

  if (direction === 1 && list.scrollLeft >= maxScroll - 1) {
    list.scrollTo({ left: 0, behavior });
  } else if (direction === -1 && list.scrollLeft <= 1) {
    list.scrollTo({ left: maxScroll, behavior });
  } else {
    list.scrollBy({ left: direction * getStep(), behavior });
  }
}


function startAutoplay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  stopAutoplay();
  timer = setInterval(() => {
    if (window.matchMedia("(max-width: 750px)").matches) {
      scrollList(1);
    }
  }, AUTO_DELAY);
}

function stopAutoplay() {
  clearInterval(timer);
}

prevBtn.addEventListener("click", () => scrollList(-1));
nextBtn.addEventListener("click", () => scrollList(1));


container.addEventListener("pointerenter", (e) => {
  if (e.pointerType === "mouse") stopAutoplay();
});
container.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse") startAutoplay(); 
});
container.addEventListener("touchstart", stopAutoplay, { passive: true }); 
container.addEventListener("touchend", startAutoplay);                     

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopAutoplay();
  } else {
    startAutoplay();
  }
});

startAutoplay();