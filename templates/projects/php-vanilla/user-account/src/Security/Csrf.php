<?php
declare(strict_types=1);

namespace App\Security;

/**
 * Protection CSRF : un jeton par session, présent dans tous les
 * formulaires POST, vérifié en temps constant.
 */
final class Csrf
{
    private const KEY = '_csrf_token';
    public const FIELD = '_csrf';

    public static function token(): string
    {
        if (empty($_SESSION[self::KEY]) || !is_string($_SESSION[self::KEY])) {
            $_SESSION[self::KEY] = bin2hex(random_bytes(32));
        }
        return $_SESSION[self::KEY];
    }

    /** Champ caché à inclure dans chaque formulaire POST. */
    public static function field(): string
    {
        return '<input type="hidden" name="' . self::FIELD
            . '" value="' . htmlspecialchars(self::token(), ENT_QUOTES, 'UTF-8') . '">';
    }

    /** @param array<string,mixed> $body corps POST de la requête */
    public static function isValid(array $body): bool
    {
        $sent = $body[self::FIELD] ?? null;
        return is_string($sent)
            && isset($_SESSION[self::KEY])
            && is_string($_SESSION[self::KEY])
            && hash_equals($_SESSION[self::KEY], $sent);
    }

    /** À appeler après connexion : l'ancien jeton ne doit plus servir. */
    public static function rotate(): void
    {
        $_SESSION[self::KEY] = bin2hex(random_bytes(32));
    }
}
