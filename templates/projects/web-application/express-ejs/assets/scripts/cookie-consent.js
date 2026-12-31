// Consentement cookies : aucun pixel/mesure avant accord,
// refus memorise au meme titre que l'accord. Les scripts de
// mesure/publicite (identifiants par l'environnement) ne se
// chargent que dans loadTrackers(), jamais avant.
(function () {
  var KEY = 'cookie-consent';
  var banner = document.querySelector('[data-cookie-consent]');
  function loadTrackers() {
    // TODO projet : charger ici mesure/publicite retenues a
    // l'initialisation, apres accord seulement.
  }
  var choice = localStorage.getItem(KEY);
  if (choice === 'accepted') loadTrackers();
  if (!banner || choice) return;
  banner.hidden = false;
  banner.querySelector('[data-consent-accept]')
    .addEventListener('click', function () {
      localStorage.setItem(KEY, 'accepted');
      banner.hidden = true;
      loadTrackers();
    });
  banner.querySelector('[data-consent-refuse]')
    .addEventListener('click', function () {
      localStorage.setItem(KEY, 'refused');
      banner.hidden = true;
    });
})();
