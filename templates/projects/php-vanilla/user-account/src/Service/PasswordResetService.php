<?php
declare(strict_types=1);

namespace App\Service;

use App\Repository\UserRepository;

/**
 * Réinitialisation de mot de passe par e-mail.
 * - jeton aléatoire, seul son hash SHA-256 est stocké ;
 * - expiration courte configurable, usage unique ;
 * - demande toujours « réussie » de l'extérieur, compte existant
 *   ou non : pas d'énumération d'adresses.
 */
final class PasswordResetService
{
    public function __construct(
        private readonly UserRepository $users,
        private readonly Mailer $mailer,
        private readonly int $ttlMinutes = 60,
        private readonly int $passwordMinLength = 12,
    ) {
    }

    /**
     * @param callable(string $token): string $resetUrl construit
     *        l'URL absolue de réinitialisation (route nommée du projet)
     * @param callable(?string $memo, string $resetUrl): string $renderEmail
     *        rend le corps HTML via views/emails/, mémo inclus
     */
    public function request(string $email, callable $resetUrl, callable $renderEmail): void
    {
        $user = $this->users->findByEmail($email);
        if ($user === null || $user->id === null) {
            return; // Réponse externe identique dans tous les cas.
        }

        $token = bin2hex(random_bytes(32));
        $expiresAt = (new \DateTimeImmutable())
            ->modify("+{$this->ttlMinutes} minutes")
            ->format('Y-m-d H:i:s');
        $this->users->storeResetToken($user->id, hash('sha256', $token), $expiresAt);

        $this->mailer->send(
            $user->email,
            'Réinitialisation de votre mot de passe',
            $renderEmail($user->antiPhishingMemo, $resetUrl($token)),
        );
    }

    /** @return string|null erreur, ou null si le mot de passe est changé */
    public function reset(string $token, string $newPassword): ?string
    {
        if (mb_strlen($newPassword) < $this->passwordMinLength) {
            return "Mot de passe trop court ({$this->passwordMinLength} caractères minimum).";
        }
        $tokenHash = hash('sha256', $token);
        $row = $this->users->findResetToken($tokenHash);
        if ($row === null || $row['used_at'] !== null) {
            return 'Lien invalide ou déjà utilisé.';
        }
        if (new \DateTimeImmutable($row['expires_at']) < new \DateTimeImmutable()) {
            return 'Lien expiré : demandez-en un nouveau.';
        }
        $user = $this->users->findById($row['user_id']);
        if ($user === null) {
            return 'Lien invalide ou déjà utilisé.';
        }

        $user->passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
        $this->users->update($user);
        $this->users->markResetTokenUsed($tokenHash);
        return null;
    }
}
