<?php
/** Layout e-mail : retranscrit le mémo anti-phishing à la
 *  position configurée par projet ('start' ou 'end').
 *  Mémo vide : le signaler explicitement, jamais un blanc
 *  qu'un imitateur pourrait reproduire.
 *  @var \App\View\View $view
 *  @var string $content corps de l'e-mail
 *  @var string|null $memo
 *  @var string $memoPosition
 */
$memoBlock = '';
if (isset($memo) && trim((string) $memo) !== '') {
    $memoBlock = '<p style="border:1px solid #888;padding:8px">'
        . 'Votre mémo anti-phishing : <strong>'
        . $view->e($memo) . '</strong></p>';
} else {
    $memoBlock = '<p style="border:1px solid #888;padding:8px">'
        . 'Vous n\'avez pas encore défini de mémo anti-phishing. '
        . 'Définissez-en un dans votre profil pour reconnaître '
        . 'nos e-mails authentiques.</p>';
}
?>
<!DOCTYPE html>
<html lang="fr">
<body>
<?php if (($memoPosition ?? 'start') === 'start'): ?>
    <?= $memoBlock ?>
<?php endif; ?>
<?= $content ?>
<?php if (($memoPosition ?? 'start') === 'end'): ?>
    <?= $memoBlock ?>
<?php endif; ?>
</body>
</html>
