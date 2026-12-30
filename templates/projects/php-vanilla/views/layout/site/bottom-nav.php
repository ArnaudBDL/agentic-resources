<?php /** Barre de navigation basse mobile, selon l'application
 *  (actions principales au pouce). Coexiste avec l'offcanvas :
 *  barre = principal, offcanvas = reste. Retirer ce fichier et
 *  son inclusion si le choix d'initialisation est offcanvas seul.
 *  @var \App\View\View $view
 */ ?>
<nav class="layout-bottom-nav" aria-label="Navigation principale mobile">
    <ul class="layout-bottom-nav__list">
        <li>
            <a class="layout-bottom-nav__link"
               href="<?= $view->e($view->url('home.index')) ?>">
                <span class="layout-bottom-nav__icon" aria-hidden="true">⌂</span>
                <span>Accueil</span>
            </a>
        </li>
        <li>
            <a class="layout-bottom-nav__link"
               href="<?= $view->e($view->url('example.show', ['id' => 1])) ?>">
                <span class="layout-bottom-nav__icon" aria-hidden="true">◉</span>
                <span>Exemple</span>
            </a>
        </li>
        <li>
            <button class="layout-bottom-nav__link" type="button"
                    data-offcanvas-open aria-expanded="false"
                    aria-controls="offcanvas-menu"
                    aria-label="Ouvrir le menu">
                <span class="layout-bottom-nav__icon" aria-hidden="true">☰</span>
                <span>Menu</span>
            </button>
        </li>
    </ul>
</nav>
