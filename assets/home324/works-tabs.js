// 만든 것들을 분류 탭으로 나눈다. 스크립트가 없으면 모든 분류가 그대로 이어서 보인다.
// 주소 #works-tools 처럼 분류 id나 #work-yoonbot 처럼 항목 id로 해당 탭을 바로 연다.
(() => {
  const list = document.querySelector(".work-tabs");
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  if (panels.some((panel) => !panel)) return;

  function select(index, { focus = false, updateHash = false } = {}) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
    if (updateHash) history.replaceState(null, "", "#" + panels[index].id);
  }

  function fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    const target = document.getElementById(id);
    const index = target ? panels.findIndex((panel) => panel === target || panel.contains(target)) : -1;
    if (index < 0) return false;
    select(index);
    target.scrollIntoView();
    return true;
  }

  document.documentElement.classList.add("works-tabbed");
  list.hidden = false;
  // 분류 주소로 들어오면 탭 줄까지 함께 보이도록 분류 영역의 스크롤 여백에 탭 줄 높이를 더한다.
  const fitMargin = () => {
    const margin = 84 + list.offsetHeight + 16 + "px";
    panels.forEach((panel) => { panel.style.scrollMarginTop = margin; });
  };
  fitMargin();
  window.addEventListener("resize", fitMargin);
  if (!fromHash()) select(0);

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i, { updateHash: true }));
    tab.addEventListener("keydown", (event) => {
      const last = tabs.length - 1;
      const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next, { focus: true, updateHash: true });
    });
  });
  window.addEventListener("hashchange", fromHash);
})();
