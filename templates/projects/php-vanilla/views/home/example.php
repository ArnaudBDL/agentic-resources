<?php
/** @var \App\View\View $view
 *  @var int $id paramètre typé {id:int}
 */
?>
<h1>Exemple n° <?= $view->e($id) ?></h1>
<p><a href="<?= $view->e($view->url('home.index')) ?>">Retour à l'accueil</a></p>
