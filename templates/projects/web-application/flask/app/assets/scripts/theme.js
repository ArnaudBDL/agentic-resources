// Thème dark / light / comme le système. Défaut : système.
// Choix persisté (localStorage ; préférence profil si compte).
// Chargé avant le premier rendu : aucun flash.
(function () {
  var saved = localStorage.getItem('theme') || 'system';
  var dark = saved === 'dark' ||
    (saved === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themeChoice = saved;
})();
function setTheme(choice) { // 'dark' | 'light' | 'system'
  localStorage.setItem('theme', choice);
  location.reload();
}
