<?php /** @var \App\View\View $view */ ?>
<header class="layout-header">
    <?php // Mobile : ouverture de l'offcanvas (défaut), nav desktop masquée ?>
    <button class="layout-header__menu-button" type="button"
            data-offcanvas-open aria-expanded="false"
            aria-controls="offcanvas-menu" aria-label="Ouvrir le menu">
        <span aria-hidden="true">☰</span>
    </button>
    <a class="layout-header__brand" href="<?= $view->e($view->url('home.index')) ?>">
        &lt;nom-du-projet&gt;
    </a>
    <nav class="layout-header__nav" aria-label="Navigation principale">
        <a href="<?= $view->e($view->url('home.index')) ?>">Accueil</a>
        <a href="<?= $view->e($view->url('example.show', ['id' => 1])) ?>">Exemple</a>
    </nav>
</header>
