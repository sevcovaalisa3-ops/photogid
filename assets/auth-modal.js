// Модальное окно входа и регистрации поверх текущей страницы
(() => {
  const root = new URL('../', document.currentScript.src);
  const authPath = new URL('auth/', root).pathname;
  const icon = p => new URL(p, root).href;
  let dialog, mode = 'login', resendTimer, lastFocus;

  const html = `
  <div class="am-card" role="document">
    <button type="button" class="am-close" aria-label="Закрыть"><img src="${icon('assets/figma-contacts-close.svg')}" alt=""></button>
    <div class="am-tabs" role="tablist">
      <button type="button" class="am-tab" data-tab="login" role="tab">Вход</button>
      <button type="button" class="am-tab" data-tab="register" role="tab">Регистрация</button>
    </div>
    <div class="am-view am-form-view">
      <h2 class="am-title" id="am-title"></h2>
      <p class="am-sub"></p>
      <form class="am-form" novalidate>
        <label class="am-field" data-f="name"><span>Имя</span><input name="name" autocomplete="given-name" placeholder="Как к вам обращаться"><small class="am-err"></small></label>
        <label class="am-field" data-f="email"><span>E-mail</span><input name="email" type="email" autocomplete="email" placeholder="you@mail.ru"><small class="am-err"></small></label>
        <label class="am-field" data-f="password"><span>Пароль</span>
          <span class="am-pass"><input name="password" type="password" placeholder="Не меньше 6 символов"><button type="button" class="am-eye" aria-label="Показать пароль">👁</button></span>
          <small class="am-err"></small></label>
        <label class="am-consent" data-f="consent"><input type="checkbox" name="consent"><span>Принимаю <a href="${icon('about/privacy.html')}" target="_blank">политику конфиденциальности</a></span></label>
        <small class="am-err am-consent-err"></small>
        <button type="button" class="am-link am-forgot">Забыли пароль?</button>
        <button type="submit" class="am-submit"><span></span><img src="${icon('assets/main-home7-imgArrowIcon.svg')}" alt=""></button>
        <p class="am-note">Кнопка станет активной, когда заполните оба поля</p>
        <p class="am-switch"></p>
      </form>
    </div>
    <div class="am-view am-done" hidden>
      <div class="am-done-icon"><img src="${icon('assets/figma-contacts-check.svg')}" alt=""></div>
      <h2 class="am-title am-done-title"></h2>
      <p class="am-sub am-done-sub"></p>
      <div class="am-done-actions"></div>
    </div>
  </div>`;

  const texts = {
    login: ['С возвращением', 'Войдите, чтобы видеть свои брифы и избранных фотографов.', 'Войти', 'Нет аккаунта? <button type="button" class="am-link" data-go="register">Зарегистрируйтесь</button>'],
    register: ['Создайте аккаунт', 'Сохраняйте брифы и возвращайтесь к ним, когда удобно.', 'Зарегистрироваться', 'Уже есть аккаунт? <button type="button" class="am-link" data-go="login">Войдите</button>'],
    recover: ['Восстановление пароля', 'Напишите почту, пришлём ссылку для нового пароля.', 'Отправить ссылку', '<button type="button" class="am-link" data-go="login">Вернуться ко входу</button>']
  };

  const $ = s => dialog.querySelector(s);
  const input = n => $(`[name="${n}"]`);

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'auth-modal';
    dialog.setAttribute('aria-labelledby', 'am-title');
    dialog.innerHTML = html;
    document.body.append(dialog);
    $('.am-close').addEventListener('click', close);
    dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
    dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('am-lock');
      clearInterval(resendTimer);
      if (history.state?.authModal) history.replaceState(null, '', location.pathname + location.search);
      lastFocus?.focus?.();
    });
    dialog.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.tab)));
    dialog.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) setMode(g.dataset.go); });
    $('.am-forgot').addEventListener('click', () => setMode('recover'));
    $('.am-eye').addEventListener('click', () => {
      const p = input('password'); const show = p.type === 'password';
      p.type = show ? 'text' : 'password';
      $('.am-eye').setAttribute('aria-label', show ? 'Скрыть пароль' : 'Показать пароль');
      $('.am-eye').classList.toggle('on', show);
    });
    $('.am-form').addEventListener('input', e => { const f = e.target.closest('[data-f]'); if (f) setError(f.dataset.f, ''); refreshIdle(); });
    $('.am-form').addEventListener('change', e => { if (e.target.name === 'consent') setError('consent', ''); refreshIdle(); });
    $('.am-form').addEventListener('focusout', e => { if (e.relatedTarget?.closest?.('.am-tab, .am-link, .am-close')) return; if (e.target.value && e.target.name) validate([e.target.name]); });
    $('.am-form').addEventListener('submit', submit);
  }

  function setError(name, msg) {
    const box = name === 'consent' ? $('.am-consent-err') : $(`[data-f="${name}"] .am-err`);
    if (!box) return;
    box.textContent = msg;
    const el = input(name);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  function fieldsFor(m) {
    return m === 'register' ? ['name', 'email', 'password', 'consent'] : m === 'recover' ? ['email'] : ['email', 'password'];
  }

  function validate(names) {
    let firstBad = null;
    for (const n of names) {
      const v = n === 'consent' ? input(n).checked : input(n).value.trim();
      let msg = '';
      if (n === 'name' && !v) msg = 'Напишите, как к вам обращаться';
      if (n === 'email') msg = !v ? 'Укажите почту' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Похоже, в почте опечатка' : '';
      if (n === 'password') msg = !v ? 'Введите пароль' : v.length < 6 ? 'Пароль короче 6 символов' : '';
      if (n === 'consent' && !v) msg = 'Отметьте согласие, чтобы продолжить';
      setError(n, msg);
      if (msg && !firstBad) firstBad = n;
    }
    return firstBad;
  }

  function setMode(m) {
    mode = m;
    clearInterval(resendTimer);
    const [t, s, btn, sw] = texts[m];
    $('.am-form-view').hidden = false;
    $('.am-done').hidden = true;
    $('.am-tabs').hidden = m === 'recover';
    dialog.querySelectorAll('[data-tab]').forEach(b => {
      const on = b.dataset.tab === m; b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
    });
    $('.am-form-view .am-title').textContent = t;
    $('.am-form-view .am-sub').textContent = s;
    $('.am-submit span').textContent = btn;
    $('.am-switch').innerHTML = m === 'recover' ? sw : '';
    $('.am-switch').hidden = m !== 'recover';
    $('.am-note').hidden = m !== 'login';
    const need = fieldsFor(m);
    dialog.querySelectorAll('[data-f]').forEach(f => { f.hidden = !need.includes(f.dataset.f); });
    $('.am-consent-err').hidden = m !== 'register';
    $('.am-forgot').hidden = m !== 'login';
    input('password').autocomplete = m === 'register' ? 'new-password' : 'current-password';
    input('password').placeholder = m === 'login' ? 'Введите пароль' : 'Не меньше 6 символов';
    ['name', 'email', 'password', 'consent'].forEach(n => setError(n, ''));
    $('.am-submit').disabled = false;
    refreshIdle();
  }

  function refreshIdle() {
    const filled = fieldsFor(mode).every(n => n === 'consent' ? input(n).checked : input(n).value.trim());
    $('.am-form .am-submit').classList.toggle('idle', !filled);
  }

  function applyUser() {
    let u; try { u = JSON.parse(localStorage.getItem('photoguide-user')); } catch {}
    if (!u) return;
    document.querySelectorAll('header a[href], .mobile-menu-auth a[href]').forEach(a => {
      if (!new URL(a.href, location.href).pathname.startsWith(authPath)) return;
      if (/Вход/.test(a.textContent)) { a.hidden = true; a.style.display = 'none'; }
      else { a.href = new URL('account/', root).href; a.textContent = 'Личный кабинет'; }
    });
    document.dispatchEvent(new CustomEvent('photoguide-auth', { detail: u }));
  }

  function done(title, sub, actions) {
    $('.am-form-view').hidden = true;
    $('.am-tabs').hidden = true;
    $('.am-done').hidden = false;
    $('.am-done-title').textContent = title;
    $('.am-done-sub').textContent = sub;
    $('.am-done-actions').innerHTML = actions;
    $('.am-done-actions').querySelector('a,button')?.focus();
  }

  function submit(e) {
    e.preventDefault();
    const bad = validate(fieldsFor(mode));
    if (bad) { input(bad).focus(); return; }
    const email = input('email').value.trim().toLowerCase();
    const accounts = JSON.parse(localStorage.getItem('photoguide-demo-accounts') || '{}');
    if (mode === 'recover') {
      let time = 59;
      done('Проверьте почту', `Ссылку для нового пароля отправили на ${email}.`,
        `<button type="button" class="am-submit" data-go="login"><span>Вернуться ко входу</span></button><button type="button" class="am-link am-resend" disabled></button>`);
      const r = $('.am-resend');
      const tick = () => { r.disabled = time > 0; r.textContent = time ? `Отправить ещё раз через 0:${String(time).padStart(2, '0')}` : 'Отправить ещё раз'; if (!time) clearInterval(resendTimer); else time--; };
      tick(); resendTimer = setInterval(tick, 1000);
      r.addEventListener('click', () => { time = 59; tick(); clearInterval(resendTimer); resendTimer = setInterval(tick, 1000); });
      return;
    }
    if (mode === 'register' && (accounts[email] || email === 'anna@mail.ru')) {
      setError('email', 'Эта почта уже зарегистрирована. Попробуйте войти');
      input('email').focus(); return;
    }
    const btn = $('.am-submit'); btn.disabled = true; btn.classList.add('loading');
    setTimeout(() => {
      btn.disabled = false; btn.classList.remove('loading');
      const name = mode === 'register' ? input('name').value.trim() : accounts[email] || 'Анна Смирнова';
      if (mode === 'register') { accounts[email] = name; localStorage.setItem('photoguide-demo-accounts', JSON.stringify(accounts)); }
      localStorage.setItem('photoguide-user', JSON.stringify({ name, email }));
      const acc = new URL('account/', root).href;
      if (mode === 'register') done(`${name}, добро пожаловать!`, 'Аккаунт готов. Теперь брифы сохраняются, и к ним можно вернуться в любой момент.',
        `<a class="am-submit" href="${acc}"><span>В личный кабинет</span></a><button type="button" class="am-link" data-stay>Остаться на странице</button>`);
      else done(`Привет, ${name.split(' ')[0]}!`, 'Вы вошли в аккаунт. Брифы и избранное уже на месте.',
        `<a class="am-submit" href="${acc}"><span>В личный кабинет</span></a><button type="button" class="am-link" data-stay>Остаться на странице</button>`);
      $('[data-stay]').addEventListener('click', () => dialog.close());
      applyUser();
    }, 500);
  }

  function open(m = 'login') {
    if (!dialog) build();
    document.querySelector('.mobile-menu-dialog[open]')?.close();
    lastFocus = document.activeElement;
    setMode(m);
    ['name', 'email', 'password'].forEach(n => { input(n).value = ''; });
    input('consent').checked = false;
    input('password').type = 'password';
    refreshIdle();
    document.documentElement.classList.add('am-lock');
    dialog.showModal();
    (m === 'register' ? input('name') : input('email')).focus();
  }
  function close() { dialog.close(); }

  window.openAuthModal = open;

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    let url; try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin || url.pathname !== authPath) return;
    e.preventDefault(); e.stopPropagation();
    open(url.hash === '#register' || url.searchParams.get('mode') === 'register' ? 'register' : 'login');
  }, true);

  const q = new URLSearchParams(location.search).get('auth');
  if (q) addEventListener('load', () => open(q === 'register' ? 'register' : 'login'));
})();
