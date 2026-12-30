<?php
declare(strict_types=1);

namespace App\Repository;

use App\Entity\User;

/**
 * Accès base des utilisateurs, PDO + requêtes préparées uniquement.
 * Le DSN et les identifiants viennent de l'environnement (.env),
 * jamais du code.
 */
final class UserRepository
{
    public function __construct(private readonly \PDO $pdo)
    {
        $this->pdo->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
        $this->pdo->setAttribute(\PDO::ATTR_DEFAULT_FETCH_MODE, \PDO::FETCH_ASSOC);
    }

    public function findByEmail(string $email): ?User
    {
        $stmt = $this->pdo->prepare(
            'SELECT id, email, password_hash, anti_phishing_memo, gender, display_name
             FROM users WHERE email = :email'
        );
        $stmt->execute(['email' => User::normalizeEmail($email)]);
        $row = $stmt->fetch();
        return $row === false ? null : $this->hydrate($row);
    }

    public function findById(int $id): ?User
    {
        $stmt = $this->pdo->prepare(
            'SELECT id, email, password_hash, anti_phishing_memo, gender, display_name
             FROM users WHERE id = :id'
        );
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();
        return $row === false ? null : $this->hydrate($row);
    }

    /**
     * Crée l'utilisateur. L'unicité de l'e-mail est garantie par
     * la contrainte UNIQUE : en cas de doublon, PDO lève une
     * exception à convertir en message neutre côté contrôleur.
     */
    public function create(User $user): User
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO users (email, password_hash, anti_phishing_memo, gender, display_name)
             VALUES (:email, :password_hash, :memo, :gender, :display_name)'
        );
        $stmt->execute([
            'email' => $user->email,
            'password_hash' => $user->passwordHash,
            'memo' => $user->antiPhishingMemo,
            'gender' => $user->gender,
            'display_name' => $user->displayName,
        ]);
        return new User(
            (int) $this->pdo->lastInsertId(),
            $user->email,
            $user->passwordHash,
            $user->antiPhishingMemo,
            $user->gender,
            $user->displayName,
        );
    }

    /** Met à jour profil, mémo, genre et/ou hash de mot de passe. */
    public function update(User $user): void
    {
        $stmt = $this->pdo->prepare(
            'UPDATE users
             SET password_hash = :password_hash,
                 anti_phishing_memo = :memo,
                 gender = :gender,
                 display_name = :display_name,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = :id'
        );
        $stmt->execute([
            'id' => $user->id,
            'password_hash' => $user->passwordHash,
            'memo' => $user->antiPhishingMemo,
            'gender' => $user->gender,
            'display_name' => $user->displayName,
        ]);
    }

    // --- Jetons de réinitialisation : hash stocké, jamais le jeton ---

    public function storeResetToken(int $userId, string $tokenHash, string $expiresAt): void
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
             VALUES (:user_id, :token_hash, :expires_at)'
        );
        $stmt->execute([
            'user_id' => $userId,
            'token_hash' => $tokenHash,
            'expires_at' => $expiresAt,
        ]);
    }

    /** @return array{user_id:int,expires_at:string,used_at:?string}|null */
    public function findResetToken(string $tokenHash): ?array
    {
        $stmt = $this->pdo->prepare(
            'SELECT user_id, expires_at, used_at
             FROM password_reset_tokens WHERE token_hash = :token_hash'
        );
        $stmt->execute(['token_hash' => $tokenHash]);
        $row = $stmt->fetch();
        if ($row === false) {
            return null;
        }
        return [
            'user_id' => (int) $row['user_id'],
            'expires_at' => (string) $row['expires_at'],
            'used_at' => $row['used_at'] !== null ? (string) $row['used_at'] : null,
        ];
    }

    public function markResetTokenUsed(string $tokenHash): void
    {
        $stmt = $this->pdo->prepare(
            'UPDATE password_reset_tokens
             SET used_at = CURRENT_TIMESTAMP
             WHERE token_hash = :token_hash AND used_at IS NULL'
        );
        $stmt->execute(['token_hash' => $tokenHash]);
    }

    /** @param array<string,mixed> $row */
    private function hydrate(array $row): User
    {
        return new User(
            (int) $row['id'],
            (string) $row['email'],
            (string) $row['password_hash'],
            $row['anti_phishing_memo'] !== null ? (string) $row['anti_phishing_memo'] : null,
            $row['gender'] !== null ? (string) $row['gender'] : null,
            $row['display_name'] !== null ? (string) $row['display_name'] : null,
        );
    }
}
