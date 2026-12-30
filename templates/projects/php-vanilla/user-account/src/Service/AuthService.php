<?php
declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use App\Repository\UserRepository;

/**
 * Inscription légère (e-mail + mot de passe) et connexion.
 * Login = adresse e-mail unique ; hash via password_hash().
 */
final class AuthService
{
    public function __construct(
        private readonly UserRepository $users,
        private readonly int $passwordMinLength = 12,
    ) {
    }

    /**
     * @return array{user:?User,error:?string}
     *         Erreur neutre : ne pas révéler si l'e-mail existe déjà
     *         au-delà de ce que l'UX du projet assume explicitement.
     */
    public function register(string $email, string $password): array
    {
        if (!User::isValidEmail($email)) {
            return ['user' => null, 'error' => 'Adresse e-mail invalide.'];
        }
        if (mb_strlen($password) < $this->passwordMinLength) {
            return ['user' => null, 'error' => "Mot de passe trop court ({$this->passwordMinLength} caractères minimum)."];
        }
        if ($this->users->findByEmail($email) !== null) {
            return ['user' => null, 'error' => 'Un compte existe déjà avec cette adresse.'];
        }

        $user = new User(
            null,
            $email,
            password_hash($password, PASSWORD_DEFAULT),
        );
        try {
            return ['user' => $this->users->create($user), 'error' => null];
        } catch (\PDOException) {
            // Course entre le contrôle et l'insertion : contrainte UNIQUE.
            return ['user' => null, 'error' => 'Un compte existe déjà avec cette adresse.'];
        }
    }

    /**
     * Vérifie les identifiants. Message d'échec unique, que
     * l'e-mail existe ou non. Rehash transparent si l'algorithme
     * par défaut a évolué depuis l'inscription.
     */
    public function authenticate(string $email, string $password): ?User
    {
        $user = $this->users->findByEmail($email);
        if ($user === null) {
            // Vérification factice : limiter l'écart de temps
            // entre « e-mail inconnu » et « mot de passe faux ».
            password_verify($password, password_hash('factice', PASSWORD_DEFAULT));
            return null;
        }
        if (!password_verify($password, $user->passwordHash)) {
            return null;
        }
        if (password_needs_rehash($user->passwordHash, PASSWORD_DEFAULT)) {
            $user->passwordHash = password_hash($password, PASSWORD_DEFAULT);
            $this->users->update($user);
        }
        return $user;
    }
}
