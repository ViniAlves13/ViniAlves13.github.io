// Apply a saved preference before rendering; storage may be unavailable in private contexts.
(() => {
  let theme;
  try { theme = localStorage.getItem('portfolio-theme'); } catch { /* Use system preference. */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();

