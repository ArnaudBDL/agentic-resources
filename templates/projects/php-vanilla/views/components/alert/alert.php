<?php
/** Composant partagé : alerte inline.
 *  Usage : <?= $view->component('alert', ['type' => 'success', 'message' => '…']) ?>
 *  Types : info, success, warning, error.
 *  @var \App\View\View $view
 *  @var string $type
 *  @var string $message
 */
$type = in_array($type ?? 'info', ['info', 'success', 'warning', 'error'], true) ? $type : 'info';
?>
<div class="alert alert--<?= $view->e($type) ?>" role="<?= $type === 'error' ? 'alert' : 'status' ?>">
    <?= $view->e($message ?? '') ?>
</div>
