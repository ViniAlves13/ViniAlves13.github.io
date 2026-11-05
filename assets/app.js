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
  const mobile = window.matchMedia('(max-width: 1050px)');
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
    if (open) animateElement(navigation, [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' });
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

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const activeAnimations = new Set();
  function animateElement(element, keyframes, options) {
    if (motionPreference.matches || !element.animate) return;
    const animation = element.animate(keyframes, options);
    activeAnimations.add(animation);
    const release = () => activeAnimations.delete(animation);
    animation.addEventListener('finish', release, { once: true });
    animation.addEventListener('cancel', release, { once: true });
  }
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) activeAnimations.forEach((animation) => animation.cancel());
  });
  const entranceFrames = [
    { opacity: 0, transform: 'translateY(24px)' },
    { opacity: 1, transform: 'translateY(0)' },
  ];
  const entranceOptions = { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' };
  document.querySelectorAll('.hero > *').forEach((element, index) => {
    animateElement(element, entranceFrames, { ...entranceOptions, delay: index * 100, fill: 'backwards' });
  });
  // Content stays visible by default, including with JS disabled or unsupported APIs.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateElement(entry.target, entranceFrames, entranceOptions);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('main > section:not(.hero) > .eyebrow, .section-title, .section-subtitle, .about-box, .appsec-card, .card, .skills-list, .education-card, .experience-card, .course-card').forEach((element) => observer.observe(element));
  }

  const cards = [...document.querySelectorAll('#project-grid .card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#project-search');
  const count = document.querySelector('#project-count');
  const empty = document.querySelector('#empty-state');
  let selected = 'all';
  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchable = new Map(cards.map((card) => [card, normalize(card.querySelector('.project-body').textContent)]));
  function updateProjects(animate = false) {
    const query = normalize(search.value.trim());
    let visible = 0;
    cards.forEach((card) => {
      const matches = (selected === 'all' || card.dataset.categories.split(' ').includes(selected))
        && searchable.get(card).includes(query);
      // Cancel earlier entrance animations before applying a new filter.
      card.getAnimations?.().forEach((animation) => animation.cancel());
      card.hidden = !matches;
      if (matches) {
        if (animate) animateElement(card, [
          { opacity: 0.35, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 320, easing: 'ease-out' });
        visible += 1;
      }
    });
    count.textContent = `${visible} ${visible === 1 ? 'projeto encontrado' : 'projetos encontrados'}`;
    empty.hidden = visible > 0;
  }
  filters.forEach((button) => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    updateProjects(true);
  }));
  search.addEventListener('input', () => updateProjects());
  document.querySelector('.project-tools').hidden = false;
  count.hidden = false;
  updateProjects();

  const courseCards = [...document.querySelectorAll('.course-card')];
  const courseFilters = [...document.querySelectorAll('[data-course-filter]')];
  const courseCount = document.querySelector('#course-count');
  function updateCourses(category, animate = false) {
    let visible = 0;
    courseCards.forEach((card) => {
      card.getAnimations?.().forEach((animation) => animation.cancel());
      card.hidden = category !== 'all' && card.dataset.courseCategory !== category;
      if (!card.hidden) {
        visible += 1;
        if (animate) animateElement(card, entranceFrames, { duration: 320, easing: 'ease-out' });
      }
    });
    courseCount.textContent = `${visible} ${visible === 1 ? 'formação apresentada' : 'formações apresentadas'}`;
  }
  courseFilters.forEach((button) => button.addEventListener('click', () => {
    courseFilters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    updateCourses(button.dataset.courseFilter, true);
  }));
  document.querySelector('.course-tools').hidden = false;
  updateCourses('all');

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
