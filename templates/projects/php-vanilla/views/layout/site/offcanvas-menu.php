<?php /** Menu mobile offcanvas (défaut mobile) : tiroir latéral.
 *  Comportement : assets/scripts/mobile-nav.js (Échap, clic
 *  extérieur, focus piégé puis rendu au bouton d'ouverture).
 *  Destinations : mêmes entrées que la navigation desktop.
 *  @var \App\View\View $view
 */ ?>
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
                <li>
                    <a class="layout-offcanvas__link"
                       href="<?= $view->e($view->url('home.index')) ?>">Accueil</a>
                </li>
                <li>
                    <a class="layout-offcanvas__link"
                       href="<?= $view->e($view->url('example.show', ['id' => 1])) ?>">Exemple</a>
                </li>
            </ul>
        </nav>
    </div>
</div>
