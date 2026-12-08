const viewport = document.querySelector('.design-viewport');
const mobile = window.matchMedia('(max-width: 700px)');

function sizeBoards() {
  const scale = viewport.clientWidth / (mobile.matches ? 360 : 1920);
  viewport.style.setProperty('--design-scale', Math.min(1, scale));
}

new ResizeObserver(sizeBoards).observe(viewport);
mobile.addEventListener('change', sizeBoards);
sizeBoards();

for (const board of viewport.querySelectorAll('.design-board')) {
  const questions = [...board.querySelectorAll('.design-question')];
  const faq = board.querySelector('[data-name="FAQ"]');
  const naturalHeight = faq.getBoundingClientRect().height / (parseFloat(getComputedStyle(board).zoom) || 1);

  questions.forEach(item => {
    const control = item.querySelector('[role="button"]');
    const activate = () => {
      const wasOpen = control.getAttribute('aria-expanded') === 'true';
      for (const question of questions) {
        const open = question === item && !wasOpen;
        question.querySelector('[role="button"]').setAttribute('aria-expanded', open);
        question.querySelector('.design-answer').hidden = !open;
      }
      if (board.classList.contains('mobile-board') && naturalHeight > 0) {
        const height = faq.getBoundingClientRect().height / (parseFloat(getComputedStyle(board).zoom) || 1);
        board.style.setProperty('--faq-growth', `${Math.max(0, height - naturalHeight)}px`);
      }
    };
    control.addEventListener('click', activate);
    control.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  });
}

for (const carousel of viewport.querySelectorAll('.design-carousel')) {
  const bar = carousel.nextElementSibling?.querySelector('[data-name="pagination"]');
  if (!bar) continue;
  carousel.addEventListener('scroll', () => {
    const max = carousel.scrollWidth - carousel.clientWidth;
    const distance = carousel.clientWidth - bar.offsetWidth;
    bar.style.translate = `${max ? carousel.scrollLeft / max * distance : 0}px 0`;
  }, {passive: true});
}

// Кликабельные блоки без ссылок: карточки «Как это работает», мобильные карточки, теги CTA
const go = (el, href) => {
  if (!el || el.closest('a') || el.dataset.href) return;
  el.dataset.href = href;
  el.setAttribute('role', 'link');
  el.tabIndex = 0;
  el.classList.add('home-clickable');
};
const text = el => el.textContent.replace(/\s+/g, ' ');
const LOCS = {'Парк Победы': 'park-pobedy', 'VENERA': 'venera', 'Ботанический сад': 'botsad', 'Aist_Studio': 'aist'};
const CATS = ['Love story', 'Семейная', 'Детская'];

viewport.querySelectorAll('[data-name="card_how it works"]').forEach(card => {
  const t = text(card);
  if (/Найдите стиль/.test(t)) go(card, '../catalog/');
  else if (/Выберите локацию/.test(t)) go(card, '../locations/');
  else if (/бриф/.test(t)) go(card, '../brief/');
});
viewport.querySelectorAll('[data-name="card_catalog"]').forEach(card => {
  const cat = CATS.find(c => text(card).includes(c));
  if (cat && !card.querySelector('[data-name="card_catalog"]')) go(card, '../catalog/photographers.html?category=' + encodeURIComponent(cat));
});
viewport.querySelectorAll('div[data-name="card_locations"]').forEach(card => {
  if (card.parentElement.closest('[data-name="card_locations"]')) return;
  const key = Object.keys(LOCS).find(k => text(card).includes(k));
  if (key && !card.querySelector('a')) go(card, '../locations/#' + LOCS[key]);
});
viewport.querySelectorAll('[data-name="btn/outline"]').forEach(chip => {
  const t = text(chip);
  const href = /места|локации/.test(t) ? '../locations/'
    : /фотографа/.test(t) ? '../catalog/photographers.html'
    : /Вдохновение|идеи|Атмосфера|палитра/.test(t) ? '../catalog/'
    : '../brief/';
  go(chip, href);
});
// Внутренние карточки шагов ведут глубже, чем сам шаг: обработчик по ближайшему data-href
viewport.addEventListener('click', event => {
  if (event.target.closest('a')) return;
  const el = event.target.closest('[data-href]');
  if (el) location.href = el.dataset.href;
});
viewport.addEventListener('keydown', event => {
  const el = event.target.closest?.('[data-href]');
  if (el && event.target === el && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    location.href = el.dataset.href;
  }
});

