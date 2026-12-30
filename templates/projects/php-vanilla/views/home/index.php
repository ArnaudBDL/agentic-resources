<?php
/** @var \App\View\View $view
 *  @var string $message
 */
?>
<h1>Accueil</h1>
<?= $view->component('alert', ['type' => 'info', 'message' => $message]) ?>
<p>
    <a href="<?= $view->e($view->url('example.show', ['id' => 42])) ?>">
        Voir l'exemple n° 42
    </a>
</p>
