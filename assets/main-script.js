const searchPage = document.querySelector('[data-search-page]');

if (searchPage) {
  const input = searchPage.querySelector('input[type="search"]');
  const results = searchPage.querySelector('.cards');
  const cards = [...results.querySelectorAll('.card[data-tags]')];
  const chips = [...searchPage.querySelectorAll('.chip:not(.reset-search)')];
  const empty = searchPage.querySelector('.empty');
  const emptyHeading = empty.querySelector('h2, strong');
  const skeleton = document.createElement('div');
  skeleton.className = 'skeleton-grid hidden';
  skeleton.setAttribute('aria-label', 'Загрузка результатов');
  skeleton.innerHTML = '<div></div>'.repeat(8);
  results.after(skeleton);

  const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
  const tags = { парки: 'парк', семьи: 'семья', свадебное: 'love story' };
  let timer;

  function filter(animate = false) {
    clearTimeout(timer);
    const query = normalize(input.value);
    const terms = query.split(/\s+/).map(term => tags[term] ?? term);
    const matches = cards.filter(card => {
      const index = normalize(card.dataset.tags + ' ' + card.innerText);
      return terms.every(term => index.includes(term)) || index.includes(tags[query] ?? query);
    });

    for (const chip of chips) {
      const selected = normalize(chip.textContent) === query;
      chip.classList.toggle('active', selected);
      chip.setAttribute('aria-pressed', selected);
    }

    function showResults() {
      cards.forEach(card => card.classList.toggle('hidden', !matches.includes(card)));
      if (emptyHeading && !matches.length) emptyHeading.textContent = `По запросу «${input.value.trim()}» ничего не нашлось`;
      empty.classList.toggle('hidden', Boolean(matches.length));
      results.classList.remove('hidden');
      results.setAttribute('aria-busy', 'false');
      skeleton.classList.add('hidden');
    }

    if (!animate) return showResults();
    results.classList.add('hidden');
    results.setAttribute('aria-busy', 'true');
    skeleton.classList.remove('hidden');
    timer = setTimeout(showResults, 220);
  }

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  filter();
  input.addEventListener('input', () => filter(true));
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const value = chip.textContent.trim();
      input.value = normalize(input.value) === normalize(value) ? '' : value;
      filter(true);
    });
  });
  searchPage.querySelector('.reset-search').addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  searchPage.querySelector('.search-icon').addEventListener('click', () => {
    filter(true);
    input.focus();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') filter(true);
  });
}

const questions = [...document.querySelectorAll('.faq-item')];
questions.forEach(question => {
  question.name = 'faq';
  question.addEventListener('toggle', () => {
    if (question.open) questions.filter(other => other !== question).forEach(other => { other.open = false; });
  });
});

(function () {
  const id = decodeURIComponent(location.hash.slice(1));
  const card = id && document.getElementById(id);
  if (!card || !card.classList.contains('card')) return;
  card.classList.remove('hidden');
  setTimeout(() => {
    card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    card.classList.add('flash');
    setTimeout(() => card.classList.remove('flash'), 2000);
  }, 100);
})();
