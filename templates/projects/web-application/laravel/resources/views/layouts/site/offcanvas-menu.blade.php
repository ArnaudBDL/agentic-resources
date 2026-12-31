{{-- Menu mobile offcanvas (défaut mobile) : tiroir latéral.
     Comportement : script mobile-nav (Échap, clic extérieur,
     focus piégé puis rendu au bouton d'ouverture).
     Destinations : mêmes entrées que la navigation desktop,
     déclarées une fois dans les données de navigation du projet ;
     brancher is-active / aria-current="page" sur la route courante. --}}
<div class="layout-offcanvas" data-offcanvas>
  <button class="layout-offcanvas__backdrop" type="button"
          data-offcanvas-close aria-label="Fermer le menu"
          tabindex="-1"></button>
  <div class="layout-offcanvas__panel" id="offcanvas-menu"
       role="dialog" aria-modal="true" aria-label="Menu">
    <div class="layout-offcanvas__header">
      <span class="layout-offcanvas__title">Menu</span>
      <button class="layout-offcanvas__close" type="button"
              data-offcanvas-close aria-label="Fermer le menu">×</button>
    </div>
    <nav aria-label="Navigation mobile">
      <ul class="layout-offcanvas__list">
        <li><a class="layout-offcanvas__link" href="/">Accueil</a></li>
        <li><a class="layout-offcanvas__link" href="/aide">Aide</a></li>
        <li><a class="layout-offcanvas__link" href="/connexion">Se connecter</a></li>
      </ul>
    </nav>
  </div>
</div>
