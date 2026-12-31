<?php
/** Layout principal : assemble header, contenu, footer.
 *  Top bar / sidebar / breadcrumb / drawer / loader : ici,
 *  dans views/layouts/site/, jamais dans les pages.
 *  Navigation mobile : offcanvas par défaut, barre basse selon
 *  l'application (choix à l'initialisation).
 *  @var \App\View\View $view
 *  @var string $content HTML de la page
 *  @var string $title
 */
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= $view->e($title ?? 'Accueil') ?></title>
    <link rel="stylesheet" href="/css/main.css">
</head>
<body class="has-bottom-nav">
<?php include __DIR__ . '/header.php'; ?>
<?php include __DIR__ . '/offcanvas-menu.php'; ?>
<main class="layout-main">
    <?= $content ?>
</main>
<?php include __DIR__ . '/footer.php'; ?>
<?php include __DIR__ . '/bottom-nav.php'; ?>
<?php // Source assets/scripts/, copié/compilé vers public/js/ ?>
<script src="/js/mobile-nav.js" defer></script>
</body>
</html>