// Стрелки-скобки у заголовков листают карусель своей секции
viewport.querySelectorAll('[data-name="icon/bracket-left"], [data-name="icon/bracket-right"]').forEach(arrow => {
  const heading = arrow.closest('a, [data-name="h"], [data-name="h+btn"]');
  if (!heading) return;
  let section = heading, carousel = null;
  while (section && section !== viewport && !(carousel = section.querySelector('.design-carousel, [data-home-track]'))) section = section.parentElement;
  if (!carousel) return;
  const dir = arrow.dataset.name.endsWith('left') ? -1 : 1;
  arrow.classList.add('home-arrow');
  arrow.setAttribute('role', 'button');
  arrow.setAttribute('aria-label', dir < 0 ? 'Назад' : 'Вперёд');
  arrow.tabIndex = 0;
  const move = event => {
    event.preventDefault();
    event.stopPropagation();
    const max = carousel.scrollWidth - carousel.clientWidth;
    if (max < 4) { const a = arrow.closest('a'); if (a) location.href = a.href; return; }
    const step = (carousel.firstElementChild?.getBoundingClientRect().width || 300) + 12;
    let target = carousel.scrollLeft + dir * step;
    if (target > max + 2) target = 0; else if (target < -2) target = max;
    carousel.scrollTo({left: target, behavior: 'smooth'});
  };
  arrow.addEventListener('click', move);
  arrow.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') move(e); });
});

// FAQ: на загрузке всё закрыто, фото появляется только при раскрытии вопроса и встаёт рядом с ним
for (const board of viewport.querySelectorAll('.design-board')) {
  const qs = [...board.querySelectorAll('.design-question')];
  if (!qs.length) continue;
  const zoom = () => parseFloat(getComputedStyle(board).zoom) || 1;
  const divWrap = q => q.children[1];
  const closedRef = qs.find(q => q.dataset.name === 'Question_close');
  const openRef = qs.find(q => q.dataset.name === 'Question_open');
  const closedH = closedRef ? parseFloat(getComputedStyle(divWrap(closedRef)).height) : 51;
  const openH = openRef ? parseFloat(getComputedStyle(divWrap(openRef)).height) : 81;
  const photo = board.querySelector('[data-node-id="4860:8542"]') || board.querySelector('[data-name="FAQ+photo"] > [data-name="photo"], [data-name="FAQ+photo"] [data-name="photo"]');
  const photoTop = photo && openRef ? (photo.getBoundingClientRect().top - openRef.getBoundingClientRect().top) / zoom() : 0;
  const setDivider = (q, open) => {
    const w = divWrap(q); if (!w) return;
    const qh = q.getBoundingClientRect().height / zoom();
    // Figma 1:140: закрыт 51 в карточке 76, открыт 81 в карточке 104
    let h = board.classList.contains('mobile-board') ? qh - 19 : (open ? qh - 23 : qh - 25);
    h = Math.max(0, h);
    w.style.height = h + 'px';
    const line = w.querySelector('[data-name="Divider"]'); if (line) line.style.width = h + 'px';
  };
  const sync = () => {
    let opened = null;
    qs.forEach(q => {
      const open = q.querySelector('[role="button"]').getAttribute('aria-expanded') === 'true';
      setDivider(q, open);
      if (open) opened = q;
    });
    if (!photo) return;
    photo.classList.add('faq-photo-toggle');
    photo.classList.toggle('is-shown', !!opened);
    if (opened && photo.matches('[data-node-id="4860:8542"]') && openRef) {
      const dy = (opened.getBoundingClientRect().top - openRef.getBoundingClientRect().top) / zoom();
      photo.style.translate = `0 ${dy}px`;
    }
  };
  qs.forEach(q => {
    q.querySelector('[role="button"]').setAttribute('aria-expanded', 'false');
    const a = q.querySelector('.design-answer'); if (a) a.hidden = true;
    q.querySelector('[role="button"]').addEventListener('click', () => requestAnimationFrame(sync));
    q.querySelector('[role="button"]').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') requestAnimationFrame(sync); });
  });
  sync();
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => qs.forEach(q => setDivider(q, q.querySelector('[role="button"]').getAttribute('aria-expanded') === 'true'))); qs.forEach(q => ro.observe(q)); }
}
