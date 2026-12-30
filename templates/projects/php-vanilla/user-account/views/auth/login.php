<?php
/** @var \App\View\View $view
 *  @var string|null $error
 */
?>
<h1>Connexion</h1>
<?php if (!empty($error)): ?>
    <?= $view->component('alert', ['type' => 'error', 'message' => $error]) ?>
<?php endif; ?>
<form method="post" action="<?= $view->e($view->url('auth.login.submit')) ?>">
    <?= \App\Security\Csrf::field() ?>
    <label>
        Adresse e-mail
        <input type="email" name="email" required autocomplete="email">
    </label>
    <label>
        Mot de passe
        <input type="password" name="password" required autocomplete="current-password">
    </label>
    <button type="submit">Se connecter</button>
</form>
<p>
    <a href="<?= $view->e($view->url('auth.forgot')) ?>">Mot de passe oublié ?</a>
    ·
    <a href="<?= $view->e($view->url('auth.register')) ?>">Créer un compte</a>
</p>
