<?php
declare(strict_types=1);

/**
 * Configuration lue depuis l'environnement (.env chargé par
 * l'hébergement ou un chargeur minimal à ajouter au projet).
 * Aucune valeur sensible en dur ici.
 */

return [
    'env' => getenv('APP_ENV') ?: 'prod',
    'debug' => filter_var(getenv('APP_DEBUG') ?: 'false', FILTER_VALIDATE_BOOLEAN),
    'url' => rtrim((string) (getenv('APP_URL') ?: ''), '/'),
    'name' => getenv('APP_NAME') ?: '<nom-du-projet>',
];
