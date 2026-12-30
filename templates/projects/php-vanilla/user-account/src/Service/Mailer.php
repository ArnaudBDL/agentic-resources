<?php
declare(strict_types=1);

namespace App\Service;

/**
 * Envoi d'e-mails : interface seulement. Le projet branche son
 * transport (SMTP, API d'envoi) ; aucun identifiant ici, les
 * réglages viennent de l'environnement (.env).
 *
 * Tout e-mail de l'application passe par le layout
 * views/emails/layout.php, qui retranscrit le mémo
 * anti-phishing de l'utilisateur à la position configurée.
 */
interface Mailer
{
    public function send(string $toEmail, string $subject, string $htmlBody): void;
}
