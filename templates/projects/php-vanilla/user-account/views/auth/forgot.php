<?php
/** Écran identique que le compte existe ou non.
 *  @var \App\View\View $view
 *  @var bool $sent
 */
?>
<h1>Mot de passe oublié</h1>
<?php if (!empty($sent)): ?>
    <?= $view->component('alert', [
        'type' => 'info',
        'message' => 'Si un compte existe avec cette adresse, un e-mail de réinitialisation vient de partir.',
    ]) ?>
<?php else: ?>
<form method="post" action="<?= $view->e($view->url('auth.forgot.submit')) ?>">
    <?= \App\Security\Csrf::field() ?>
    <label>
        Adresse e-mail du compte
        <input type="email" name="email" required autocomplete="email">
    </label>
    <button type="submit">Recevoir le lien de réinitialisation</button>
</form>
<?php endif; ?>
