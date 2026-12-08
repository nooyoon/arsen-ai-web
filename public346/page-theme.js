'use strict';
// 프롬프트·플레이북 화면의 테마: 홈·광장·함께하기와 같은 저장값(arsen-assistant-theme)을 읽고, 같은 선택 상자로 바꿉니다.
(() => {
  const key = 'arsen-assistant-theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  let choice;
  function stored() {
    try { const value = localStorage.getItem(key); return value === 'light' || value === 'dark' ? value : 'system'; } catch { return 'system'; }
  }
  function apply(mode) {
    document.documentElement.dataset.theme = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode;
  }
  function restore() {
    const mode = stored();
    if (choice) choice.value = mode;
    apply(mode);
  }
  apply(stored());
  addEventListener('DOMContentLoaded', () => {
    const slot = document.querySelector('[data-theme-slot]');
    if (!slot) return;
    choice = document.createElement('select');
    choice.className = 'public-theme';
    choice.autocomplete = 'off';
    choice.setAttribute('aria-label', '화면 테마');
    for (const [value, label] of [['system', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']]) choice.add(new Option(label, value));
    choice.value = stored();
    choice.addEventListener('change', () => {
      apply(choice.value);
      try { localStorage.setItem(key, choice.value); } catch {}
    });
    slot.append(choice);
  });
  media.addEventListener('change', () => { if (stored() === 'system') apply('system'); });
  addEventListener('storage', event => { if (event.key === key || event.key === null) restore(); });
  addEventListener('pageshow', event => { if (event.persisted) restore(); });
})();
