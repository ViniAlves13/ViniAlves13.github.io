(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    themeToggle.textContent = dark ? 'Tema claro' : 'Tema escuro';
    themeToggle.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
    themeColor.content = dark ? '#171c19' : '#f6f5f1';
  }
  syncTheme();
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Theme still works for this visit. */ }
    syncTheme();
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');
  const mobile = window.matchMedia('(max-width: 760px)');
  function closeMenu() {
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  document.querySelector('header').classList.add('menu-ready');
  menuToggle.hidden = !mobile.matches;
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
  mobile.addEventListener('change', () => {
    menuToggle.hidden = !mobile.matches;
    closeMenu();
  });

  const cards = [...document.querySelectorAll('#project-grid .card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#project-search');
  const count = document.querySelector('#project-count');
  const empty = document.querySelector('#empty-state');
  let selected = 'all';
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchable = new Map(cards.map((card) => [card, normalize(card.querySelector('.project-body').textContent)]));
  function updateProjects() {
    const query = normalize(search.value.trim());
    let visible = 0;
    cards.forEach((card) => {
      const matches = (selected === 'all' || card.dataset.categories.split(' ').includes(selected))
        && searchable.get(card).includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    count.textContent = `${visible} ${visible === 1 ? 'projeto encontrado' : 'projetos encontrados'}`;
    empty.hidden = visible > 0;
  }
  filters.forEach((button) => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    updateProjects();
  }));
  search.addEventListener('input', updateProjects);
  document.querySelector('.project-tools').hidden = false;
  count.hidden = false;
  updateProjects();

  // Highlight the last section whose heading has passed the upper reading area.
  const links = [...navigation.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('main > section[id]')];
  let scheduled = false;
  function updateNavigation() {
    const current = sections.filter((section) => section.getBoundingClientRect().top <= 160).at(-1);
    links.forEach((link) => {
      if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
