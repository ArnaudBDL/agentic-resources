<?php /** @var \App\View\View $view */ ?>
<header class="layout-header">
    <a class="layout-header__brand" href="<?= $view->e($view->url('home.index')) ?>">
        &lt;nom-du-projet&gt;
    </a>
    <nav class="layout-header__nav" aria-label="Navigation principale">
        <a href="<?= $view->e($view->url('home.index')) ?>">Accueil</a>
        <a href="<?= $view->e($view->url('example.show', ['id' => 1])) ?>">Exemple</a>
    </nav>
</header>
