const assetRoot = new URL('../', document.currentScript.src);
const route = path => new URL(path, assetRoot).href;
const routeList = [
  ['Каталог', 'catalog/'], ['Локации', 'locations/'], ['Фотографы', 'catalog/photographers.html'],
  ['Создать бриф', 'brief/'], ['О нас', 'about/']
];

let user;
try { user = JSON.parse(localStorage.getItem('photoguide-user')); } catch {}

for (const link of document.querySelectorAll('a[href]')) {
  const url = new URL(link.href);
  if (!url.href.startsWith(route('auth/'))) continue;
  if (user && link.closest('header')) {
    if (/Вход/.test(link.textContent)) { link.hidden = true; link.style.display = 'none'; }
    else {
      link.href = route('account/');
      link.textContent = 'Личный кабинет';
    }
    continue;
  }
  if (location.href.startsWith(route('auth/'))) continue;
  const from = location.href.slice(assetRoot.href.length);
  if (location.href.startsWith(assetRoot.href) && !url.searchParams.has('return')) {
    url.searchParams.set('return', from || 'home/');
    link.href = url.href;
  }
}

function authLink(target) {
  const url = new URL(target, assetRoot);
  url.searchParams.set('return', location.href.slice(assetRoot.href.length) || 'home/');
  return url.href;
}

const toggle = document.querySelector('.burger, .mobile-toggle');
if (toggle) {
  const menu = document.createElement('dialog');
  menu.className = 'mobile-menu-dialog';
  menu.innerHTML = `
    <div class="mobile-menu-head">
      <button type="button" class="mobile-menu-close" aria-label="Закрыть меню">×</button>
      <a href="${route('home/')}" aria-label="На главную"><img src="${route('assets/main-catalog-imgProperty1Dark.svg')}" alt=""></a>
    </div>
    <nav aria-label="Мобильное меню">
      ${routeList.map(([label, path]) => `<a href="${route(path)}">${label}</a>`).join('')}
    </nav>
    <div class="mobile-menu-auth">
      ${user ? `<a href="${route('account/')}">Личный кабинет</a>` : `
        <a href="${authLink('auth/?mode=register#register')}">Регистрация</a>
        <a href="${authLink('auth/')}">Вход</a>
      `}
    </div>`;
  document.body.append(menu);
  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.addEventListener('click', event => {
    event.stopImmediatePropagation();
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
  }, {capture: true});
  menu.querySelector('.mobile-menu-close').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
}

