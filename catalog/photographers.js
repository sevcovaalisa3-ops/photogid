(() => {
  const A = '../assets/';
  const P = [
    { name: 'Ольга Ким', img: 'main-catalog-imgImage2.jpg', tags: ['Студия', 'Дома'], pk: [3500, 6500, 9000], photos: 35, days: 7 },
    { name: 'Анна Соколова', img: 'secondary-brief-imgImage2.jpg', tags: ['Студия', 'Дома'], pk: [4000, 7500, 10000], photos: 40, days: 10 },
    { name: 'Дарья Волкова', img: 'secondary-brief-imgImage3.jpg', tags: ['Выезд', 'Дома'], pk: [4500, 7000, 11000], photos: 45, days: 7 },
    { name: 'Мария Лебедева', img: 'main-catalog-imgImage1.jpg', tags: ['Студия', 'Дома'], pk: [5500, 8000, 9500], photos: 50, days: 5 },
    { name: 'Ксения Орлова', img: 'main-catalog-imgImage4.jpg', tags: ['Выезд', 'Дома'], pk: [6000, 8500, 12000], photos: 50, days: 10 },
    { name: 'Илья Морозов', img: 'main-catalog-imgImage.jpg', tags: ['Парк', 'Выезд'], pk: [7000, 9000, 13000], photos: 45, days: 7 },
    { name: 'Екатерина Белова', img: 'main-catalog-imgImage7.jpg', tags: ['Студия', 'Парк'], pk: [7500, 9500, 12500], photos: 55, days: 5 },
    { name: 'Полина Зайцева', img: 'main-catalog-imgImage5.jpg', tags: ['Студия', 'Дома'], pk: [8000, 10000, 14000], photos: 60, days: 14 }
  ].map((p, i) => ({ ...p, id: i, price: p.pk[0] }));

  // popularity order (most booked first)
  const POP = ['Анна Соколова', 'Мария Лебедева', 'Ольга Ким', 'Дарья Волкова', 'Екатерина Белова', 'Илья Морозов', 'Ксения Орлова', 'Полина Зайцева'];
  const MAX = 10000;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // range text: "от 0 до 10 000 ₽"; short=true drops "от 0" (for titles)
  const range = (lo, hi, short) => (lo > 0 || !short ? 'от ' + (lo ? lo.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') : '0') + ' ' : '') + 'до ' + money(hi);
  const SLIDER = `<div class="pg-slider"><div class="pg-track"><i></i></div><span class="pg-thumb pg-thumb-lo"></span><span class="pg-thumb pg-thumb-hi"></span><input class="pg-lo" type="range" autocomplete="off" min="0" max="${MAX}" step="500" aria-label="Бюджет от"><input class="pg-hi" type="range" autocomplete="off" min="0" max="${MAX}" step="500" aria-label="Бюджет до"></div>`;
  const DEF = { lo: 0, budget: MAX, place: '', sort: 'pop', q: '' };
  const st = { ...DEF, sel: [] };
  const $ = s => document.querySelector(s);
  const page = $('#pg');
  const money = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
  const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
  const fotografov = n => n + ' ' + plural(n, 'фотограф', 'фотографа', 'фотографов');
  const PLACE_IN = { 'Студия': 'в студии', 'Парк': 'в парке', 'Дома': 'дома', 'Выезд': 'на выезде', '': '' };
  const PLACE_PILL = { '': 'Любое место', 'Студия': 'Студия', 'Парк': 'Парк', 'Дома': 'Дома', 'Выезд': 'Выезд' };
  const CAT = (new URLSearchParams(location.search).get('category') || '').trim();
  const briefBase = '../brief/' + (CAT ? '?category=' + encodeURIComponent(CAT) : '');
  const brief = p => briefBase + (CAT ? '&' : '?') + 'photographer=' + encodeURIComponent(p.name);
  (() => {
    const k = CAT.toLowerCase(), cap = s => s[0].toUpperCase() + s.slice(1);
    const T = { 'love story': ['Love', 'story'], 'беременность': ['Съёмка', 'беременности'], 'крещение': ['Съёмка', 'крещения'], 'свадебная': ['Свадебная', 'съёмка'] };
    const [a, b] = !CAT ? ['Все', 'фотографы'] : T[k] || [cap(CAT), 'съёмка'];
    const h = document.querySelector('.pg-title');
    h.textContent = a + ' '; const em = document.createElement('em'); em.textContent = b; h.append(em);
    document.title = (CAT ? a + ' ' + b : 'Фотографы') + ': цены и сравнение | Фотогид';
    document.querySelectorAll('a[href^="../brief/?category="]').forEach(l => l.href = briefBase);
    if (!CAT) document.querySelectorAll('header .nav a').forEach(l => {
      const on = l.textContent.trim() === 'Фотографы';
      l.classList.toggle('active', on);
      l.querySelectorAll('img').forEach(i => i.remove());
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
  })();
  const norm = s => s.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
  const match = (p, budget, place, q, lo = st.lo) => p.price >= lo && p.price <= budget && (!place || p.tags.includes(place)) && (!q || norm(p.name).includes(q));
  const list = (budget = st.budget, place = st.place) => P.filter(p => match(p, budget, place, norm(st.q)))
    .sort((a, b) => st.sort === 'pop' ? POP.indexOf(a.name) - POP.indexOf(b.name) : st.sort === 'asc' ? a.price - b.price : b.price - a.price);
  const avatar = p => `<img src="${A + p.img}" alt="">`;

  const grid = $('#grid');
  grid.innerHTML = P.map(p => `<article class="pg-card" data-id="${p.id}"><div class="pg-card-top"><img src="${A + p.img}" alt="${p.name}"></div><div class="pg-card-info"><h3>${p.name}</h3><div class="pg-ctags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><div class="pg-price"><span>от</span><b>${money(p.price)}</b><span>за съёмку</span></div><div class="pg-actions"><label class="pg-check"><input type="checkbox" value="${p.id}" autocomplete="off"><i></i>Сравнить</label><a class="pg-brief" href="${brief(p)}">В бриф</a></div></div></article>`).join('');
  const cards = [...grid.children];

  function render() {
    const res = list();
    const ids = res.map(p => p.id);
    cards.sort((a, b) => ids.indexOf(+a.dataset.id) - ids.indexOf(+b.dataset.id)).forEach(c => {
      const on = ids.includes(+c.dataset.id);
      c.hidden = !on; grid.append(c);
      const sel = st.sel.includes(+c.dataset.id);
      c.classList.toggle('is-sel', sel);
      const cb = c.querySelector('input'); cb.checked = sel;
    });
    $('.pg-count').textContent = 'Нашли ' + fotografov(res.length);
    const empty = res.length === 0;
    page.classList.toggle('is-empty', empty);
    $('#results').hidden = empty; $('#empty').hidden = !empty;
    if (empty) renderEmpty();
    // filters UI
    syncSliders();
    document.querySelectorAll('.pg-tag').forEach(t => t.classList.toggle('on', t.dataset.place === st.place));
    document.querySelectorAll('select').forEach(s => { s.value = st.sort; });
    const [pb, pp] = document.querySelectorAll('.pg-pill[data-pop]');
    const bOn = st.lo !== DEF.lo || st.budget !== DEF.budget;
    pb.firstElementChild.textContent = 'Бюджет'; pb.setAttribute('aria-label', 'Бюджет ' + range(st.lo, st.budget)); pb.classList.toggle('on', bOn);
    pp.firstElementChild.textContent = PLACE_PILL[st.place]; pp.classList.toggle('on', !!st.place);
    $('.pg-pill-sort span').textContent = { pop: 'Сначала популярные', asc: 'Сначала дешевле', desc: 'Сначала дороже' }[st.sort];
    if (!$('#pop').hidden && $('#pop').dataset.kind !== 'budget') renderPop();
    // compare bar
    const bar = $('#bar'), sel = st.sel.map(i => P[i]);
    bar.hidden = sel.length === 0 || empty || !$('#modal').hidden;
    bar.querySelector('.pg-avatars').innerHTML = sel.map(avatar).join('');
    bar.querySelector('.pg-bar-text').innerHTML = `<span class="d">${fotografov(sel.length)} в сравнении</span><span class="m">${sel.length} в сравнении</span>`;
    bar.querySelector('.pg-open').disabled = sel.length < 2;
  }

  function renderEmpty() {
    const q = norm(st.q);
    const h = $('#empty h2');
    if (q && !P.some(p => norm(p.name).includes(q))) {
      h.textContent = `Фотографа «${st.q.trim()}» пока нет`;
      $('#empty p').textContent = 'Проверьте имя или сбросьте поиск. Вот кто есть рядом:';
    } else {
      h.textContent = `${cap(range(st.lo, st.budget, true))} ${PLACE_IN[st.place]} пока никого`.replace(/ {2,}/g, ' ');
      $('#empty p').textContent = 'Поменяйте место или чуть поднимите бюджет. Вот что нашлось рядом:';
    }
    const saveQ = st.q; st.q = '';
    const sugs = [];
    const lo0 = st.lo; let n;
    if (lo0 > 0) { st.lo = 0; n = list(st.budget, st.place); if (n.length) sugs.push({ lo: 0, budget: st.budget, place: st.place, n }); st.lo = lo0; }
    const up = Math.min(MAX, st.budget + 2000);
    if (!sugs.length) {
      n = list(up, st.place);
      if (n.length) sugs.push({ lo: st.lo, budget: up, place: st.place, n });
      else if (st.place) { n = list(MAX, st.place); if (n.length) sugs.push({ lo: st.lo, budget: MAX, place: st.place, n }); }
    }
    for (const pl of ['Студия', 'Дома', 'Парк', 'Выезд']) {
      if (sugs.length >= 3) break;
      if (pl === st.place) continue;
      n = list(st.budget, pl);
      if (n.length) sugs.push({ lo: st.lo, budget: st.budget, place: pl, n });
    }
    if (!sugs.length) { st.lo = 0; n = list(MAX, ''); st.lo = lo0; sugs.push({ lo: 0, budget: MAX, place: '', n }); }
    st.q = saveQ;
    const title = s => { const w = PLACE_IN[s.place]; return cap((w ? w + ' ' : '') + range(s.lo, s.budget, true)); };
    $('.pg-sugs').innerHTML = sugs.map(s => `<button type="button" class="pg-sug" data-lo="${s.lo}" data-b="${s.budget}" data-pl="${s.place}"><span class="pg-avatars">${s.n.slice(0, 3).map(avatar).join('')}</span><span class="pg-sug-text"><b>${title(s)}</b><small>${fotografov(s.n.length)}</small></span><svg viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="#363fdb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('');
  }

  function syncSliders() {
    document.querySelectorAll('.pg-slider').forEach(s => {
      s.querySelector('.pg-lo').value = st.lo; s.querySelector('.pg-hi').value = st.budget;
      s.style.setProperty('--lo', st.lo / MAX); s.classList.toggle('lo-top', st.lo > MAX / 2); s.style.setProperty('--hi', st.budget / MAX);
    });
    document.querySelectorAll('.pg-budget-val').forEach(b => { b.textContent = range(st.lo, st.budget); });
  }

  function renderPop() {
    const pop = $('#pop');
    if (pop.dataset.kind === 'budget') {
      pop.innerHTML = `<div class="pg-f-row">${SLIDER}<b class="pg-budget-val"></b></div>`; syncSliders();
    } else {
      pop.innerHTML = `<div class="pg-tags">${['', 'Студия', 'Парк', 'Дома', 'Выезд'].map(p => `<button type="button" class="pg-tag${p === st.place ? ' on' : ''}" data-place="${p}">${p || 'Любое'}</button>`).join('')}</div>`;
    }
  }

  function renderTable() {
    const sel = st.sel.map(i => P[i]);
    const rows = [
      ['Лайт', '30 минут, 1 локация', '30 минут', p => p.pk[0], 'price', Math.min],
      ['Стандарт', '1 час, 2 локации', '1 час', p => p.pk[1], 'price', Math.min],
      ['Премиум', '2 часа, образы', '2 часа', p => p.pk[2], 'price', Math.min],
      ['Фото в Стандарте', 'после обработки', 'в Стандарте', p => p.photos, 'num', Math.max, 'Фото'],
      ['Срок готовности', '', '', p => p.days, 'days', Math.min, 'Срок']
    ];
    let h = `<div class="pg-tr pg-tr-head"><div class="pg-th"><span class="d">Сравнение</span><span class="m">Сравнение цен</span></div>${sel.map(p => `<div class="pg-ph"><img src="${A + p.img}" alt=""><b><span class="d">${p.name}</span><span class="m">${p.name.split(' ')[0]}</span></b><div class="pg-ctags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div></div>`).join('')}</div>`;
    for (const [lab, sub, msub, get, kind, fn, mlab] of rows) {
      const vals = sel.map(get);
      const fmt = v => kind === 'price' ? money(v) : kind === 'days' ? v + ' ' + plural(v, 'день', 'дня', 'дней') : v;
      h += `<div class="pg-tr"><div class="pg-th"><b><span class="d">${lab}</span><span class="m">${mlab || lab}</span></b>${sub ? `<small><span class="d">${sub}</span><span class="m">${msub}</span></small>` : ''}</div>${vals.map((v, i) => `<div class="pg-td price">${fmt(v)}</div>`).join('')}</div>`;
    }
    h += `<div class="pg-tr pg-tr-act"><div class="pg-th"></div>${sel.map(p => `<div class="pg-td"><a class="pg-brief" href="${brief(p)}">В бриф</a><a class="pg-prof" href="../photographer/">Профиль</a></div>`).join('')}</div>`;
    $('#table').innerHTML = h;
    $('#table').style.setProperty('--cols', sel.length);
  }

  let lastFocus;
  function openModal() {
    if (st.sel.length < 2) return;
    renderTable(); lastFocus = document.activeElement;
    $('#modal').hidden = false; document.body.classList.add('pg-lock'); render();
    $('.pg-x').focus({ focusVisible: false });
  }
  function closeModal() { $('#modal').hidden = true; document.body.classList.remove('pg-lock'); render(); lastFocus && lastFocus.focus(); }

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('.pg-slider input')) {
      const s = t.closest('.pg-slider'), lo = s.querySelector('.pg-lo'), hi = s.querySelector('.pg-hi');
      if (+lo.value > +hi.value) { if (t === lo) lo.value = hi.value; else hi.value = lo.value; }
      st.lo = +lo.value; st.budget = +hi.value; render();
    }
    if (t.matches('.pg-search input')) { st.q = t.value; render(); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('select')) { st.sort = t.value; render(); }
    if (t.matches('.pg-check input')) {
      const id = +t.value;
      st.sel = t.checked ? [...st.sel, id].slice(-3) : st.sel.filter(i => i !== id);
      render();
    }
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('button, [data-close]');
    if (!t) { if (!e.target.closest('#pop, .pg-pill')) $('#pop').hidden = true; return; }
    if (t.matches('.pg-tag')) { st.place = t.dataset.place; render(); }
    else if (t.matches('.pg-reset')) { Object.assign(st, DEF); $('.pg-search input').value = ''; $('#pop').hidden = true; render(); }
    else if (t.matches('.pg-clear')) { st.sel = []; render(); }
    else if (t.matches('.pg-open')) openModal();
    else if (t.matches('[data-close]')) closeModal();
    else if (t.matches('.pg-sug')) { st.lo = +t.dataset.lo; st.budget = +t.dataset.b; st.place = t.dataset.pl; st.q = ''; $('.pg-search input').value = ''; render(); }
    else if (t.matches('.pg-pill[data-pop]')) {
      const pop = $('#pop'), kind = t.dataset.pop;
      if (!pop.hidden && pop.dataset.kind === kind) pop.hidden = true;
      else { pop.dataset.kind = kind; pop.hidden = false; renderPop(); }
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); $('#pop').hidden = true; } });

  // allow deep links for screenshots and sharing: ?budget=6000&place=Парк&compare=1
  const u = new URLSearchParams(location.search);
  if (u.has('budget')) st.budget = +u.get('budget');
  if (u.has('from')) st.lo = +u.get('from');
  if (u.has('place')) st.place = u.get('place');
  if (u.get('compare') === '1') st.sel = [1, 2, 3];
  render();
  if (u.get('compare') === '1') openModal();
})();
