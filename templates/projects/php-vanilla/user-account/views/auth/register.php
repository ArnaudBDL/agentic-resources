<?php
/** Inscription légère : e-mail + mot de passe, rien d'autre d'obligatoire.
 *  @var \App\View\View $view
 *  @var string|null $error
 */
?>
<h1>Créer un compte</h1>
<?php if (!empty($error)): ?>
    <?= $view->component('alert', ['type' => 'error', 'message' => $error]) ?>
<?php endif; ?>
<form method="post" action="<?= $view->e($view->url('auth.register.submit')) ?>">
    <?= \App\Security\Csrf::field() ?>
    <label>
        Adresse e-mail (votre identifiant)
        <input type="email" name="email" required autocomplete="email">
    </label>
    <label>
        Mot de passe
        <input type="password" name="password" required autocomplete="new-password">
    </label>
    <button type="submit">Créer mon compte</button>
</form>
<p>Déjà un compte ?
    <a href="<?= $view->e($view->url('auth.login')) ?>">Se connecter</a>
</p>
