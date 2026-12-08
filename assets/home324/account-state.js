// 홈 상단의 로그인 단추: account.arsen-ai.com 세션이 있으면 '로그아웃'으로 바꾸고, 누르면 확인 창을 띄운다.
// 확인 실패(네트워크·CORS·로그아웃 상태)면 원래 '로그인' 단추를 그대로 둔다.
const ACCOUNT = 'https://account.arsen-ai.com';

async function status() {
  try {
    const res = await fetch(ACCOUNT + '/api/session/status', { credentials: 'include', cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data && data.logged_in === true ? data : null;
  } catch {
    return null;
  }
}

function confirmDialog(opener) {
  const dialog = document.createElement('dialog');
  dialog.className = 'logout-dialog';
  dialog.setAttribute('aria-labelledby', 'logout-title');
  dialog.setAttribute('aria-describedby', 'logout-desc');
  const title = document.createElement('h2');
  title.id = 'logout-title';
  title.textContent = '로그아웃하시겠습니까?';
  const desc = document.createElement('p');
  desc.id = 'logout-desc';
  desc.textContent = '로그아웃해도 이 홈페이지에 그대로 머뭅니다.';
  const actions = document.createElement('div');
  actions.className = 'logout-actions';
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'logout-cancel';
  cancel.textContent = '취소';
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.className = 'logout-confirm';
  ok.textContent = '로그아웃';
  actions.append(cancel, ok);
  dialog.append(title, desc, actions);
  document.body.append(dialog);

  cancel.addEventListener('click', () => dialog.close());
  ok.addEventListener('click', () => {
    location.assign(ACCOUNT + '/logout?return=' + encodeURIComponent(location.href));
  });
  // 바깥(배경)을 누르면 닫는다. Esc는 dialog가 기본으로 닫는다.
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  // 초점을 창 안의 두 단추 사이에만 둔다.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const first = cancel, last = ok;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  dialog.addEventListener('close', () => opener.focus());
  return () => { dialog.showModal(); cancel.focus(); };
}

const login = document.querySelector('.public-login');
if (login) {
  const me = await status();
  if (me) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = login.className + ' public-logout';
    button.setAttribute('aria-haspopup', 'dialog');
    const name = typeof me.display_name === 'string' && me.display_name.trim() ? me.display_name.trim().slice(0, 20) : '';
    if (name) {
      const who = document.createElement('span');
      who.className = 'logout-name';
      who.textContent = name + ' 님';
      button.append(who);
      button.setAttribute('aria-label', name + ' 님 로그아웃');
    }
    button.append('로그아웃');
    button.addEventListener('click', confirmDialog(button));
    login.replaceWith(button);
  }
}
