// Consentement cookies : aucun pixel/mesure avant accord, refus
// aussi simple qu'accepter, choix memorise.
(function () {
  var box = document.querySelector('.cookie-consent');
  if (!box || localStorage.getItem('cookie-consent')) return;
  box.hidden = false;
  box.querySelectorAll('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      localStorage.setItem('cookie-consent', b.dataset.consent);
      box.hidden = true;
      // TODO projet : charger mesure/publicite seulement si accepted.
    });
  });
})();
