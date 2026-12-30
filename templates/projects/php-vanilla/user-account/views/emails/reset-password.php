<?php
/** E-mail de réinitialisation. Le mémo est ajouté par le layout.
 *  @var \App\View\View $view
 *  @var string $resetUrl URL absolue, jeton à usage unique
 */
?>
<p>Bonjour,</p>
<p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
<p><a href="<?= $view->e($resetUrl) ?>">Choisir un nouveau mot de passe</a></p>
<p>Ce lien expire bientôt et ne fonctionne qu'une fois.
Si vous n'êtes pas à l'origine de cette demande, ignorez cet
e-mail : votre mot de passe reste inchangé.</p>
