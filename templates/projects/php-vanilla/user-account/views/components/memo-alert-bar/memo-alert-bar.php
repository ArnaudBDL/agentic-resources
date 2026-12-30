<?php
/** Barre d'alerte : affichée tant que le mémo anti-phishing
 *  n'est pas renseigné. À inclure dans le layout principal
 *  pour l'utilisateur connecté, pas seulement sur le profil :
 *    <?= $view->component('memo-alert-bar', ['user' => $currentUser]) ?>
 *  @var \App\View\View $view
 *  @var \App\Entity\User|null $user
 */
?>
<?php if (isset($user) && $user !== null && !$user->hasMemo()): ?>
<div class="alert alert--warning" role="alert">
    Vous n'avez pas encore défini votre mémo anti-phishing.
    <a href="<?= $view->e($view->url('profile.index')) ?>">
        Le renseigner dans votre profil
    </a>
    pour reconnaître nos e-mails authentiques.
</div>
<?php endif; ?>
