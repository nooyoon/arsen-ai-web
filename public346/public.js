import destinations from './social.js';

const script = document.querySelector('script[data-screen]');
const screen = script.dataset.screen;
const options = {
  plaza: ['.site-nav', '.brand', '.nav-links'],
  together: ['.site-nav', '.brand', '.nav-links'],
  setup: ['.guide-header', '.site-logo', 'nav, #theme'],
  home: ['.site-nav', '.brand', '.nav-links'],
  legacy: ['.legacy-top', '.brand', '.nav-links'],
  community: ['.community-header', '.brand-lockup', '.community-nav, #community-theme'],
  'ai-assistants': ['.guide-header', '.site-logo', 'nav, #theme'],
  'apply-join': [null, null, null],
  'apply-yoonbot': ['.hero .nav', '.nav > div', '.nav-links'],
  invites: ['.site-header', '.brand', '.site-nav']
};
const [oldSelector, brandSelector, navSelector] = options[screen];
const old = oldSelector && document.querySelector(oldSelector);
const bar = document.createElement('header');
bar.className = 'public-bar';
const inner = document.createElement('div');
inner.className = 'public-bar-inner';
const brand = old?.querySelector(brandSelector) ?? document.createElement('a');
if (!brand.textContent) {
  brand.href = 'https://arsen-ai.com/';
  brand.textContent = 'ARSEN AI';
}
brand.classList.add('public-brand');
const oldNav = old ? [...old.querySelectorAll(navSelector)] : [];
// 홈 상단에 명시된 로그인 입구(.login-link)는 PC·모바일 공통 상단 바에서 바로 보이도록 분리한다.
const login = old?.querySelector('.login-link');
if (login) {
  login.remove();
  login.classList.add('public-login');
  login.referrerPolicy = 'no-referrer';
}
// 공용 상단/모바일 메뉴(.nav-links)에 '공모전'(/contest/) 링크가 빠진 페이지에도 일관되게 연결한다.
for (const container of oldNav) {
  if (container.classList?.contains('nav-links') && !container.querySelector('a[href="/contest/"], a[href="/contest"]')) {
    const contestLink = document.createElement('a');
    contestLink.href = '/contest/';
    contestLink.textContent = '공모전';
    const plazaLink = container.querySelector('a[href="/plaza"]');
    if (plazaLink) plazaLink.after(contestLink);
    else container.append(contestLink);
  }
}
// 설치 안내의 공유·함께하기 버튼은 옛 머리글과 함께 지워지지 않도록 공통 메뉴로 옮긴다.
for (const id of ['community-menu', 'share-page']) {
  const kept = old?.querySelector('#' + id);
  if (kept) oldNav.push(kept);
}
if (screen !== 'community') {
  const legacy = old?.querySelector('#theme, [data-theme-toggle]');
  if (legacy) {
    const index = oldNav.indexOf(legacy);
    if (index >= 0) oldNav.splice(index, 1);
    legacy.remove();
  }
  const key = screen === 'invites' ? 'pickle.display.theme' :
    ['home', 'plaza', 'together', 'legacy', 'ai-assistants', 'setup'].includes(screen) ? 'arsen-assistant-theme' : 'arsen-public-theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  // 홈은 실제로 고르는 값이 밝게·어둡게 두 가지라 선택 상자 대신 누르면 바뀌는 단추 하나로 둔다(처음엔 기기 설정을 따름).
  if (screen === 'home') {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'public-theme public-theme-toggle';
    const current = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const show = theme => {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
      const next = theme === 'dark' ? 'light' : 'dark';
      toggle.textContent = next === 'dark' ? '어둡게' : '밝게';
      toggle.setAttribute('aria-label', next === 'dark' ? '어두운 화면으로 바꾸기' : '밝은 화면으로 바꾸기');
    };
    const restore = () => {
      let stored;
      try { stored = localStorage.getItem(key); } catch {}
      show(['light', 'dark'].includes(stored) ? stored : (media.matches ? 'dark' : 'light'));
    };
    restore();
    toggle.addEventListener('click', () => {
      const theme = current() === 'dark' ? 'light' : 'dark';
      show(theme);
      try { localStorage.setItem(key, theme); } catch {}
    });
    media.addEventListener('change', () => { let stored; try { stored = localStorage.getItem(key); } catch {} if (!['light', 'dark'].includes(stored)) restore(); });
    window.addEventListener('storage', e => { if (e.key === key || e.key === null) restore(); });
    window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
    oldNav.push(toggle);
  } else {
  const choice = document.createElement('select');
  choice.className = 'public-theme';
  choice.setAttribute('aria-label', '화면 테마');
  choice.autocomplete = 'off';
  for (const [value, label] of [['system', '기기 설정'], ['light', '밝게'], ['dark', '어둡게']]) {
    choice.add(new Option(label, value));
  }
  function restore() {
    let stored;
    try { stored = localStorage.getItem(key); } catch {}
    choice.value = ['light', 'dark'].includes(stored) ? stored : 'system';
    apply();
  }
  function apply() {
    const theme = choice.value === 'system' ? (media.matches ? 'dark' : 'light') : choice.value;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    if (screen === 'apply-join') document.body.classList.toggle('dark-mode', theme === 'dark');
  }
  restore();
  choice.addEventListener('change', () => {
    apply();
    try { localStorage.setItem(key, choice.value); } catch {}
  });
  media.addEventListener('change', apply);
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  oldNav.push(choice);
  }
}
const links = document.createElement('div');
links.className = 'public-nav';
links.append(...oldNav);
const feedback = document.createElement('a');
feedback.className = 'public-feedback';
const feedbackPath = new URL('/feedback', screen === 'community' ? location.origin : 'https://mailbox.arsen-ai.com');
feedbackPath.searchParams.set('from', screen);
feedback.href = feedbackPath;
feedback.referrerPolicy = 'no-referrer';
feedback.textContent = '버그·의견';
const oldFeedback = old?.querySelector('a[href="/feedback"]');
if (oldFeedback) feedback.setAttribute('aria-label', oldFeedback.textContent);
document.querySelectorAll('a[href="/feedback"]').forEach(a => { a.href = feedbackPath; });
const button = (text, cls) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = cls;
  b.textContent = text;
  return b;
};
const menu = button('메뉴', 'public-menu');
menu.setAttribute('aria-label', '공통 메뉴 열기');
const join = button('함께하기', 'public-join');
const close = button('닫기', 'public-close');
const dialog = document.createElement('dialog');
dialog.className = 'public-drawer';
dialog.id = 'public-menu-dialog';
dialog.setAttribute('aria-labelledby', 'public-menu-title');
const heading = document.createElement('h2');
heading.id = 'public-menu-title';
heading.textContent = '소식·함께하기';
const group = document.createElement('nav');
group.className = 'public-social';
group.setAttribute('aria-label', heading.textContent);
const label = document.createElement('strong');
label.textContent = heading.textContent;
group.append(label);
for (const [name, address, symbol] of destinations) {
  const a = document.createElement('a');
  const url = new URL(address);
  url.searchParams.set('from', screen);
  Object.assign(a, {href: url.href, target: '_blank', rel: 'noopener noreferrer', referrerPolicy: 'no-referrer'});
  a.setAttribute('aria-label', name + ' (새 창)');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '/public346/social.svg#' + symbol);
  svg.append(use);
  a.append(svg, name);
  group.append(a);
}
const drawerNav = document.createElement('div');
drawerNav.className = 'drawer-nav';
dialog.append(heading, close, group.cloneNode(true), drawerNav);
inner.append(brand, links, ...(login ? [login] : []), feedback, menu);
bar.append(inner);
const insert = screen === 'apply-yoonbot' ? old.closest('header') : old;
(insert ?? document.body.firstElementChild).before(bar);
old?.remove();
bar.after(group);
document.body.append(dialog, join);
document.body.classList.add('design-public', 'surface-' + screen);
document.documentElement.dataset.proposal = 'final';
const phone = matchMedia('(max-width:860px)');
let opener;
function arrange() {
  if (!phone.matches && dialog.open) dialog.close();
  (phone.matches ? drawerNav : links).append(...oldNav);
}
arrange();
phone.addEventListener('change', arrange);
// 홈: 같은 페이지 안 메뉴는 그 구역을 보고 있을 때만 '현재 위치'로 표시한다(홈 자체는 로고가 현재 페이지).
if (screen === 'home' && 'IntersectionObserver' in window) {
  const sections = new Map();
  for (const a of document.querySelectorAll('.nav-links a[href^="#"]')) {
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (target) sections.set(target, a);
  }
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const a = sections.get(entry.target);
      if (entry.isIntersecting) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    }
  }, {rootMargin: '-40% 0px -55% 0px'});
  for (const target of sections.keys()) watcher.observe(target);
}
for (const trigger of [menu, join]) {
  trigger.setAttribute('aria-controls', dialog.id);
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', () => { opener = trigger; dialog.showModal(); close.focus(); });
}
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => opener?.focus());
// 링크나 버튼(공유·함께하기)을 누르면 서랍을 닫아, 그 버튼이 여는 창과 겹쳐 남지 않게 한다. 테마 선택 상자·단추는 닫지 않는다.
drawerNav.addEventListener('click', event => { if (event.target.closest('a, button:not(.public-theme-toggle)')) dialog.close(); });
// Keep the description and the surrounding actions available when a hero image cannot load.
for (const img of document.querySelectorAll('.revised-sample img, .community-hero-art img')) {
  const showDescription = () => {
    const figure = img.closest('figure');
    if (figure.querySelector('.image-description')) return;
    const description = document.createElement('p');
    description.className = 'image-description';
    description.textContent = img.alt;
    img.hidden = true;
    figure.prepend(description);
  };
  img.addEventListener('error', showDescription, {once:true});
  if (img.complete && !img.naturalWidth && img.currentSrc) showDescription();
}
