<?php
declare(strict_types=1);

namespace App\Entity;

/**
 * Utilisateur. Règles imposées, quelle que soit la stack :
 * - login = adresse e-mail unique, normalisée en minuscules ;
 * - mémo anti-phishing : terme connu du seul utilisateur,
 *   retranscrit dans les e-mails de l'application ;
 * - genre optionnel, liste élargie, seulement si l'application
 *   le demande (voir config/user-account.php).
 */
final class User
{
    /** Valeurs admises du champ genre (optionnel). */
    public const GENDERS = [
        'femme',
        'homme',
        'non-binaire',
        'autre',
        'je-prefere-ne-pas-repondre',
    ];

    public function __construct(
        public readonly ?int $id,
        public string $email,
        public string $passwordHash,
        public ?string $antiPhishingMemo = null,
        public ?string $gender = null,
        public ?string $displayName = null,
    ) {
        $this->email = self::normalizeEmail($email);
        if ($gender !== null && !in_array($gender, self::GENDERS, true)) {
            throw new \InvalidArgumentException('Valeur de genre non admise.');
        }
    }

    public static function normalizeEmail(string $email): string
    {
        return strtolower(trim($email));
    }

    public static function isValidEmail(string $email): bool
    {
        return filter_var(self::normalizeEmail($email), FILTER_VALIDATE_EMAIL) !== false;
    }

    /** Le mémo est-il renseigné ? Sinon : barre d'alerte dans le profil. */
    public function hasMemo(): bool
    {
        return $this->antiPhishingMemo !== null && trim($this->antiPhishingMemo) !== '';
    }
}
