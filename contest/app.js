(function () {
  'use strict';

  var FAV_STORAGE_KEY = 'arsen-contest-favorites-v1';
  var THEME_STORAGE_KEY = 'arsen-contest-theme';
  var PAGE_SIZE = 20;
  var CURATION_CARD_COUNT = 4;
  var PROMPTS_BASE = (location.protocol === 'http:' || location.protocol === 'https:')
    ? '/prompts/'
    : 'https://arsen-ai.com/prompts/';
  var PROMPT_SLUG_RE = /^[a-z0-9-]+$/i;

  var FIELDS = [
    '전체',
    '창업·금융',
    '고용·일자리',
    '복지·돌봄',
    '주거·생활',
    '교육·청년',
    '문화·예술',
    'R&D·기술',
    '소상공인·경영',
    '공모전·AI창작'
  ];
  var TARGETS = [
    '전체',
    '누구나',
    '청년',
    '소상공인',
    '기업·스타트업',
    '가족·돌봄',
    '취약계층·어르신',
    '창작자·단체'
  ];
  var REGIONS = [
    '전체',
    '전국',
    '서울',
    '경기·인천',
    '강원',
    '충청·대전·세종',
    '전라·광주',
    '경상·부산·대구·울산',
    '제주'
  ];
  var DEADLINE_OPTIONS = [
    { value: 'all', label: '전체' },
    { value: 'urgent', label: '7일 내 마감' },
    { value: 'month', label: '30일 내 마감' },
    { value: 'ongoing', label: '상시 접수' },
    { value: 'include_closed', label: '마감 포함' }
  ];

  function fmtNum(n) {
    return Number(n || 0).toLocaleString('ko-KR');
  }

  /* ---- 보안 검증: http(s) URL 및 promptSlug 패턴 검사 ---- */
  function safeHttpUrl(raw) {
    if (typeof raw !== 'string') return null;
    var trimmed = raw.trim();
    if (!trimmed) return null;
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }
      return parsed.href;
    } catch (e) {
      return null;
    }
  }

  function safePromptSlug(raw) {
    if (typeof raw !== 'string') return null;
    var trimmed = raw.trim();
    if (!trimmed || !PROMPT_SLUG_RE.test(trimmed)) return null;
    return trimmed;
  }

  function buildPromptUrl(slug) {
    var valid = safePromptSlug(slug);
    return valid ? PROMPTS_BASE + '#' + encodeURIComponent(valid) : PROMPTS_BASE;
  }

  /* ---- 동적 기준일: 브라우저 실행 시점의 오늘(KST, Asia/Seoul) ---- */
  function getTodayKstStr(nowDate) {
    var d = nowDate instanceof Date ? nowDate : new Date();
    try {
      var fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Seoul',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      var formatted = fmt.format(d);
      if (/^\d{4}-\d{2}-\d{2}$/.test(formatted)) {
        return formatted;
      }
    } catch (e) {}
    var kst = new Date(d.getTime() + 9 * 3600000);
    var y = kst.getUTCFullYear();
    var m = String(kst.getUTCMonth() + 1).padStart(2, '0');
    var day = String(kst.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseYmd(str) {
    if (!str || typeof str !== 'string') return null;
    var parts = str.split('-');
    if (parts.length !== 3) return null;
    var y = Number(parts[0]);
    var m = Number(parts[1]);
    var d = Number(parts[2]);
    if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return null;
    return Date.UTC(y, m - 1, d);
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }

  function scrollToElement(el) {
    if (!el || typeof el.scrollIntoView !== 'function') return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  var BASE_DATE_STR = getTodayKstStr();
  var BASE_UTC = parseYmd(BASE_DATE_STR);

  var state = {
    items: [],
    meta: {},
    tab: 'all',
    query: '',
    sourceGroup: '전체',
    field: '전체',
    target: '전체',
    region: '전체',
    deadlineFilter: 'all',
    sort: 'deadline',
    favoritesOnly: false,
    currentPage: 1,
    filterPanelOpen: false,
    curationUserHidden: false,
    curationForceShow: false,
    favorites: new Set(),
    activeModalId: null,
    lastOpener: null
  };

  var els = {
    themeToggle: document.getElementById('theme-toggle'),
    themeToggleLabel: document.getElementById('theme-toggle-label'),
    verifiedBadgeText: document.getElementById('verified-badge-text'),
    verifiedNote: document.getElementById('verified-note'),
    footerToday: document.getElementById('footer-today'),
    footerSourceList: document.getElementById('footer-source-list'),
    statTotal: document.getElementById('stat-total'),
    statUrgent: document.getElementById('stat-urgent'),
    statOngoing: document.getElementById('stat-ongoing'),
    searchForm: document.getElementById('search-form'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    tabs: Array.prototype.slice.call(document.querySelectorAll('[role="tab"]')),
    countAll: document.getElementById('count-all'),
    countPolicy: document.getElementById('count-policy'),
    countContest: document.getElementById('count-contest'),
    filterToggleBtn: document.getElementById('filter-toggle-btn'),
    filterToggleLabel: document.getElementById('filter-toggle-label'),
    filterGroups: document.getElementById('filter-groups'),
    sourceSelect: document.getElementById('source-select'),
    sortSelect: document.getElementById('sort-select'),
    favFilterBtn: document.getElementById('fav-filter-btn'),
    favCount: document.getElementById('fav-count'),
    chipsField: document.getElementById('chips-field'),
    chipsRegion: document.getElementById('chips-region'),
    chipsTarget: document.getElementById('chips-target'),
    chipsDeadline: document.getElementById('chips-deadline'),
    activeFilterBar: document.getElementById('active-filter-bar'),
    activeFilterChips: document.getElementById('active-filter-chips'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    curationSection: document.getElementById('curation-section'),
    curationUrgentBlock: document.getElementById('curation-urgent'),
    curationUrgentGrid: document.getElementById('curation-urgent-grid'),
    curationNewGrid: document.getElementById('curation-new-grid'),
    curationCategoryGrid: document.getElementById('curation-category-grid'),
    moreUrgentBtn: document.getElementById('more-urgent-btn'),
    moreNewBtn: document.getElementById('more-new-btn'),
    moreCategoriesBtn: document.getElementById('more-categories-btn'),
    curationRestoreBtn: document.getElementById('curation-restore-btn'),
    listSection: document.getElementById('list-section'),
    listHeading: document.getElementById('list-heading'),
    noticePanel: document.getElementById('notice-panel'),
    visibleCount: document.getElementById('visible-count'),
    pageSummaryHint: document.getElementById('page-summary-hint'),
    closedHint: document.getElementById('closed-hint'),
    cardGrid: document.getElementById('card-grid'),
    paginationNav: document.getElementById('pagination-nav'),
    paginationStatus: document.getElementById('pagination-status'),
    paginationControls: document.getElementById('pagination-controls'),
    emptyState: document.getElementById('empty-state'),
    emptyReason: document.getElementById('empty-reason'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    backToTopBtn: document.getElementById('back-to-top'),
    dialog: document.getElementById('detail-dialog'),
    modalBadges: document.getElementById('modal-badges'),
    modalFavBtn: document.getElementById('modal-fav-btn'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalTitle: document.getElementById('modal-title'),
    modalAgency: document.getElementById('modal-agency'),
    modalSummary: document.getElementById('modal-summary'),
    modalTarget: document.getElementById('modal-target'),
    modalBenefit: document.getElementById('modal-benefit'),
    modalPeriod: document.getElementById('modal-period'),
    modalRegionField: document.getElementById('modal-region-field'),
    modalSource: document.getElementById('modal-source'),
    modalPromptTitle: document.getElementById('modal-prompt-title'),
    modalPromptReason: document.getElementById('modal-prompt-reason'),
    modalPromptLink: document.getElementById('modal-prompt-link'),
    modalEligibilityLink: document.getElementById('modal-eligibility-link'),
    modalCopyBtn: document.getElementById('modal-copy-btn'),
    copyFeedback: document.getElementById('copy-feedback'),
    modalVerified: document.getElementById('modal-verified'),
    modalSourceLink: document.getElementById('modal-source-link')
  };

  if (els.footerToday) {
    els.footerToday.textContent = BASE_DATE_STR;
  }
  if (els.modalEligibilityLink) {
    els.modalEligibilityLink.href = buildPromptUrl('event-eligibility');
  }

  function computeStatus(item) {
    if (item.isOngoing) {
      return {
        kind: 'ongoing',
        label: '상시 접수',
        shortLabel: '상시 접수',
        badgeClass: 'badge--ongoing',
        daysLeft: 9999,
        sortBucket: 2
      };
    }
    var endUtc = parseYmd(item.deadline);
    if (endUtc === null) {
      return {
        kind: 'ongoing',
        label: '상시 접수',
        shortLabel: '상시 접수',
        badgeClass: 'badge--ongoing',
        daysLeft: 9999,
        sortBucket: 2
      };
    }
    var diffDays = Math.round((endUtc - BASE_UTC) / 86400000);
    if (diffDays < 0) {
      return {
        kind: 'closed',
        label: '마감',
        shortLabel: '마감',
        badgeClass: 'badge--closed',
        daysLeft: diffDays,
        sortBucket: 3
      };
    }
    if (diffDays === 0) {
      return {
        kind: 'urgent',
        label: '오늘 마감 · D-Day',
        shortLabel: 'D-Day',
        badgeClass: 'badge--urgent',
        daysLeft: 0,
        sortBucket: 0
      };
    }
    if (diffDays <= 7) {
      return {
        kind: 'urgent',
        label: '마감 임박 · D-' + diffDays,
        shortLabel: 'D-' + diffDays,
        badgeClass: 'badge--urgent',
        daysLeft: diffDays,
        sortBucket: 0
      };
    }
    return {
      kind: 'open',
      label: '접수 중 · D-' + diffDays,
      shortLabel: 'D-' + diffDays,
      badgeClass: 'badge--open',
      daysLeft: diffDays,
      sortBucket: 1
    };
  }

  /* ---- 테마 제어 ---- */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    var safe = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', safe);
    document.documentElement.style.colorScheme = safe;
    els.themeToggle.setAttribute('aria-pressed', String(safe === 'dark'));
    els.themeToggleLabel.textContent = safe === 'dark' ? '밝게' : '어둡게';
    els.themeToggle.setAttribute('aria-label', safe === 'dark' ? '라이트 테마로 전환' : '다크 테마로 전환');
    if (persist) {
      try { localStorage.setItem(THEME_STORAGE_KEY, safe); } catch (e) {}
    }
  }

  /* ---- 즐겨찾기 저장/복원 ---- */
  function loadFavorites() {
    try {
      var raw = localStorage.getItem(FAV_STORAGE_KEY);
      if (!raw) return;
      var arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        state.favorites = new Set(arr.filter(function (v) { return typeof v === 'string'; }));
      }
    } catch (e) {}
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(Array.from(state.favorites)));
    } catch (e) {}
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }
    saveFavorites();
    updateFavUi();
    renderCuration();
    renderCards(false);
    if (state.activeModalId === id) {
      syncModalFavButton(id);
    }
  }

  function updateFavUi() {
    els.favCount.textContent = '(' + fmtNum(state.favorites.size) + ')';
    els.favFilterBtn.setAttribute('aria-pressed', String(state.favoritesOnly));
  }

  function includeClosedActive() {
    return state.deadlineFilter === 'include_closed';
  }

  function updateClosedHint() {
    var closedTotal = state.items.filter(function (item) {
      return item._status.kind === 'closed';
    }).length;
    if (els.closedHint) {
      els.closedHint.textContent = (!includeClosedActive() && closedTotal > 0)
        ? ' · 마감 ' + fmtNum(closedTotal) + '건 숨김'
        : '';
    }
  }

  /* ---- 출처 드롭다운 & 푸터 출처 목록 ---- */
  function buildSourceControls(meta) {
    var sources = (meta && Array.isArray(meta.activeSources)) ? meta.activeSources : [];
    if (sources.length === 0 && state.items.length > 0) {
      var counts = {};
      state.items.forEach(function (it) {
        var g = it.sourceGroup || it.sourceName || '공식 기관';
        counts[g] = (counts[g] || 0) + 1;
      });
      sources = Object.keys(counts).map(function (g) {
        return { group: g, label: g, detail: '공식 공고 원문', count: counts[g] };
      });
    }

    if (els.sourceSelect) {
      els.sourceSelect.innerHTML = '';
      var allOpt = document.createElement('option');
      allOpt.value = '전체';
      allOpt.textContent = '출처: 전체';
      els.sourceSelect.appendChild(allOpt);
      sources.forEach(function (src) {
        if (!src || !src.count) return;
        var opt = document.createElement('option');
        opt.value = src.group;
        opt.textContent = src.group + ' (' + fmtNum(src.count) + ')';
        els.sourceSelect.appendChild(opt);
      });
      els.sourceSelect.value = state.sourceGroup;
    }

    if (els.footerSourceList) {
      els.footerSourceList.innerHTML = '';
      sources.forEach(function (src) {
        if (!src || !src.count) return;
        var li = document.createElement('li');
        li.className = 'footer-source-item';
        var strong = document.createElement('strong');
        strong.textContent = src.label;
        var cnt = document.createElement('span');
        cnt.textContent = fmtNum(src.count) + '건';
        li.appendChild(strong);
        li.appendChild(cnt);
        els.footerSourceList.appendChild(li);
      });
    }
  }

  /* ---- 필터 칩 생성 ---- */
  function buildChips(container, values, stateKey) {
    container.innerHTML = '';
    values.forEach(function (entry) {
      var val = (typeof entry === 'string') ? entry : entry.value;
      var label = (typeof entry === 'string') ? entry : entry.label;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = label;
      btn.dataset.value = val;
      btn.setAttribute('aria-pressed', String(state[stateKey] === val));
      btn.addEventListener('click', function () {
        state[stateKey] = val;
        state.curationForceShow = false;
        syncChips(container, val);
        if (stateKey === 'deadlineFilter') {
          updateClosedHint();
          updateSummaryStats();
        }
        renderAll(true);
      });
      container.appendChild(btn);
    });
  }

  function syncChips(container, activeVal) {
    var btns = container.querySelectorAll('.chip');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', String(btns[i].dataset.value === activeVal));
    }
  }

  function setFilterPanelOpen(open) {
    state.filterPanelOpen = Boolean(open);
    if (els.filterGroups) {
      els.filterGroups.classList.toggle('is-open', state.filterPanelOpen);
    }
    if (els.filterToggleBtn) {
      els.filterToggleBtn.setAttribute('aria-expanded', String(state.filterPanelOpen));
    }
    updateFilterToggleLabel();
  }

  function getActiveFilterEntries() {
    var entries = [];
    if (state.tab !== 'all') {
      entries.push({
        label: state.tab === 'contest' ? '탭: 공모전' : '탭: 지원사업',
        clear: function () { setActiveTab('all'); }
      });
    }
    if (state.query.trim() !== '') {
      entries.push({
        label: '검색: ' + state.query.trim(),
        clear: function () {
          state.query = '';
          els.searchInput.value = '';
          els.searchClear.hidden = true;
          renderAll(true);
        }
      });
    }
    if (state.field !== '전체') {
      entries.push({
        label: '분류: ' + state.field,
        clear: function () {
          state.field = '전체';
          syncChips(els.chipsField, '전체');
          renderAll(true);
        }
      });
    }
    if (state.region !== '전체') {
      entries.push({
        label: '지역: ' + state.region,
        clear: function () {
          state.region = '전체';
          syncChips(els.chipsRegion, '전체');
          renderAll(true);
        }
      });
    }
    if (state.target !== '전체') {
      entries.push({
        label: '대상: ' + state.target,
        clear: function () {
          state.target = '전체';
          syncChips(els.chipsTarget, '전체');
          renderAll(true);
        }
      });
    }
    if (state.deadlineFilter !== 'all') {
      var dlOpt = DEADLINE_OPTIONS.find(function (o) { return o.value === state.deadlineFilter; });
      entries.push({
        label: '마감일: ' + (dlOpt ? dlOpt.label : state.deadlineFilter),
        clear: function () {
          state.deadlineFilter = 'all';
          syncChips(els.chipsDeadline, 'all');
          updateClosedHint();
          updateSummaryStats();
          renderAll(true);
        }
      });
    }
    if (state.sourceGroup !== '전체') {
      entries.push({
        label: '출처: ' + state.sourceGroup,
        clear: function () {
          state.sourceGroup = '전체';
          if (els.sourceSelect) els.sourceSelect.value = '전체';
          renderAll(true);
        }
      });
    }
    if (state.favoritesOnly) {
      entries.push({
        label: '관심 공고만',
        clear: function () {
          state.favoritesOnly = false;
          updateFavUi();
          renderAll(true);
        }
      });
    }
    return entries;
  }

  function hasActiveFilter() {
    return getActiveFilterEntries().length > 0;
  }

  function updateFilterToggleLabel() {
    if (!els.filterToggleLabel) return;
    var count = 0;
    if (state.field !== '전체') count++;
    if (state.region !== '전체') count++;
    if (state.target !== '전체') count++;
    if (state.deadlineFilter !== 'all') count++;
    var base = state.filterPanelOpen ? '필터 닫기' : '필터 열기';
    els.filterToggleLabel.textContent = count > 0 ? (base + ' · 선택 ' + count + '개') : base;
  }

  function renderActiveFilterBar() {
    var entries = getActiveFilterEntries();
    updateFilterToggleLabel();
    if (!els.activeFilterBar || !els.activeFilterChips) return;
    els.activeFilterChips.innerHTML = '';
    if (entries.length === 0) {
      els.activeFilterBar.hidden = true;
      return;
    }
    els.activeFilterBar.hidden = false;
    entries.forEach(function (entry) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'active-chip';
      btn.setAttribute('aria-label', entry.label + ' 해제');
      btn.textContent = entry.label + ' ×';
      btn.addEventListener('click', entry.clear);
      els.activeFilterChips.appendChild(btn);
    });
  }

  /* ---- 필터링 및 정렬 ---- */
  function getFilteredItems() {
    var q = state.query.trim().toLowerCase();
    var list = state.items.filter(function (item) {
      var st = item._status;
      if (state.deadlineFilter === 'include_closed') {
        // 마감 포함
      } else if (state.deadlineFilter === 'urgent') {
        if (st.kind !== 'urgent') return false;
      } else if (state.deadlineFilter === 'month') {
        if (st.kind === 'closed' || st.kind === 'ongoing' || st.daysLeft > 30) return false;
      } else if (state.deadlineFilter === 'ongoing') {
        if (st.kind !== 'ongoing') return false;
      } else {
        if (st.kind === 'closed') return false;
      }

      if (state.tab !== 'all' && item.tab !== state.tab) return false;
      if (state.sourceGroup !== '전체' && item.sourceGroup !== state.sourceGroup) return false;
      if (state.favoritesOnly && !state.favorites.has(item.id)) return false;
      if (state.field !== '전체' && item.field !== state.field) return false;
      if (state.target !== '전체' && item.targetGroup !== state.target) return false;
      if (state.region !== '전체' && item.region !== state.region) return false;
      if (q) {
        if (item._haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      var sa = a._status;
      var sb = b._status;
      if (state.sort === 'ongoing') {
        var oa = sa.kind === 'ongoing' ? 0 : (sa.kind === 'closed' ? 2 : 1);
        var ob = sb.kind === 'ongoing' ? 0 : (sb.kind === 'closed' ? 2 : 1);
        if (oa !== ob) return oa - ob;
        return sa.daysLeft - sb.daysLeft;
      }
      if (state.sort === 'verified') {
        var da = a.startDate || a.verifiedAt || '';
        var db = b.startDate || b.verifiedAt || '';
        if (da !== db) return db.localeCompare(da);
        return a.title.localeCompare(b.title, 'ko');
      }
      if (sa.sortBucket !== sb.sortBucket) return sa.sortBucket - sb.sortBucket;
      if (sa.sortBucket <= 1) return sa.daysLeft - sb.daysLeft;
      return a.title.localeCompare(b.title, 'ko');
    });

    return list;
  }

  function createBadge(text, cls) {
    var span = document.createElement('span');
    span.className = 'badge ' + cls;
    span.textContent = text;
    return span;
  }

  /* ---- 간결 공고 카드 생성 (제목 · 기관(·지역) · 마감 D-day 배지 · 분류 배지 · 관심 별) ---- */
  function createCompactCard(item) {
    var st = item._status;
    var isFav = state.favorites.has(item.id);

    var li = document.createElement('li');
    li.className = 'notice-card' + (st.kind === 'closed' ? ' notice-card--closed' : '');
    li.dataset.id = item.id;

    var top = document.createElement('div');
    top.className = 'card-top';

    var badges = document.createElement('div');
    badges.className = 'card-badges';
    badges.appendChild(createBadge(st.shortLabel, st.badgeClass));
    badges.appendChild(createBadge(item.field, item.tab === 'contest' ? 'badge--tab-contest' : 'badge--field'));

    var starBtn = document.createElement('button');
    starBtn.type = 'button';
    starBtn.className = 'card-star-btn';
    starBtn.setAttribute('aria-pressed', String(isFav));
    starBtn.setAttribute('aria-label', item.title + (isFav ? ' 관심 공고 해제' : ' 관심 공고 저장'));
    starBtn.textContent = isFav ? '★' : '☆';
    starBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      toggleFavorite(item.id);
    });

    top.appendChild(badges);
    top.appendChild(starBtn);

    var titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'card-title-btn';
    titleBtn.textContent = item.title;
    titleBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      openDetail(item.id, titleBtn);
    });

    var agency = document.createElement('p');
    agency.className = 'card-agency';
    agency.textContent = item.region ? (item.agency + ' · ' + item.region) : item.agency;

    li.appendChild(top);
    li.appendChild(titleBtn);
    li.appendChild(agency);

    li.addEventListener('click', function () {
      openDetail(item.id, titleBtn);
    });

    return li;
  }

  /* ---- 첫 화면 3개 큐레이션 묶음 ---- */
  function shouldShowCuration() {
    if (state.curationForceShow) return true;
    if (state.curationUserHidden) return false;
    return !hasActiveFilter() && state.sort === 'deadline' && state.currentPage === 1;
  }

  function renderCuration() {
    if (!els.curationSection) return;
    var show = shouldShowCuration();
    els.curationSection.hidden = !show;
    if (els.curationRestoreBtn) {
      els.curationRestoreBtn.hidden = show;
    }
    if (!show) return;

    var activeItems = state.items.filter(function (it) { return it._status.kind !== 'closed'; });

    // 1) 마감 임박 (D-7 이내 4건)
    var urgentItems = activeItems
      .filter(function (it) { return it._status.kind === 'urgent'; })
      .sort(function (a, b) {
        if (a._status.daysLeft !== b._status.daysLeft) return a._status.daysLeft - b._status.daysLeft;
        return a.title.localeCompare(b.title, 'ko');
      })
      .slice(0, CURATION_CARD_COUNT);

    if (els.curationUrgentGrid && els.curationUrgentBlock) {
      els.curationUrgentGrid.innerHTML = '';
      if (urgentItems.length === 0) {
        els.curationUrgentBlock.hidden = true;
      } else {
        els.curationUrgentBlock.hidden = false;
        var uFrag = document.createDocumentFragment();
        urgentItems.forEach(function (it) { uFrag.appendChild(createCompactCard(it)); });
        els.curationUrgentGrid.appendChild(uFrag);
      }
    }

    // 2) 새로 올라온 (최근 등록/갱신순 4건)
    var newItems = activeItems
      .slice()
      .sort(function (a, b) {
        var da = a.startDate || a.verifiedAt || '';
        var db = b.startDate || b.verifiedAt || '';
        if (da !== db) return db.localeCompare(da);
        return a.title.localeCompare(b.title, 'ko');
      })
      .slice(0, CURATION_CARD_COUNT);

    if (els.curationNewGrid) {
      els.curationNewGrid.innerHTML = '';
      var nFrag = document.createDocumentFragment();
      newItems.forEach(function (it) { nFrag.appendChild(createCompactCard(it)); });
      els.curationNewGrid.appendChild(nFrag);
    }

    // 3) 인기 분류 (상위 7개 + 공모전·AI창작 = 8개)
    if (els.curationCategoryGrid) {
      var fieldCounts = {};
      activeItems.forEach(function (it) {
        if (it.field) fieldCounts[it.field] = (fieldCounts[it.field] || 0) + 1;
      });
      var ranked = FIELDS.slice(1).map(function (f) {
        return { field: f, count: fieldCounts[f] || 0 };
      }).sort(function (a, b) { return b.count - a.count; });

      var topCats = ranked.slice(0, 7);
      var hasContest = topCats.some(function (c) { return c.field === '공모전·AI창작'; });
      if (!hasContest) {
        var contestEntry = ranked.find(function (c) { return c.field === '공모전·AI창작'; });
        if (contestEntry) topCats.push(contestEntry);
      }

      els.curationCategoryGrid.innerHTML = '';
      var cFrag = document.createDocumentFragment();
      topCats.forEach(function (cat) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'category-card';
        btn.dataset.field = cat.field;
        var nameSpan = document.createElement('span');
        nameSpan.textContent = cat.field;
        var cntSpan = document.createElement('span');
        cntSpan.className = 'category-card-count';
        cntSpan.textContent = fmtNum(cat.count) + '건';
        btn.appendChild(nameSpan);
        btn.appendChild(cntSpan);
        btn.addEventListener('click', function () {
          state.field = cat.field;
          state.curationForceShow = false;
          syncChips(els.chipsField, cat.field);
          renderAll(true);
          scrollToElement(els.listSection);
        });
        cFrag.appendChild(btn);
      });
      els.curationCategoryGrid.appendChild(cFrag);
    }
  }

  /* ---- 페이지 번호 목록 계산 (1 ... p-1 p p+1 ... total) ---- */
  function buildPageNumbers(current, total) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var pages = [1];
    var start = Math.max(2, current - 1);
    var end = Math.min(total - 1, current + 1);
    if (current <= 3) {
      start = 2;
      end = 4;
    } else if (current >= total - 2) {
      start = total - 3;
      end = total - 1;
    }
    if (start > 2) pages.push('…');
    for (var p = start; p <= end; p++) pages.push(p);
    if (end < total - 1) pages.push('…');
    pages.push(total);
    return pages;
  }

  function renderPagination(currentPage, totalPages, totalMatched) {
    if (!els.paginationNav || !els.paginationControls || !els.paginationStatus) return;
    if (totalMatched === 0 || totalPages <= 1) {
      els.paginationNav.hidden = totalMatched === 0;
      if (totalMatched > 0) {
        els.paginationStatus.textContent = '1 / 1 페이지 · 총 ' + fmtNum(totalMatched) + '건';
        els.paginationControls.innerHTML = '';
      }
      return;
    }

    els.paginationNav.hidden = false;
    els.paginationStatus.textContent = fmtNum(currentPage) + ' / ' + fmtNum(totalPages) + ' 페이지 · 총 ' + fmtNum(totalMatched) + '건';
    els.paginationControls.innerHTML = '';

    var frag = document.createDocumentFragment();

    var prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '이전';
    prevBtn.dataset.pageAction = 'prev';
    prevBtn.disabled = currentPage <= 1;
    prevBtn.setAttribute('aria-label', '이전 페이지');
    prevBtn.addEventListener('click', function () {
      goToPage(currentPage - 1);
    });
    frag.appendChild(prevBtn);

    var tokens = buildPageNumbers(currentPage, totalPages);
    tokens.forEach(function (tok) {
      if (tok === '…') {
        var ell = document.createElement('span');
        ell.className = 'page-ellipsis';
        ell.setAttribute('aria-hidden', 'true');
        ell.textContent = '…';
        frag.appendChild(ell);
      } else {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'page-btn';
        btn.textContent = fmtNum(tok);
        btn.dataset.page = String(tok);
        if (tok === currentPage) {
          btn.setAttribute('aria-current', 'page');
        }
        btn.addEventListener('click', function () {
          goToPage(tok);
        });
        frag.appendChild(btn);
      }
    });

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = '다음';
    nextBtn.dataset.pageAction = 'next';
    nextBtn.disabled = currentPage >= totalPages;
    nextBtn.setAttribute('aria-label', '다음 페이지');
    nextBtn.addEventListener('click', function () {
      goToPage(currentPage + 1);
    });
    frag.appendChild(nextBtn);

    els.paginationControls.appendChild(frag);
  }

  function goToPage(pageNum) {
    var filtered = getFilteredItems();
    var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    var target = Math.min(Math.max(1, pageNum), totalPages);
    if (target === state.currentPage) return;
    state.currentPage = target;
    state.curationForceShow = false;
    renderCuration();
    renderCards(false);
    scrollToElement(els.listSection);
  }

  /* ---- 카드 렌더링 (20건 단위 숫자 페이지네이션) ---- */
  function renderCards(resetPage) {
    if (resetPage !== false) {
      state.currentPage = 1;
    }

    var filtered = getFilteredItems();
    var totalMatched = filtered.length;
    var totalPages = Math.max(1, Math.ceil(totalMatched / PAGE_SIZE));
    if (state.currentPage > totalPages) {
      state.currentPage = totalPages;
    }

    var startIdx = (state.currentPage - 1) * PAGE_SIZE;
    var slice = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    if (els.listHeading) {
      els.listHeading.textContent = hasActiveFilter() ? '검색·필터 결과' : '전체 공고';
    }
    els.visibleCount.textContent = fmtNum(totalMatched);
    if (els.pageSummaryHint) {
      els.pageSummaryHint.textContent = totalMatched > 0
        ? ' · ' + fmtNum(state.currentPage) + ' / ' + fmtNum(totalPages) + ' 페이지'
        : '';
    }

    els.cardGrid.innerHTML = '';

    if (totalMatched === 0) {
      els.emptyState.hidden = false;
      if (els.paginationNav) els.paginationNav.hidden = true;
      if (state.favoritesOnly && state.favorites.size === 0) {
        els.emptyReason.textContent = '아직 저장한 관심 공고가 없습니다. 카드 우상단의 ☆ 버튼을 눌러 모아 보세요.';
      } else {
        els.emptyReason.textContent = '검색어나 선택한 분류·지역·대상·마감일·출처 조건에 맞는 공고가 없습니다. 필터를 초기화해 전체 공고를 확인해 보세요.';
      }
      return;
    }

    els.emptyState.hidden = true;
    var frag = document.createDocumentFragment();
    slice.forEach(function (item) {
      frag.appendChild(createCompactCard(item));
    });
    els.cardGrid.appendChild(frag);

    renderPagination(state.currentPage, totalPages, totalMatched);
  }

  function renderAll(resetPage) {
    if (resetPage !== false) {
      state.currentPage = 1;
    }
    renderActiveFilterBar();
    renderCuration();
    renderCards(false);
  }

  /* ---- 상세 모달 ---- */
  function syncModalFavButton(id) {
    var isFav = state.favorites.has(id);
    els.modalFavBtn.setAttribute('aria-pressed', String(isFav));
    els.modalFavBtn.textContent = isFav ? '★ 저장됨' : '☆ 관심';
  }

  function buildPromptClipboardText(item) {
    var safeUrl = safeHttpUrl(item.sourceUrl) || '(공식 원문 링크 확인 필요)';
    return [
      '[아르센 프롬프트 입력용 공고 요약]',
      '- 공고명: ' + item.title,
      '- 주관기관: ' + item.agency,
      '- 분류: ' + item.tabLabel + ' / ' + item.field,
      '- 지역/대상: ' + item.region + ' / ' + item.targetDetail,
      '- 접수기간: ' + item.deadlineNote,
      '- 핵심 지원·시상: ' + item.benefit,
      '- 공고 요약: ' + item.summary,
      '- 공식 출처: ' + item.sourceName,
      '- 공식 원문: ' + safeUrl,
      '- 확인 기준일: ' + BASE_DATE_STR + ' (KST)'
    ].join('\n');
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var prevFocus = document.activeElement;
      var host = (els.dialog && els.dialog.open) ? els.dialog : document.body;
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.left = '-9999px';
      host.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        var ok = document.execCommand('copy');
        host.removeChild(ta);
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        if (ok) resolve();
        else reject(new Error('execCommand copy failed'));
      } catch (err) {
        if (ta.parentNode) ta.parentNode.removeChild(ta);
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        reject(err);
      }
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function openDetail(id, opener) {
    var item = state.items.find(function (x) { return x.id === id; });
    if (!item) return;

    state.activeModalId = id;
    state.lastOpener = opener || document.activeElement;

    els.modalBadges.innerHTML = '';
    els.modalBadges.appendChild(createBadge(item.tabLabel, item.tab === 'contest' ? 'badge--tab-contest' : 'badge--tab-policy'));
    els.modalBadges.appendChild(createBadge(item._status.label, item._status.badgeClass));

    syncModalFavButton(id);

    els.modalTitle.textContent = item.title;
    els.modalAgency.textContent = item.agency;
    els.modalSummary.textContent = item.summary;
    els.modalTarget.textContent = item.targetDetail;
    els.modalBenefit.textContent = item.benefit;
    els.modalPeriod.textContent = item.deadlineNote;
    els.modalRegionField.textContent = item.region + ' · ' + item.field;
    els.modalSource.textContent = item.sourceName;

    els.modalPromptTitle.textContent = '추천 프롬프트: ' + item.promptTitle;
    els.modalPromptReason.textContent = item.promptReason;
    els.modalPromptLink.href = buildPromptUrl(item.promptSlug);
    els.copyFeedback.textContent = '';

    els.modalVerified.textContent = '원문 확인: ' + (item.verifiedAt || BASE_DATE_STR);

    var validatedUrl = safeHttpUrl(item.sourceUrl);
    if (validatedUrl) {
      els.modalSourceLink.href = validatedUrl;
      els.modalSourceLink.hidden = false;
      els.modalSourceLink.removeAttribute('aria-disabled');
    } else {
      els.modalSourceLink.removeAttribute('href');
      els.modalSourceLink.hidden = true;
      els.modalSourceLink.setAttribute('aria-disabled', 'true');
    }

    if (!els.dialog.open) {
      els.dialog.showModal();
    }
    updateBackToTopVisibility();
    els.modalCloseBtn.focus();
  }

  function closeDetail() {
    if (els.dialog.open) {
      els.dialog.close();
    }
  }

  /* ---- 맨 위로 가기 플로팅 버튼 ---- */
  function updateBackToTopVisibility() {
    if (!els.backToTopBtn) return;
    var modalOpen = Boolean(els.dialog && els.dialog.open);
    var scrolled = (window.scrollY || window.pageYOffset || 0) >= 360;
    els.backToTopBtn.hidden = modalOpen || !scrolled;
  }

  /* ---- 탭 & 초기화 ---- */
  function setActiveTab(tabKey) {
    state.tab = tabKey;
    state.curationForceShow = false;
    els.tabs.forEach(function (tab) {
      var on = tab.dataset.tab === tabKey;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on) {
        els.noticePanel.setAttribute('aria-labelledby', tab.id);
      }
    });
    renderAll(true);
  }

  function resetAllFilters() {
    state.tab = 'all';
    state.query = '';
    state.sourceGroup = '전체';
    state.field = '전체';
    state.target = '전체';
    state.region = '전체';
    state.deadlineFilter = 'all';
    state.sort = 'deadline';
    state.favoritesOnly = false;
    state.currentPage = 1;
    state.curationUserHidden = false;
    state.curationForceShow = false;
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    if (els.sourceSelect) els.sourceSelect.value = '전체';
    if (els.sortSelect) els.sortSelect.value = 'deadline';
    syncChips(els.chipsField, '전체');
    syncChips(els.chipsRegion, '전체');
    syncChips(els.chipsTarget, '전체');
    syncChips(els.chipsDeadline, 'all');
    updateFavUi();
    updateClosedHint();
    updateSummaryStats();
    setActiveTab('all');
  }

  function updateSummaryStats() {
    var activeTotal = 0;
    var urgent = 0;
    var ongoing = 0;
    var tabAll = 0;
    var tabPolicy = 0;
    var tabContest = 0;
    var incClosed = includeClosedActive();

    state.items.forEach(function (item) {
      var kind = item._status.kind;
      if (kind !== 'closed') {
        activeTotal++;
        if (kind === 'urgent') urgent++;
        if (kind === 'ongoing') ongoing++;
      }
      if (incClosed || kind !== 'closed') {
        tabAll++;
        if (item.tab === 'policy') tabPolicy++;
        else if (item.tab === 'contest') tabContest++;
      }
    });

    els.statTotal.textContent = fmtNum(activeTotal) + '건';
    els.statUrgent.textContent = fmtNum(urgent) + '건';
    els.statOngoing.textContent = fmtNum(ongoing) + '건';
    els.countAll.textContent = fmtNum(tabAll);
    els.countPolicy.textContent = fmtNum(tabPolicy);
    els.countContest.textContent = fmtNum(tabContest);
  }

  function updateBannerMeta(meta) {
    if (!meta || typeof meta !== 'object') return;
    var updated = meta.updatedAt || meta.verifiedDate || BASE_DATE_STR;
    if (els.verifiedBadgeText) {
      els.verifiedBadgeText.textContent = '공고 갱신일: ' + updated + ' · 공식 OpenAPI·RSS 원문 기준';
    }
    if (els.verifiedNote && meta.note) {
      els.verifiedNote.textContent = meta.note;
    }
  }

  function hydrateItem(raw, meta) {
    var copy = Object.assign({}, raw);
    var promptsMap = (meta && meta.prompts) || {};
    var sourceMap = (meta && meta.sourceNames) || {};
    var pSlug = safePromptSlug(copy.promptSlug) || '';
    var pInfo = promptsMap[pSlug] || {};

    copy.tabLabel = copy.tabLabel || (copy.tab === 'contest' ? '공모전 (AI·창작)' : '지원사업·정책');
    copy.targetDetail = copy.targetDetail || copy.targetGroup || '누구나';
    copy.summary = copy.summary || copy.benefit || '';
    copy.benefit = copy.benefit || copy.summary || '';
    copy.sourceGroup = copy.sourceGroup || copy.sourceName || '공식 기관';
    copy.sourceName = copy.sourceName || sourceMap[copy.sourceGroup] || copy.sourceGroup;
    copy.verifiedAt = copy.verifiedAt || (meta && meta.updatedAt) || BASE_DATE_STR;
    copy.sourceUrl = safeHttpUrl(copy.sourceUrl) || '';
    copy.promptSlug = pSlug;
    copy.promptTitle = copy.promptTitle || pInfo.title || '지원서 초안 작성 프롬프트';
    copy.promptReason = copy.promptReason || pInfo.reason || '공고 요건에 맞춰 지원서 초안을 빠르게 정리할 수 있습니다.';
    copy._status = computeStatus(copy);
    copy._haystack = [
      copy.title,
      copy.agency,
      copy.field,
      copy.region,
      copy.targetGroup,
      copy.targetDetail,
      copy.benefit,
      copy.summary,
      copy.sourceGroup,
      (copy.tags || []).join(' ')
    ].join(' ').toLowerCase();
    return copy;
  }

  function initWithData(payload) {
    var list = (payload && Array.isArray(payload.items)) ? payload.items : [];
    state.meta = (payload && payload.meta && typeof payload.meta === 'object') ? payload.meta : {};
    state.items = list.map(function (item) {
      return hydrateItem(item, state.meta);
    });

    loadFavorites();
    applyTheme(getTheme(), false);
    updateBannerMeta(state.meta);
    buildSourceControls(state.meta);
    buildChips(els.chipsField, FIELDS, 'field');
    buildChips(els.chipsRegion, REGIONS, 'region');
    buildChips(els.chipsTarget, TARGETS, 'target');
    buildChips(els.chipsDeadline, DEADLINE_OPTIONS, 'deadlineFilter');
    updateFavUi();
    updateClosedHint();
    updateSummaryStats();
    setFilterPanelOpen(false);
    renderAll(true);
    updateBackToTopVisibility();
  }

  /* ---- 이벤트 바인딩 ---- */
  els.themeToggle.addEventListener('click', function () {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  });

  if (els.searchForm) {
    els.searchForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      state.query = els.searchInput.value;
      els.searchClear.hidden = state.query.length === 0;
      state.curationForceShow = false;
      renderAll(true);
      if (state.query.trim()) {
        scrollToElement(els.listSection);
      }
    });
  }

  els.searchInput.addEventListener('input', function () {
    state.query = els.searchInput.value;
    els.searchClear.hidden = state.query.length === 0;
    state.curationForceShow = false;
    renderAll(true);
  });

  els.searchClear.addEventListener('click', function () {
    state.query = '';
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    state.curationForceShow = false;
    els.searchInput.focus();
    renderAll(true);
  });

  els.tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      setActiveTab(tab.dataset.tab);
    });
    tab.addEventListener('keydown', function (ev) {
      var nextIdx = null;
      if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % els.tabs.length;
      else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + els.tabs.length) % els.tabs.length;
      else if (ev.key === 'Home') nextIdx = 0;
      else if (ev.key === 'End') nextIdx = els.tabs.length - 1;
      if (nextIdx !== null) {
        ev.preventDefault();
        els.tabs[nextIdx].focus();
        setActiveTab(els.tabs[nextIdx].dataset.tab);
      }
    });
  });

  if (els.filterToggleBtn) {
    els.filterToggleBtn.addEventListener('click', function () {
      setFilterPanelOpen(!state.filterPanelOpen);
    });
  }

  if (els.sourceSelect) {
    els.sourceSelect.addEventListener('change', function () {
      state.sourceGroup = els.sourceSelect.value;
      state.curationForceShow = false;
      renderAll(true);
    });
  }

  els.sortSelect.addEventListener('change', function () {
    state.sort = els.sortSelect.value;
    state.curationForceShow = false;
    renderAll(true);
  });

  els.favFilterBtn.addEventListener('click', function () {
    state.favoritesOnly = !state.favoritesOnly;
    state.curationForceShow = false;
    updateFavUi();
    renderAll(true);
  });

  if (els.moreUrgentBtn) {
    els.moreUrgentBtn.addEventListener('click', function () {
      state.deadlineFilter = 'urgent';
      state.sort = 'deadline';
      state.curationForceShow = false;
      if (els.sortSelect) els.sortSelect.value = 'deadline';
      syncChips(els.chipsDeadline, 'urgent');
      updateClosedHint();
      updateSummaryStats();
      renderAll(true);
      scrollToElement(els.listSection);
    });
  }

  if (els.moreNewBtn) {
    els.moreNewBtn.addEventListener('click', function () {
      state.sort = 'verified';
      state.curationUserHidden = true;
      state.curationForceShow = false;
      if (els.sortSelect) els.sortSelect.value = 'verified';
      renderAll(true);
      scrollToElement(els.listSection);
    });
  }

  if (els.moreCategoriesBtn) {
    els.moreCategoriesBtn.addEventListener('click', function () {
      setFilterPanelOpen(true);
      scrollToElement(els.filterGroups || els.chipsField);
      var firstChip = els.chipsField && els.chipsField.querySelector('.chip');
      if (firstChip) firstChip.focus();
    });
  }

  if (els.curationRestoreBtn) {
    els.curationRestoreBtn.addEventListener('click', function () {
      state.curationForceShow = true;
      state.curationUserHidden = false;
      renderCuration();
      scrollToElement(els.curationSection);
    });
  }

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  if (els.backToTopBtn) {
    els.backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });

  els.modalFavBtn.addEventListener('click', function () {
    if (state.activeModalId) toggleFavorite(state.activeModalId);
  });

  els.modalCloseBtn.addEventListener('click', closeDetail);

  els.dialog.addEventListener('click', function (ev) {
    if (ev.target === els.dialog) closeDetail();
  });

  els.dialog.addEventListener('close', function () {
    state.activeModalId = null;
    updateBackToTopVisibility();
    if (state.lastOpener && typeof state.lastOpener.focus === 'function') {
      state.lastOpener.focus();
    }
    state.lastOpener = null;
  });

  els.modalCopyBtn.addEventListener('click', function () {
    if (!state.activeModalId) return;
    var item = state.items.find(function (x) { return x.id === state.activeModalId; });
    if (!item) return;
    var text = buildPromptClipboardText(item);
    copyTextToClipboard(text).then(function () {
      els.copyFeedback.textContent = '공고 요약을 복사했습니다. 프롬프트 입력칸에 바로 붙여넣으세요.';
    }).catch(function () {
      els.copyFeedback.textContent = '클립보드 복사에 실패했습니다. 브라우저 권한을 확인해 주세요.';
    });
  });

  /* ---- 테스트용 순수 함수 노출 (읽기 전용 헬퍼) ---- */
  window.__ARSEN_CONTEST_HELPERS__ = Object.freeze({
    safeHttpUrl: safeHttpUrl,
    safePromptSlug: safePromptSlug,
    buildPromptUrl: buildPromptUrl,
    getTodayKstStr: getTodayKstStr,
    computeStatus: computeStatus,
    PAGE_SIZE: PAGE_SIZE
  });

  /* ---- 데이터 로드 (preview: window.__CONTEST_PREVIEW_DATA__ / HTTP: samples.json / file://: inline 폴백) ---- */
  function bootstrap() {
    if (window.__CONTEST_PREVIEW_DATA__) {
      initWithData(window.__CONTEST_PREVIEW_DATA__);
      return;
    }
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      fetch('./data/samples.json', { cache: 'no-cache' })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(initWithData)
        .catch(function () {
          if (window.__ARSEN_CONTEST_SAMPLES__) {
            initWithData(window.__ARSEN_CONTEST_SAMPLES__);
          }
        });
    } else if (window.__ARSEN_CONTEST_SAMPLES__) {
      initWithData(window.__ARSEN_CONTEST_SAMPLES__);
    }
  }

  bootstrap();
})();
