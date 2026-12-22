// 지금 보고 있는 섹션의 메뉴를 진하게 표시한다.
const menuLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main > section");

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
