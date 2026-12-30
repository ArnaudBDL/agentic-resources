<?php
declare(strict_types=1);

/**
 * Réglages du module compte utilisateur.
 * Arbitrés à l'interview de cadrage, enregistrés en ADR si structurants.
 */

return [
    // Position du mémo anti-phishing dans les e-mails : 'start' ou 'end'.
    'memo_position' => 'start',

    // Champ genre dans le profil : seulement si l'application le demande.
    'gender_enabled' => false,

    // Durée de validité du jeton de réinitialisation, en minutes.
    'reset_token_ttl_minutes' => 60,

    // Longueur minimale du mot de passe (ASVS/NIST selon sensibilité).
    'password_min_length' => 12,

    // Inactivité maximale d'une session connectée, en minutes.
    'session_idle_minutes' => 120,
];
