const share = document.querySelector('[data-share]');
if (share) {
  share.addEventListener('click', async () => {
    const url = document.querySelector('link[rel=canonical]').href;
    const status = share.nextElementSibling;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '상세 주소를 복사했습니다.';
    } catch {
      status.textContent = url;
    }
  });
}
const search = document.querySelector('#search');
if (search) {
  const category = document.querySelector('#category');
  const entries = [...document.querySelectorAll('.entry')];
  const update = () => {
    const query = search.value.trim().normalize().toLocaleLowerCase();
    let visible = 0;
    for (const entry of entries) {
      const matches = entry.textContent.normalize().toLocaleLowerCase().includes(query)
        && (!category.value || entry.dataset.category === category.value);
      entry.hidden = !matches;
      if (matches) visible++;
    }
    document.querySelector('#count').textContent = visible ? '자료 ' + visible + '개' : '일치하는 자료가 없습니다.';
  };
  search.addEventListener('input', update);
  category.addEventListener('change', update);
  document.querySelector('#clear').addEventListener('click', () => {
    search.value = '';
    category.value = '';
    update();
    search.focus();
  });
  update();
}
