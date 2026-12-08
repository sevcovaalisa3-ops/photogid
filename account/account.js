(() => {
  'use strict';

  function readLocal(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  const user = readLocal('photoguide-user', null);
  const briefs = user
    ? readLocal('photoguide-briefs', []).filter(brief => brief.owner === user.email)
    : [];

  document.querySelector('#username').textContent = user?.name || 'Гость';
  document.querySelector('#useremail').textContent = user?.email || '';
  document.querySelector('#avatar').textContent = (user?.name || 'Гость').trim()[0].toUpperCase();
  document.querySelector('#count').textContent = briefs.length;
  const shoots = briefs.filter(brief => brief.status === 'confirmed').length;
  document.querySelector('#sent-count').textContent = shoots;
  const plural = (n, forms) => forms[(n % 10 === 1 && n % 100 !== 11) ? 0 : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 1 : 2];
  document.querySelector('#count-label').textContent = plural(briefs.length, ['бриф', 'брифа', 'брифов']);
  document.querySelector('#sent-label').textContent = plural(shoots, ['съёмка', 'съёмки', 'съёмок']);

  const logout = document.querySelector('#logout');
  logout.textContent = user ? 'Выйти' : 'Войти';
  logout.onclick = () => {
    if (user) {
      localStorage.removeItem('photoguide-user');
      localStorage.removeItem('photoguide-active-brief');
      location.href = '../home/';
      return;
    }
    if (window.openAuthModal) window.openAuthModal('login');
  };

  const editBtn = document.querySelector('#edit-profile');
  const editForm = document.querySelector('#profile-form');
  editBtn.hidden = !user;
  editBtn.onclick = () => {
    editForm.hidden = !editForm.hidden;
    editForm.elements.name.value = user.name || '';
    editForm.elements.email.value = user.email || '';
    if (!editForm.hidden) editForm.elements.name.focus();
  };
  editForm.querySelector('[data-cancel]').onclick = () => { editForm.hidden = true; };
  editForm.onsubmit = event => {
    event.preventDefault();
    const name = editForm.elements.name.value.trim();
    const email = editForm.elements.email.value.trim();
    if (!name || !editForm.elements.email.validity.valid || !email) {
      editForm.querySelector('.pf-error').textContent = 'Укажите имя и корректный e-mail';
      return;
    }
    const all = readLocal('photoguide-briefs', []).map(b => b.owner === user.email ? { ...b, owner: email } : b);
    localStorage.setItem('photoguide-briefs', JSON.stringify(all));
    localStorage.setItem('photoguide-user', JSON.stringify({ ...user, name, email }));
    location.reload();
  };

  const container = document.querySelector('#rows');
  const empty = document.querySelector('#empty');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];

  function createRow(brief) {
    const row = document.createElement('article');
    row.className = 'brief-row';
    const picture = document.createElement('div');
    picture.className = 'brief-photo';
    if (/^(?:(?:secondary-brief|main-catalog)-imgImage\d*\.png|generated-\d{2}\.jpg)$/.test(brief.cover || '')) {
      picture.style.backgroundImage = 'url(../assets/' + brief.cover + ')';
    }
    const info = document.createElement('div');
    info.className = 'brief-info';
    const status = document.createElement('span');
    status.className = 'status';
    const kind = brief.status === 'sent' ? 'sent' : brief.status === 'confirmed' ? 'confirmed' : 'draft';
    if (kind !== 'draft') status.classList.add(kind);
    status.textContent = kind === 'sent' ? 'Отправлен фотографу' : kind === 'confirmed' ? 'Съёмка подтверждена' : 'Черновик';
    const heading = document.createElement('h3');
    heading.textContent = brief.selections.refs[0] || brief.category;
    const summary = document.createElement('p');
    const date = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long' }).format(brief.updated);
    const place = [brief.selections.locations[0], brief.selections.pros[0]].filter(Boolean).join(' · ') || 'Локация и фотограф не выбраны';
    const when = document.createElement('span');
    when.className = 'meta-date';
    when.textContent = ' · ' + (kind === 'sent' ? 'отправлен ' : kind === 'confirmed' ? 'подтверждён ' : 'изменён ') + date;
    summary.append(place, when);
    const link = document.createElement('a');
    link.className = 'button outline';
    link.textContent = kind === 'draft' ? 'Продолжить' : 'Открыть бриф';
    link.href = '../brief/?' + new URLSearchParams(kind !== 'draft'
      ? { id: brief.id, state: 'ready' }
      : { id: brief.id });
    info.append(status, heading, summary);
    row.append(picture, info, link);
    return row;
  }

  function render(filter) {
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const visible = briefs.filter(brief => filter === 'all' || brief.status === filter);
    container.replaceChildren(...visible.map(createRow));
    empty.classList.toggle('hidden', visible.length > 0);
    empty.querySelector('h3').textContent = filter === 'all' ? 'Здесь будут ваши брифы'
      : filter === 'sent' ? 'Пока нет отправленных брифов' : 'Пока нет черновиков';
  }

  filterButtons.forEach(button => button.onclick = () => render(button.dataset.filter));
  render('all');
})();
