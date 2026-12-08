(() => {
  'use strict';

  shell('Каталог');

  const photoGroups = {
    refs: [
      ['Праздничная семейная фотосессия', 'olga/semeynye-s-emki-4.jpg', 'Ольга Шевцова', ['Семейная', 'Праздник', 'Праздничная', 'В помещении', 'Зима'], [['Сезон', 'Зима'], ['Кол-во людей', '3-4'], ['Одежда', 'Праздничная'], ['Состав семьи', 'Муж и жена']]],
      ['Уютная фотосессия на зимней прогулке', 'olga/semeynye-s-emki-3.jpg', 'Ольга Шевцова', ['Семейная', 'На улице', 'Зима', 'Повседневная'], [['Сезон', 'Зима'], ['Кол-во людей', '3-4'], ['Одежда', 'Праздничная'], ['Состав семьи', 'Муж и жена']]],
      ['Тёплый семейный вечер', 'olga/semeynye-s-emki-5.jpg', 'Ольга Шевцова', ['Семейная', 'В помещении', 'Повседневная'], [['Сезон', 'Зима'], ['Кол-во людей', '3-4'], ['Одежда', 'Праздничная'], ['Состав семьи', 'Муж и жена']]],
      ['Портретная съёмка', 'main-catalog-imgImage3.jpg', '', ['Персональная', 'Портрет', 'Для себя'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Love Story', 'olga/utro-nevesty-1.jpg', '', ['Love Story', 'На улице', 'Лето'], [['Сезон', 'Лето'], ['Кол-во людей', '2']]],
      ['Новогодняя семья у ёлки', 'brief-refs/fam-1.jpg', 'Ольга Шевцова', ['Семейная','Праздник','Праздничная','В помещении','Зима'], [['Сезон', 'Зима'], ['Кол-во людей', '3-4']]],
      ['Прогулка среди коттеджей', 'olga/reportazh-4.jpg', 'Ольга Шевцова', ['Архитектура','На улице','Повседневная'], [['Сезон', 'Осень'], ['Кол-во людей', '2']]],
      ['Пара на фоне современного дома', 'olga/love-story-6.jpg', 'Ольга Шевцова', ['Архитектура','На улице','Повседневная'], [['Сезон', 'Осень'], ['Кол-во людей', '2']]],
      ['Свадебный портрет у здания', 'olga/svadebnyy-s-emki-6.jpg', 'Ольга Шевцова', ['Архитектура','На улице','Праздничная','Праздник'], [['Сезон', 'Лето'], ['Кол-во людей', '2']]],
      ['Пара у старинного фасада', 'brief-refs/arch-4.jpg', 'Ольга Шевцова', ['Архитектура','На улице','Праздничная','Праздник'], [['Сезон', 'Лето'], ['Кол-во людей', '2']]],
      ['Свет храма', 'olga/tainstvo-krescheniya-5.jpg', 'Ольга Шевцова', ['Венчание','В помещении','Праздник','Праздничная'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Иконостас и свечи', 'brief-refs/ven-2.jpg', 'Ольга Шевцова', ['Венчание','В помещении','Праздник','Праздничная'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Детали таинства', 'olga/tainstvo-krescheniya-2.jpg', 'Ольга Шевцова', ['Венчание','В помещении','Праздник','Праздничная'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Нежный образ в белом', 'brief-refs/gen-1.jpg', 'Ольга Шевцова', ['Гендер-пати','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Ожидание чуда', 'olga/personalnye-s-emki-1.jpg', 'Ольга Шевцова', ['Гендер-пати','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Светлая студия с цветами', 'olga/utro-nevesty-6.jpg', 'Ольга Шевцова', ['Гендер-пати','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Объятия на прогулке', 'olga/svadebnyy-s-emki-2.jpg', 'Ольга Шевцова', ['Love Story','На улице','Повседневная','Для себя'], [['Сезон', 'Осень'], ['Кол-во людей', '2']]],
      ['Пара в городе', 'brief-refs/love-2.jpg', 'Ольга Шевцова', ['Love Story','На улице','Повседневная','Для себя'], [['Сезон', 'Осень'], ['Кол-во людей', '2']]],
      ['Тёплые эмоции вдвоём', 'olga/reportazh-5.jpg', 'Ольга Шевцова', ['Love Story','На улице','Повседневная','Для себя'], [['Сезон', 'Осень'], ['Кол-во людей', '2']]],
      ['Студийный портрет с цветами', 'olga/kontent-s-emki-3.jpg', 'Ольга Шевцова', ['Персональная','Портрет','Для себя','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Образ в шляпе в кафе', 'olga/personalnye-s-emki-6.jpg', 'Ольга Шевцова', ['Персональная','Портрет','Для себя','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Портрет среди зелени', 'olga/svadebnyy-s-emki-1.jpg', 'Ольга Шевцова', ['Персональная','Портрет','Для себя','На улице','Лето'], [['Сезон', 'Лето'], ['Кол-во людей', '1']]],
      ['Невеста с букетом', 'brief-refs/wed-1.jpg', 'Ольга Шевцова', ['Свадебная','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Утро невесты', 'olga/utro-nevesty-2.jpg', 'Ольга Шевцова', ['Свадебная','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Нежность молодожёнов', 'olga/svadebnyy-s-emki-3.jpg', 'Ольга Шевцова', ['Свадебная','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Первый взгляд', 'olga/svadebnyy-s-emki-4.jpg', 'Ольга Шевцова', ['Свадебная','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Малыш на руках крёстной', 'olga/tainstvo-krescheniya-6.jpg', 'Ольга Шевцова', ['Крестины','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '3-4']]],
      ['Семья в храме', 'brief-refs/bap-2.jpg', 'Ольга Шевцова', ['Крестины','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '3-4']]],
      ['Таинство крещения', 'olga/tainstvo-krescheniya-4.jpg', 'Ольга Шевцова', ['Крестины','Праздник','Праздничная','В помещении'], [['Сезон', 'Любой'], ['Кол-во людей', '3-4']]],
      ['Беременность в белом', 'brief-refs/preg-1.jpg', 'Ольга Шевцова', ['Беременность','Для себя','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Мягкий свет и уют', 'brief-refs/preg-2.jpg', 'Ольга Шевцова', ['Беременность','Для себя','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Спокойное ожидание', 'brief-refs/preg-3.jpg', 'Ольга Шевцова', ['Беременность','Для себя','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '1']]],
      ['Мама и малыш', 'olga/semeynye-s-emki-2.jpg', 'Ольга Шевцова', ['Детская','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Детские улыбки', 'brief-refs/kid-2.jpg', 'Ольга Шевцова', ['Детская','В помещении','Повседневная'], [['Сезон', 'Любой'], ['Кол-во людей', '2']]],
      ['Малыш у ёлки', 'olga/tantsy-i-gimnastika-4.jpg', 'Ольга Шевцова', ['Детская','Праздник','Праздничная','В помещении','Зима'], [['Сезон', 'Зима'], ['Кол-во людей', '1']]],
      ['Маленький модник', 'olga/tantsy-i-gimnastika-2.jpg', 'Ольга Шевцова', ['Детская','В помещении','Праздничная','Зима'], [['Сезон', 'Зима'], ['Кол-во людей', '1']]]
    ],
    locations: [
      ['Парк Победы', 'main-locations-imgImage1.jpg', 'Живописный парк с аллеями, зеленью и видом на реку', null, [['Сезон', 'Зима'], ['Одежда', 'Праздничная']]],
      ['Фотостудия Aist_Studio', 'main-home4-imgImage3.jpg', 'Светлая студия с нейтральным интерьером, удобно снимать всей семьёй.', null, [['Сезон', 'Зима'], ['Подходит для', 'детей']]],
      ['Фотостудия VENERA', 'main-home4-imgImage1.jpg', 'Просторная студия с большими окнами и мягким дневным светом.', null, [['Сезон', 'Зима'], ['Одежда', 'Праздничная']]],
      ['Ботанический сад', 'main-home4-imgImage2.jpg', 'Зелень, цветы и мягкий свет даже зимой', null, [['Сезон', 'Любой'], ['Одежда', 'Повседневная']]]
    ],
    pros: [
      ['Алина Воронцова', 'secondary-brief-imgImage.jpg', 'Снимаю тёплые семейные кадры и живые эмоции ❤️', null, [['Опыт работы', '3 года']]],
      ['Ольга Шевцова', 'secondary-brief-imgImage9.jpg', '📷 Снимаю нежные портреты и семейные истории в светлой атмосфере', null, [['Опыт работы', '5 лет']], true],
      ['Дмитрий Ланской', 'secondary-brief-imgImage10.jpg', 'Работаю с естественным светом, делаю спокойные по стилю фотографии 🙌', null, [['Опыт работы', '2 года']]],
      ['Елизавета Князева', 'brief-knyazeva.jpg', 'Снимаю детей и семьи в студии и на природе', null, [['Опыт работы', '10 лет']]],
      ['Антон Архипов', 'brief-arkhipov.jpg', 'Люблю городские прогулки и репортаж', null, [['Опыт работы', '5 лет']]],
      ['София Бельская', 'brief-belskaya.jpg', 'Снимаю love story и портреты у воды', null, [['Опыт работы', '6 лет']]],
      ['Анна Соколова', 'secondary-photographer-imgPhoto.jpg', 'Снимаю живые семейные истории без постановки', null, [['Опыт работы', '7 лет']]]
    ]
  };
  const proIds = { 'Анна Соколова': 'anna-sokolova', 'Ольга Шевцова': 'olga-shevtsova', 'Алина Воронцова': 'alina-vorontsova',
    'Дмитрий Ланской': 'dmitry-lanskoy', 'Елизавета Князева': 'elizaveta-knyazeva', 'Антон Архипов': 'anton-arkhipov', 'София Бельская': 'sofia-belskaya' };
  const locIds = { 'Лофт «Луна»': 'luna', 'Беседка у реки': 'besedka', 'Розовая студия': 'rozovaya', 'Набережная': 'naberezhnaya',
    'Белая студия': 'belaya', 'Парк «Берега»': 'berega', 'Мастерская': 'masterskaya', 'Лесная изба': 'izba', 'Парк Победы': 'park-pobedy',
    'Фотостудия VENERA': 'venera', 'Ботанический сад': 'botsad', 'Фотостудия Aist_Studio': 'aist' };
  const proHref = name => '../photographer/?id=' + (proIds[name] || 'anna-sokolova');
  const expanded = new Set();

  const query = new URLSearchParams(location.search);
  const draftKey = 'photoguide-active-brief';
  const collectionKey = 'photoguide-briefs';
  const form = document.querySelector('#brief-form');
  const editor = document.querySelector('#brief-editor');
  const result = document.querySelector('#result');
  const selects = { refs: new Set(), locations: new Set(), pros: new Set() };
  const details = document.querySelector('#details');
  const people = document.querySelector('#people');
  const peopleMin = document.querySelector('#people-min');
  const peopleText = () => peopleMin.value === people.value ? people.value : peopleMin.value + '-' + people.value;
  function syncPeople(changed) {
    if (+peopleMin.value > +people.value) {
      if (changed === peopleMin) people.value = peopleMin.value; else peopleMin.value = people.value;
    }
    document.querySelector('#people-value').textContent = peopleText();
    const pct = input => ((input.value - input.min) / (input.max - input.min)) * 100;
    const range = peopleMin.closest('.people') || peopleMin.parentElement;
    range.style.setProperty('--lo', pct(peopleMin) + '%');
    range.style.setProperty('--hi', pct(people) + '%');
    range.style.setProperty('--lo-n', pct(peopleMin) / 100);
    range.style.setProperty('--hi-n', pct(people) / 100);
    range.dataset.lo = peopleMin.value;
    range.dataset.hi = people.value;
  }
  function setPeople(value) {
    const nums = String(value || '').match(/\d+/g) || [];
    peopleMin.value = nums.length > 1 ? nums[0] : peopleMin.defaultValue;
    people.value = nums.length ? nums.at(-1) : people.defaultValue;
    syncPeople();
  }
  const filterInputs = [...form.querySelectorAll('.filters input')];

  function readLocal(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  const signedInUser = readLocal('photoguide-user', null);
  const briefFromAccount = readLocal(collectionKey, []).find(
    brief => brief.id === query.get('id') && brief.owner === signedInUser?.email
  );
  function readSharedBrief() {
    try {
      const shared = JSON.parse(query.get('shared'));
      if (!shared || typeof shared.category !== 'string' || typeof shared.details !== 'string'
        || !Array.isArray(shared.filters) || !shared.selections) return null;
      const groups = Object.keys(selects);
      if (!groups.every(group => Array.isArray(shared.selections[group])
        && shared.selections[group].every(value => typeof value === 'string'))) return null;
      return shared;
    } catch {
      return null;
    }
  }

  const sharedBrief = readSharedBrief();
  const activeDraft = readLocal(draftKey, null);
  const selectedBrief = briefFromAccount && query.get('state') === 'ready' && activeDraft?.id === briefFromAccount.id
    ? activeDraft
    : briefFromAccount;
  const previous = sharedBrief || selectedBrief || (query.has('category') || query.has('location') || query.has('photographer') || query.has('new')
    ? null
    : readLocal(draftKey, null));

  function selectCategory(category) {
    if (!category) return;
    const options = [...form.querySelectorAll('[name="category"]')];
    let matching = options.find(input => input.value.toLowerCase() === category.toLowerCase());
    if (!matching) {
      const label = document.createElement('label');
      matching = document.createElement('input');
      matching.type = 'radio';
      matching.name = 'category';
      matching.value = category;
      label.append(matching, ' ' + category);
      options.at(-1).parentElement.after(label);
    }
    matching.checked = true;
  }

  selectCategory(query.get('category') || previous?.category);
  if (previous) {
    for (const [group, names] of Object.entries(previous.selections || {})) {
      if (selects[group]) selects[group] = new Set(names);
    }
    details.value = previous.details || '';
    setPeople(previous.people);
    const filterValues = new Set(previous.filters || []);
    filterInputs.filter(input => input.type === 'checkbox').forEach(input => {
      input.checked = filterValues.has(input.parentElement.textContent.trim());
    });
  }

  const rawLocation = query.get('location');
  const entryLocation = Object.keys(locIds).find(name => locIds[name] === rawLocation) || rawLocation;
  const requestedPhoto = query.get('photo');
  const externalLocation = entryLocation && /^main-locations-imgImage\d*\.(?:png|jpg)$/.test(requestedPhoto || '')
    ? [entryLocation, requestedPhoto]
    : previous?.externalLocation;
  if (Array.isArray(externalLocation) && typeof externalLocation[0] === 'string'
    && /^main-locations-imgImage\d*\.(?:png|jpg)$/.test(externalLocation[1])
    && !photoGroups.locations.some(([name]) => name === externalLocation[0])) {
    const extInfo = {
      'Лофт «Луна»': ['Светлый лофт с панорамными окнами и большой луной на стене.', [['Сезон', 'Любой'], ['Подходит для', 'пары']]],
      'Беседка у реки': ['Белая ротонда на берегу, зелень и тихая вода рядом.', [['Сезон', 'Лето'], ['Одежда', 'Повседневная']]],
      'Розовая студия': ['Мягкий розовый зал с аркой и пушистым декором.', [['Сезон', 'Любой'], ['Подходит для', 'детей']]],
      'Набережная': ['Деревянный настил вдоль реки и много неба в кадре.', [['Сезон', 'Лето'], ['Одежда', 'Повседневная']]],
      'Белая студия': ['Чистый белый зал с аркой и ровным дневным светом.', [['Сезон', 'Любой'], ['Одежда', 'Праздничная']]],
      'Парк «Берега»': ['Яркие деревянные арки на фоне синего неба.', [['Сезон', 'Лето'], ['Подходит для', 'семьи']]],
      'Мастерская': ['Тёплое дерево, жёлтое кресло и гирлянда из лампочек.', [['Сезон', 'Любой'], ['Одежда', 'Повседневная']]],
      'Лесная изба': ['Сено, ветки и свечи для сказочной атмосферы.', [['Сезон', 'Зима'], ['Подходит для', 'детей']]]
    }[externalLocation[0]] || ['', [['Сезон', 'Любой']]];
    photoGroups.locations.unshift([externalLocation[0], externalLocation[1], extInfo[0], null, extInfo[1]]);
  }
  const entryPro = query.get('photographer');
  const entryProName = Object.keys(proIds).find(name => proIds[name] === entryPro);
  if (entryProName && photoGroups.pros.some(([name]) => name === entryProName)) selects.pros = new Set([entryProName]);
  const plan = query.get('plan');
  if (plan) details.value = details.value || ('Тариф: ' + plan + '. ');
  if (entryLocation && photoGroups.locations.some(([name]) => name === entryLocation)) {
    selects.locations = new Set([entryLocation]);
  }

  function collect() {
    return {
      id: briefFromAccount?.id || (!sharedBrief && previous?.id) || currentId,
      category: form.elements.category.value,
      people: peopleText(),
      details: details.value.trim(),
      cover: photoGroups.refs.find(([name]) => selects.refs.has(name))?.[1],
      externalLocation,
      filters: filterInputs.filter(input => input.type === 'checkbox' && input.checked)
        .map(input => input.parentElement.textContent.trim()),
      selections: Object.fromEntries(Object.entries(selects).map(([group, values]) => [group, [...values]]))
    };
  }

  const currentId = crypto.randomUUID?.() || Date.now().toString(36);
  function saveDraft() {
    const brief = collect();
    localStorage.setItem(draftKey, JSON.stringify(brief));
    return brief;
  }

  const tagVocab = new Set(photoGroups.refs.flatMap(entry => entry[3] || []));
  const categoryNames = new Set([...form.querySelectorAll('[name="category"]')].map(input => input.value.toLowerCase()));
  function matchesFilters(entry) {
    const tags = (entry[3] || []).map(tag => tag.toLowerCase());
    const category = (form.elements.category.value || '').toLowerCase();
    if (category && !tags.includes(category)) return false;
    return filterInputs.filter(input => input.type === 'checkbox' && input.checked)
      .map(input => input.parentElement.textContent.trim())
      .filter(word => tagVocab.has(word) && !categoryNames.has(word.toLowerCase()))
      .every(word => tags.includes(word.toLowerCase()));
  }
  function resetFilters() {
    filterInputs.filter(input => input.type === 'checkbox').forEach(input => { input.checked = false; });
    const first = form.querySelector('[name="category"]');
    if (first) first.checked = true;
    renderSelections();
    saveDraft();
  }

  function renderSelections() {
    let total = 0;
    Object.entries(photoGroups).forEach(([group, entries]) => {
      const grid = document.getElementById(group);
      grid.replaceChildren();
      const pool = group === 'refs' ? entries.filter(entry => matchesFilters(entry) || selects.refs.has(entry[0])) : entries;
      const displayed = expanded.has(group) ? pool : pool.filter(([name], index) => index < 3 || selects[group].has(name));
      if (!pool.length) {
        const empty = document.createElement('div');
        empty.className = 'choices-empty';
        const text = document.createElement('p');
        text.textContent = 'Под эти фильтры пока нет референсов. Попробуйте другую категорию или сбросьте фильтры.';
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'pill';
        reset.textContent = 'Сбросить фильтры';
        reset.onclick = resetFilters;
        empty.append(text, reset);
        grid.append(empty);
      }
      for (const [name, photo, description, , pills, recommended] of displayed) {
        const card = document.createElement('div');
        card.className = 'choice' + (recommended ? ' recommended' : '');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice-button';
        const selected = selects[group].has(name);
        button.setAttribute('aria-pressed', String(selected));
        button.setAttribute('aria-label', name);
        card.classList.toggle('selected', selected);
        const frame = document.createElement('span');
        frame.className = 'choice-photo';
        const image = new Image();
        image.src = '../assets/' + photo;
        image.alt = '';
        image.loading = 'lazy';
        const check = document.createElement('span');
        check.className = 'choice-check';
        frame.append(image, check);
        const title = document.createElement('strong');
        title.textContent = name;
        button.append(frame, title);
        if (description) {
          const info = document.createElement('span');
          info.className = 'choice-description';
          if (group === 'refs') {
            const who = document.createElement('b');
            who.textContent = description;
            info.append('Автор: ', who);
          } else info.textContent = description;
          button.append(info);
        }
        card.append(button);
        const href = group === 'pros' ? proHref(name) : group === 'locations' && locIds[name] ? '../locations/#' + locIds[name] : '';
        const arrow = document.createElement(href ? 'a' : 'span');
        arrow.className = 'choice-arrow';
        if (href) { arrow.href = href; arrow.setAttribute('aria-label', 'Подробнее: ' + name); } else arrow.setAttribute('aria-hidden', 'true');
        card.append(arrow);
        if (recommended) {
          const badge = document.createElement('span');
          badge.className = 'choice-badge';
          badge.textContent = 'Рекомендуемый';
          card.append(badge);
        }
        if (pills && pills.length) {
          const tags = document.createElement('div');
          tags.className = 'choice-tags';
          for (const [key, value] of pills) {
            const tag = document.createElement('span');
            const v = document.createElement('b');
            v.textContent = value;
            tag.append(key + ': ', v);
            tags.append(tag);
          }
          card.append(tags);
        }
        button.onclick = () => {
          if (selects[group].has(name)) {
            selects[group].delete(name);
          } else {
            if (group !== 'refs') selects[group].clear();
            selects[group].add(name);
          }
          document.querySelector('#selection-error').hidden = true;
          renderSelections();
          grid.querySelectorAll('.choice-button')[displayed.findIndex(([title]) => title === name)]?.focus();
          saveDraft();
        };
        grid.append(card);
      }
      total += selects[group].size;
      const more = document.querySelector('[data-expand="' + group + '"]');
      more.textContent = expanded.has(group) ? 'Свернуть' : 'Показать ещё';
      more.setAttribute('aria-expanded', String(expanded.has(group)));
      more.hidden = pool.length <= 3;
    });
    document.querySelector('#count').textContent = total;
    const top = document.querySelector('#count-top');
    if (top) top.textContent = total;
    syncPeople();
  }

  function makeSummary(brief) {
    return [
      'Бриф фотосессии', 'Категория: ' + brief.category, 'Участников: ' + brief.people,
      'Референсы: ' + (brief.selections.refs.join(', ') || 'не выбраны'),
      'Локация: ' + (brief.selections.locations.join(', ') || 'не выбрана'),
      'Фотограф: ' + (brief.selections.pros.join(', ') || 'не выбран'),
      'Параметры: ' + (brief.filters.join(', ') || 'не указаны'),
      'Детали: ' + (brief.details || 'не указаны')
    ].join('\n');
  }

  function makePhotoLink(name, photo, href, note) {
    const link = document.createElement('a');
    link.href = href;
    const image = new Image();
    image.src = '../assets/' + photo;
    image.alt = '';
    const caption = document.createElement('strong');
    caption.textContent = name;
    link.append(image, caption);
    if (note) {
      const text = document.createElement('span');
      text.textContent = note;
      link.append(text);
    }
    return link;
  }

  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Буфер обмена недоступен');
    }
  }

  function showResult() {
    const brief = collect();
    const alternate = query.get('variant') === 'b';
    editor.hidden = true;
    result.hidden = false;
    document.title = 'Готовый бриф · Фотогид';
    document.querySelector('#brief-name').textContent = brief.category + ' фотосессия';
    document.querySelector('#result-count').textContent = Object.values(brief.selections)
      .reduce((total, items) => total + items.length, 0);
    const edit = new URL(location.href);
    edit.searchParams.delete('state');
    edit.searchParams.delete('variant');
    const editLink = document.querySelector('#edit');
    if (editLink) editLink.href = edit.href;
    const variant = new URL(location.href);
    if (alternate) variant.searchParams.delete('variant');
    else variant.searchParams.set('variant', 'b');
    const variantLink = document.querySelector('#variant-link');
    if (variantLink) {
      variantLink.textContent = alternate ? 'Основной вид' : 'Вариант B';
      variantLink.href = variant.href;
    }
    const descriptions = {
      'семейная': 'Съёмка членов семьи, направленная на сохранение в памяти тёплых взаимоотношений, эмоций и совместных моментов, сочетающая постановочные и живые кадры.',
      'love story': 'Съёмка пары о её истории и чувствах: прогулки, объятия, взгляды и живые моменты вдвоём.',
      'детская': 'Лёгкая съёмка детей в игре и общении, чтобы сохранить их характер и искренние эмоции.',
      'беременность': 'Нежная съёмка ожидания малыша, одной или вместе с партнёром.',
      'свадебная': 'Съёмка свадебного дня: от сборов и церемонии до вечера с близкими.',
      'персональная': 'Портретная съёмка для себя: образ, характер и настроение одного человека.',
      'праздничная': 'Съёмка праздника и гостей: тосты, подарки, танцы и живые эмоции.',
      'репортажная': 'Репортаж с события: всё как было, без постановки.',
      'крещение': 'Спокойная съёмка таинства и семьи в этот важный день.',
      'свадебное утро': 'Съёмка сборов невесты: образ, детали и волнение перед главным днём.'
    };
    document.querySelector('#brief-desc').textContent = descriptions[brief.category.toLowerCase()]
      || 'Фотосессия по вашим референсам, локации и фотографу.';
    document.querySelector('#brief-summary').textContent = brief.details || 'Дополнительные пожелания не добавлены';
    const photographer = document.querySelector('#chosen-photographer');
    photographer.textContent = brief.selections.pros[0] || 'Выбрать фотографа';
    photographer.href = brief.selections.pros.length ? proHref(brief.selections.pros[0]) : edit.href;
    const groupOf = label => label.closest('details')?.querySelector('summary')?.textContent.trim();
    const tags = filterInputs.filter(input => input.type === 'checkbox' && input.checked && groupOf(input))
      .map(input => [groupOf(input), input.parentElement.textContent.trim()]);
    const grouped = new Map();
    tags.forEach(([key, value]) => grouped.set(key, [...(grouped.get(key) || []), value]));
    const season = grouped.get('Сезон');
    grouped.delete('Сезон');
    const facts = [...(season ? ['Сезон: ' + season.join(', ')] : []), 'Кол-во людей: ' + brief.people,
      ...[...grouped].map(([key, values]) => key + ': ' + values.join(', '))];
    document.querySelector('#result-filters').replaceChildren(...facts.map(fact => {
      const item = document.createElement('li');
      item.textContent = fact;
      return item;
    }));
    const notes = { refs: () => 'Мягкий свет, тёплая атмосфера и живые эмоции в кадре.',
      locations: (name, entry) => name === 'Фотостудия Aist_Studio'
        ? 'Светлая фотостудия с большими окнами, нейтральными интерьерами и мягким естественным светом' : entry[2] };
    document.querySelector('#result-photos').replaceChildren(...['refs', 'locations'].flatMap(
      group => photoGroups[group].filter(([name]) => selects[group].has(name)).map(entry => {
        const [name, photo] = entry;
        return makePhotoLink(name, photo, group === 'locations' && locIds[name] ? '../locations/#' + locIds[name] : edit.href, notes[group](name, entry));
      })
    ));

    const alternative = document.querySelector('#alternate-content');
    alternative.hidden = !alternate;
    if (alternate) {
      document.querySelector('#alternate-photographers').replaceChildren(...photoGroups.pros
        .slice(3)
        .filter(([name]) => !selects.pros.has(name))
        .map(([name, photo]) => makePhotoLink(name, photo, proHref(name))));
      document.querySelector('#alternate-locations').replaceChildren(...photoGroups.locations
        .filter(([name]) => ['Фотостудия VENERA', 'Ботанический сад'].includes(name))
        .map(([name, photo]) => makePhotoLink(name, photo, edit.href)));
    }
    const shareable = { ...brief };
    delete shareable.id;
    const share = new URL(location.href);
    share.search = new URLSearchParams({ state: 'ready', shared: JSON.stringify(shareable) });
    if (alternate) share.searchParams.set('variant', 'b');
    document.querySelector('#share-link').textContent = share.href;
    const copyStatus = document.querySelector('#copy-status');
    for (const [selector, value] of [['#copy-link', share.href], ['#copy-text', makeSummary(brief)]]) {
      document.querySelector(selector).onclick = async () => {
        try {
          await copy(value);
          copyStatus.textContent = 'Скопировано';
        } catch {
          copyStatus.textContent = 'Не удалось скопировать. Выделите текст или ссылку вручную.';
        }
      };
    }
    const downloadButton = document.querySelector('#download');
    if (downloadButton) downloadButton.onclick = () => {
      const url = URL.createObjectURL(new Blob([makeSummary(brief)], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Фотогид-бриф.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    function persistBrief() {
      const items = readLocal(collectionKey, []);
      const entry = { ...brief, owner: signedInUser.email, updated: Date.now(), status: 'draft' };
      localStorage.setItem(collectionKey, JSON.stringify([entry, ...items.filter(item => item.id !== entry.id)]));
      sessionStorage.removeItem('photoguide-pending-brief');
      location.href = '../account/';
    }

    const saveButton = document.querySelector('#save');
    if (saveButton) saveButton.onclick = () => {
      saveDraft();
      if (signedInUser) {
        persistBrief();
        return;
      }
      sessionStorage.setItem('photoguide-pending-brief', brief.id);
      const back = new URL(location.href);
      back.searchParams.set('save', '1');
      history.replaceState(null, '', back);
      if (window.openAuthModal) window.openAuthModal('register');
    };
    if (signedInUser && query.get('save') === '1' && sessionStorage.getItem('photoguide-pending-brief') === brief.id) {
      persistBrief();
    }
  }

  document.querySelectorAll('[data-expand]').forEach(button => button.onclick = () => {
    const group = button.dataset.expand;
    if (expanded.has(group)) expanded.delete(group);
    else expanded.add(group);
    renderSelections();
  });

  form.addEventListener('input', event => {
    syncPeople(event.target);
    renderSelections();
    saveDraft();
  });
  document.querySelector('#reset').onclick = () => {
    HTMLFormElement.prototype.reset.call(form);
    for (const choices of Object.values(selects)) choices.clear();
    document.querySelector('#selection-error').hidden = true;
    renderSelections();
    saveDraft();
  };
  form.onsubmit = event => {
    event.preventDefault();
    if (!selects.refs.size) {
      const error = document.querySelector('#selection-error');
      error.hidden = false;
      error.focus();
      return;
    }
    saveDraft();
    const next = new URLSearchParams({ state: 'ready' });
    if (briefFromAccount) next.set('id', briefFromAccount.id);
    location.href = '?' + next;
  };
  renderSelections();
  if (query.get('state') === 'ready') showResult();
})();
