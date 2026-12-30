<?php
declare(strict_types=1);

namespace App\Security;

/**
 * Sessions sécurisées : cookie HttpOnly + SameSite=Lax,
 * Secure dès que HTTPS, régénération d'identifiant aux
 * changements de privilège, expiration d'inactivité.
 */
final class Session
{
    private const USER_KEY = 'user_id';
    private const LAST_ACTIVITY_KEY = 'last_activity';

    public static function start(int $idleMinutes = 120): void
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            return;
        }
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
            || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'secure' => $https,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();

        $last = $_SESSION[self::LAST_ACTIVITY_KEY] ?? null;
        if (is_int($last) && time() - $last > $idleMinutes * 60) {
            self::destroy();
            session_start();
        }
        $_SESSION[self::LAST_ACTIVITY_KEY] = time();
    }

    /** À appeler après connexion et après reset de mot de passe. */
    public static function login(int $userId): void
    {
        session_regenerate_id(true);
        $_SESSION[self::USER_KEY] = $userId;
        $_SESSION[self::LAST_ACTIVITY_KEY] = time();
    }

    public static function logout(): void
    {
        self::destroy();
    }

    public static function userId(): ?int
    {
        $id = $_SESSION[self::USER_KEY] ?? null;
        return is_int($id) ? $id : null;
    }

    private static function destroy(): void
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', [
                'expires' => time() - 42000,
                'path' => $params['path'],
                'domain' => $params['domain'],
                'secure' => $params['secure'],
                'httponly' => $params['httponly'],
                'samesite' => $params['samesite'] ?? 'Lax',
            ]);
        }
        session_destroy();
    }
}
