<?php
/** Layout principal : assemble header, contenu, footer.
 *  Top bar / sidebar / breadcrumb / drawer / loader : ici,
 *  dans views/layout/site/, jamais dans les pages.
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
<body>
<?php include __DIR__ . '/header.php'; ?>
<main class="layout-main">
    <?= $content ?>
</main>
<?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
