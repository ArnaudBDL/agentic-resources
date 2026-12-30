{{-- Menu mobile offcanvas de l'administration (défaut mobile,
     pas de barre basse en admin sauf usage terrain justifié).
     Même comportement accessible que le site : script mobile-nav. --}}
<div class="layout-offcanvas" data-offcanvas>
  <button class="layout-offcanvas__backdrop" type="button"
          data-offcanvas-close aria-label="Fermer le menu"
          tabindex="-1"></button>
  <div class="layout-offcanvas__panel" id="admin-offcanvas-menu"
       role="dialog" aria-modal="true" aria-label="Menu d'administration">
    <div class="layout-offcanvas__header">
      <span class="layout-offcanvas__title">Administration</span>
      <button class="layout-offcanvas__close" type="button"
              data-offcanvas-close aria-label="Fermer le menu">×</button>
    </div>
    <nav aria-label="Navigation mobile de l'administration">
      <ul class="layout-offcanvas__list">
        <li><a class="layout-offcanvas__link" href="/admin">Tableau de bord</a></li>
        <li><a class="layout-offcanvas__link" href="/">Retour au site</a></li>
      </ul>
    </nav>
  </div>
</div>
