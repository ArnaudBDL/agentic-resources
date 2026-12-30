<?php
/** @var \App\View\View $view
 *  @var string $token jeton reçu par e-mail (hashé côté base)
 *  @var string|null $error
 */
?>
<h1>Nouveau mot de passe</h1>
<?php if (!empty($error)): ?>
    <?= $view->component('alert', ['type' => 'error', 'message' => $error]) ?>
<?php endif; ?>
<form method="post" action="<?= $view->e($view->url('auth.reset.submit', ['token' => $token])) ?>">
    <?= \App\Security\Csrf::field() ?>
    <label>
        Nouveau mot de passe
        <input type="password" name="password" required autocomplete="new-password">
    </label>
    <button type="submit">Changer le mot de passe</button>
</form>
