// Navigation mobile : menu offcanvas accessible.
// Ouverture par [data-offcanvas-open], fermeture par
// [data-offcanvas-close], Échap, clic extérieur (fond) et
// navigation. Focus piégé dans le panneau, rendu au bouton
// d'ouverture à la fermeture, défilement du fond bloqué.
(function () {
  'use strict';

  // Éléments du menu
  var root = document.querySelector('[data-offcanvas]');
  if (!root) return;
  var panel = root.querySelector('.layout-offcanvas__panel');
  var openers = document.querySelectorAll('[data-offcanvas-open]');
  var lastOpener = null;

  // Éléments focusables du panneau, pour le piège de focus
  function focusables() {
    return Array.prototype.slice.call(
      panel.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  // Ouverture : état, aria-expanded, focus dans le panneau
  function open(opener) {
    lastOpener = opener || null;
    root.classList.add('is-open');
    document.body.classList.add('offcanvas-open');
    openers.forEach(function (button) {
      button.setAttribute('aria-expanded', 'true');
    });
    var items = focusables();
    if (items.length) items[0].focus();
  }

  // Fermeture : état inverse, focus rendu au bouton d'ouverture
  function close() {
    if (!root.classList.contains('is-open')) return;
    root.classList.remove('is-open');
    document.body.classList.remove('offcanvas-open');
    openers.forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    if (lastOpener) lastOpener.focus();
    lastOpener = null;
  }

  // Branchements : boutons d'ouverture et de fermeture
  openers.forEach(function (button) {
    button.addEventListener('click', function () { open(button); });
  });
  root.querySelectorAll('[data-offcanvas-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  // Fermeture à la navigation depuis le panneau
  panel.querySelectorAll('a[href]').forEach(function (link) {
    link.addEventListener('click', close);
  });

  // Clavier : Échap ferme, Tab boucle dans le panneau ouvert
  document.addEventListener('keydown', function (event) {
    if (!root.classList.contains('is-open')) return;
    if (event.key === 'Escape') { close(); return; }
    if (event.key !== 'Tab') return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Retour au breakpoint desktop : refermer proprement.
  // Le breakpoint doit rester aligné sur le jeton SCSS du projet.
  var desktop = window.matchMedia('(min-width: 48.01rem)');
  function onBreakpointChange(event) { if (event.matches) close(); }
  if (desktop.addEventListener) {
    desktop.addEventListener('change', onBreakpointChange);
  }
})();
