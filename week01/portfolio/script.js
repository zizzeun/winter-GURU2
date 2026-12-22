// 지금 보고 있는 섹션의 메뉴를 진하게 표시한다.
const menuLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main > section");

// 메뉴나 카드를 눌러 이동했다면, 직접 스크롤하기 전까지는 누른 곳을 "지금 보는 섹션"으로 본다.
// (화면이 크면 마지막 프로젝트를 눌러도 페이지 맨 아래에 닿아서 "연락"으로 잘못 표시되던 문제를 막는다)
let clicked = null;
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    clicked = target.closest("main > section");
    markCurrent();
  });
});
["wheel", "touchmove", "keydown", "pointerdown"].forEach((type) => {
  window.addEventListener(type, () => { clicked = null; }, { passive: true });
});

function markCurrent() {
  // 화면 위에서 1/3 지점을 지난 마지막 섹션이 "지금 보는 섹션"이다.
  const line = window.innerHeight / 3;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section;
  });

  // 마지막 섹션은 짧아서 기준선까지 못 올라올 수 있으니, 맨 아래면 마지막으로 본다.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = sections[sections.length - 1];

  if (clicked) current = clicked;

  menuLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === "#" + current.id;
    link.classList.toggle("current", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markCurrent, { passive: true });
window.addEventListener("resize", markCurrent);
markCurrent();
