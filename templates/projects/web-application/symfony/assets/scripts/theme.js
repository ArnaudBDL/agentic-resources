// Selecteur de theme dark/light/systeme : defaut systeme, choix
// memorise, data-bs-theme sur <html>. Boutons [data-theme-choice].
(function () {
  var saved = localStorage.getItem('theme') || 'system';
  function apply(choice) {
    var dark = choice === 'dark' || (choice === 'system' &&
      matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', choice);
  }
  apply(saved);
  document.querySelectorAll('[data-theme-choice]').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.themeChoice); });
  });
})();
