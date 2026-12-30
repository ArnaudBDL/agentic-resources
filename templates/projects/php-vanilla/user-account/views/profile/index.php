<?php
/** Espace profil : mémo anti-phishing, nom affiché, genre optionnel.
 *  @var \App\View\View $view
 *  @var \App\Entity\User $user
 *  @var bool $genderEnabled
 *  @var list<string> $genders
 *  @var bool $saved
 *  @var string|null $error
 */
$genderLabels = [
    'femme' => 'Femme',
    'homme' => 'Homme',
    'non-binaire' => 'Non-binaire',
    'autre' => 'Autre',
    'je-prefere-ne-pas-repondre' => 'Je préfère ne pas répondre',
];
?>
<h1>Mon profil</h1>
<?= $view->component('memo-alert-bar', ['user' => $user]) ?>
<?php if (!empty($saved)): ?>
    <?= $view->component('toast', ['type' => 'success', 'message' => 'Profil enregistré.']) ?>
<?php endif; ?>
<?php if (!empty($error)): ?>
    <?= $view->component('alert', ['type' => 'error', 'message' => $error]) ?>
<?php endif; ?>

<p>Identifiant : <strong><?= $view->e($user->email) ?></strong></p>

<form method="post" action="<?= $view->e($view->url('profile.update')) ?>">
    <?= \App\Security\Csrf::field() ?>
    <label>
        Nom affiché (optionnel)
        <input type="text" name="display_name" maxlength="120"
               value="<?= $view->e($user->displayName ?? '') ?>">
    </label>
    <label>
        Mémo anti-phishing
        <input type="text" name="anti_phishing_memo" maxlength="120"
               value="<?= $view->e($user->antiPhishingMemo ?? '') ?>"
               placeholder="Un terme que vous seul connaissez">
    </label>
    <p>
        Ce terme sera retranscrit dans tous les e-mails que nous
        vous enverrons. Si un e-mail prétend venir de nous sans
        contenir votre mémo, ne cliquez sur rien : c'est
        probablement une tentative d'hameçonnage.
    </p>
    <?php if (!empty($genderEnabled)): ?>
    <label>
        Genre (optionnel)
        <select name="gender">
            <option value="">— Non renseigné —</option>
            <?php foreach ($genders as $gender): ?>
            <option value="<?= $view->e($gender) ?>"
                <?= $user->gender === $gender ? 'selected' : '' ?>>
                <?= $view->e($genderLabels[$gender] ?? $gender) ?>
            </option>
            <?php endforeach; ?>
        </select>
    </label>
    <?php endif; ?>
    <button type="submit">Enregistrer</button>
</form>

<form method="post" action="<?= $view->e($view->url('auth.logout')) ?>">
    <?= \App\Security\Csrf::field() ?>
    <button type="submit">Se déconnecter</button>
</form>
