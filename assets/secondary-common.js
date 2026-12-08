const navigation = [
  ['Каталог', '../catalog/'],
  ['О нас', '../about/'],
  ['Локации', '../locations/'],
  ['Фотографы', '../catalog/photographers.html'],
  ['Контакты', '../contacts/'],
  ['Статьи', '../about/articles.html']
];

function shell(active) {
  const links = navigation.map(([label, path]) => {
    const current = label === active;
    const icon = current
      ? '<img src="../assets/main-catalog-imgIcon.svg" alt="">'
      : '';
    return `<a href="${path}"${current ? ' class="active" aria-current="page"' : ''}>${icon}${label}</a>`;
  }).join('');

  document.querySelector('[data-header]').innerHTML = `
    <header class="header wrap">
      <button type="button" class="mobile-toggle" aria-label="Открыть меню">
        <img src="../assets/home-export/3ba762d0-3b26-4482-835d-f6e9c47137fe.svg" alt="">
      </button>
      <a class="logo" href="../home/" aria-label="На главную">
        <img src="../assets/secondary-logo.svg" width="40" height="40" alt="">
      </a>
      <nav class="nav" aria-label="Основное меню">${links}</nav>
      <div class="auth">
        <a href="../auth/">Вход</a>
        <a class="pill" href="../auth/#register">Регистрация</a>
      </div>
    </header>`;

  document.querySelector('[data-footer]').innerHTML = `
    <footer class="footer-band">
      <div class="wrap">
        <section class="cta">
          <div class="cta-copy">
            <h2>Найдите идею фотосессии, изучите референсы и создайте бриф, который поможет фотографу реализовать задумку</h2>
            <a class="primary" href="../auth/#register">
              Попробовать бесплатно <img src="../assets/main-home7-imgArrowIcon.svg" alt="">
            </a>
          </div>
          <div class="figma-cta-art">${figmaCtaArt}</div>
        </section>
        <div class="bottom">
          <nav aria-label="Меню в подвале">${navigation.map(([label, path]) => `<a href="${path}">${label}</a>`).join('')}</nav>
          <a class="logo" href="../home/" aria-label="На главную">
            <img src="../assets/main-catalog-imgProperty1Light.svg" width="40" height="40" alt="">
          </a>
          <div class="footer-legal">
            <a href="../about/privacy.html">Политика конфиденциальности</a>
            <span>© Все права защищены, 2026</span>
          </div>
        </div>
      </div>
    </footer>`;
}

function lightbox() {
  const box = document.querySelector('.lightbox');
  if (!box) return;
  document.querySelectorAll('[data-lightbox]').forEach(image => {
    image.onclick = () => {
      box.querySelector('img').src = image.src;
      box.classList.add('open');
    };
  });
  box.onclick = () => box.classList.remove('open');
}
