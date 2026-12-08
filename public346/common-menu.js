'use strict';
// 플레이북·프롬프트 자료실·자료 아카이브의 '메뉴' 서랍(details): Esc·바깥 누름·링크 선택으로 닫고, 닫으면 초점을 '메뉴'로 돌린다.
addEventListener('DOMContentLoaded', () => {
  for (const drawer of document.querySelectorAll('details.common-drawer')) {
    const summary = drawer.querySelector('summary');
    const close = focus => { if (!drawer.open) return; drawer.open = false; if (focus) summary.focus(); };
    drawer.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); close(true); } });
    drawer.addEventListener('click', event => { if (event.target.closest('.common-drawer-panel a')) close(false); });
    document.addEventListener('click', event => { if (!drawer.contains(event.target)) close(false); });
    addEventListener('resize', () => { if (matchMedia('(min-width:1101px)').matches) close(false); });
  }
});
