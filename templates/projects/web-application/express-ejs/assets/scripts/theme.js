// Selecteur de theme dark / light / systeme.
// Choix memorise (localStorage), defaut = systeme
// (prefers-color-scheme). Applique data-bs-theme sur <html>,
// lu par Bootstrap SCSS et les jetons du projet.
(function () {
  var KEY = 'theme';
  function apply(choice) {
    var dark = choice === 'dark' ||
      (choice === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute(
      'data-bs-theme', dark ? 'dark' : 'light');
  }
  var saved = localStorage.getItem(KEY) || 'system';
  apply(saved);
  document.querySelectorAll('[data-theme-select]').forEach(function (el) {
    el.value = saved;
    el.addEventListener('change', function () {
      localStorage.setItem(KEY, el.value);
      apply(el.value);
    });
  });
})();