/* active menu icon per item, as in Figma (menu Active=… variants) */
(function () {
  const map = { 'Каталог': 'catalog', 'О нас': 'about', 'Локации': 'locations', 'Фотографы': 'photographers', 'Контакты': 'contacts', 'Статьи': 'articles' };
  const run = () => document.querySelectorAll('.nav a.active').forEach(a => {
    const key = map[a.textContent.trim()];
    if (!key || a.querySelector('.nav-icon[data-fixed]')) return;
    a.querySelectorAll('img').forEach(i => i.remove());
    const img = document.createElement('img');
    img.className = 'nav-icon'; img.dataset.fixed = '1'; img.alt = '';
    img.width = 16; img.height = 16; img.src = '../assets/nav-' + key + '.svg';
    a.prepend(img);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 0);
})();

/* Облако тегов и иконок: без наложений, зазор не меньше 8px, плавная смена мест */
(function () {
  const GAP = 8;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const angleOf = el => {
    const r = el._el.closest('.flex-none');
    const m = r && el.contains(r) && getComputedStyle(r).transform;
    if (!m || m === 'none') return 0;
    const v = m.match(/matrix\(([^)]+)\)/); if (!v) return 0;
    const [a, b] = v[1].split(',').map(Number); return Math.atan2(b, a);
  };
  const box = it => {
    const inner = it._el;
    const a = it._a, c = Math.cos(a), s = Math.sin(a);
    const f = it._f || 1;
    return { x: it._c[0] + it._t[0], y: it._c[1] + it._t[1], hw: inner.offsetWidth * f / 2, hh: inner.offsetHeight * f / 2, u: [c, s], v: [-s, c] };
  };
  // минимальное проникновение (с учетом зазора) и ось; <=0 значит пересечения нет
  const pen = (A, B) => {
    const d = [B.x - A.x, B.y - A.y]; let best = Infinity, ax = null;
    for (const n of [A.u, A.v, B.u, B.v]) {
      const r = q => q.hw * Math.abs(q.u[0] * n[0] + q.u[1] * n[1]) + q.hh * Math.abs(q.v[0] * n[0] + q.v[1] * n[1]);
      const dn = d[0] * n[0] + d[1] * n[1];
      const p = r(A) + r(B) + GAP - Math.abs(dn);
      if (p <= 0) return [0, null];
      if (p < best) { best = p; ax = dn < 0 ? [-n[0], -n[1]] : n; }
    }
    return [best, ax];
  };
  const clear = items => { for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) if (pen(box(items[i]), box(items[j]))[0] > 0.01) return false; return true; };
  const apply = it => { it.style.scale = String(it._f || 1); it.style.translate = it._t[0].toFixed(2) + 'px ' + it._t[1].toFixed(2) + 'px'; };
  const groups = new Map();
  const collect = () => {
    document.querySelectorAll('[data-name="btn/outline"], [data-name="element/icon"]').forEach(el => {
      const item = el.closest('.absolute');
      if (!item || !item.parentElement || item.closest('a') || item._cloud) return;
      item._cloud = 1;
      const g = groups.get(item.parentElement) || { items: [], ready: false };
      g.items.push(item); item._el = el; item._kind = el.dataset.name;
      groups.set(item.parentElement, g);
    });
  };
  // раздвигаем пересекающиеся элементы минимально, оставаясь в границах блока
  const relax = (g, parent) => {
    const W = parent.clientWidth, H = parent.clientHeight, its = g.all || (g.all = g.items.slice());
    for (let f = 1; f >= 0.72; f -= 0.04) {
      its.forEach(it => { it._f = f; });
      relaxAt(its, W, H);
      if (clear(its)) break;
    }
    finish(g, its, W);
  };
  const relaxAt = (its, W, H) => {
    its.forEach(it => { it._t = [0, 0]; it._a = angleOf(it); it._c = [it.offsetLeft + it.offsetWidth / 2, it.offsetTop + it.offsetHeight / 2]; it.style.transition = 'none'; });
    for (let k = 0; k < 400; k++) {
      let moved = false;
      for (let i = 0; i < its.length; i++) for (let j = i + 1; j < its.length; j++) {
        const [p, n] = pen(box(its[i]), box(its[j]));
        if (p <= 0.01) continue; moved = true;
        const s = p / 2 + 0.3;
        its[i]._t[0] -= n[0] * s; its[i]._t[1] -= n[1] * s;
        its[j]._t[0] += n[0] * s; its[j]._t[1] += n[1] * s;
      }
      its.forEach(it => { // центр не уходит за край блока
        const x = it._c[0] + it._t[0], y = it._c[1] + it._t[1];
        if (x < 0) it._t[0] -= x; if (x > W) it._t[0] -= x - W;
        if (y < 0) it._t[1] -= y; if (y > H) it._t[1] -= y - H;
      });
      if (!moved) break;
    }
  };
  const finish = (g, its, W) => {
    // если в узком блоке места не хватило, убираем самый конфликтный элемент
    g.items = its.filter(it => { it.style.visibility = ''; return true; });
    for (;;) {
      const cnt = g.items.map(a => g.items.filter(b => b !== a && pen(box(a), box(b))[0] > 0.01).length);
      const m = Math.max(0, ...cnt); if (!m) break;
      const k = cnt.indexOf(m); g.items[k].style.visibility = 'hidden'; g.hidden = (g.hidden || []).concat(g.items[k]);
      g.items = g.items.filter((_, i) => i !== k);
    }
    its.forEach(apply);
    g.w = W; g.ready = true;
  };
  const prep = () => { collect(); groups.forEach((g, parent) => { if (parent.clientWidth && (!g.ready || g.w !== parent.clientWidth)) relax(g, parent); }); };
  const swap = g => {
    for (let n = 0; n < 30; n++) {
      const its = g.items, a = its[Math.floor(Math.random() * its.length)];
      const same = its.filter(x => x !== a && x._kind === a._kind);
      if (!same.length) continue;
      const b = same[Math.floor(Math.random() * same.length)];
      const pa = [a._c[0] + a._t[0], a._c[1] + a._t[1]], pb = [b._c[0] + b._t[0], b._c[1] + b._t[1]];
      const ta = a._t, tb = b._t;
      a._t = [pb[0] - a._c[0], pb[1] - a._c[1]]; b._t = [pa[0] - b._c[0], pa[1] - b._c[1]];
      if (!clear(its)) { a._t = ta; b._t = tb; continue; }
      const nta = a._t, ntb = b._t; a._t = ta; b._t = tb;
      // исчезают на месте, меняются позициями невидимыми, появляются на новом месте: пересечений нет ни в одном кадре
      [a, b].forEach(x => { x.style.transition = 'scale .45s ease-in, opacity .45s ease-in'; x.style.scale = '0'; x.style.opacity = '0'; });
      g.busy = true;
      setTimeout(() => {
        a._t = nta; b._t = ntb; apply(a); apply(b);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          [a, b].forEach(x => { x.style.transition = 'scale .55s cubic-bezier(.2,.8,.3,1.1), opacity .45s ease-out'; x.style.scale = String(x._f || 1); x.style.opacity = '1'; });
          setTimeout(() => { g.busy = false; }, 600);
        }));
      }, 480);
      return;
    }
  };
  const start = () => {
    prep();
    addEventListener('resize', () => { clearTimeout(start._r); start._r = setTimeout(prep, 150); });
    if (reduce) return;
    setInterval(() => {
      if (document.hidden) return;
      prep();
      groups.forEach((g, parent) => { if (g.ready && !g.busy && parent.clientWidth && g.items.length > 2) swap(g); });
    }, 2200);
  };
  window.__cloudPrep = prep;
  if (document.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', () => setTimeout(start, 300));
})();
