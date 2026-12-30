<?php
/** Composant partagé : toast (notification éphémère).
 *  Rendu côté serveur ; un petit script du projet peut le
 *  masquer après délai. Sans JS, il reste lisible.
 *  Usage : <?= $view->component('toast', ['type' => 'success', 'message' => '…']) ?>
 *  @var \App\View\View $view
 *  @var string $type
 *  @var string $message
 */
$type = in_array($type ?? 'info', ['info', 'success', 'warning', 'error'], true) ? $type : 'info';
?>
<div class="toast toast--<?= $view->e($type) ?>" role="status" aria-live="polite">
    <?= $view->e($message ?? '') ?>
</div>
