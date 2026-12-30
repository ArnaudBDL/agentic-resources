<?php

declare(strict_types=1);

namespace App\Enum;

/**
 * Genre optionnel, seulement si l'application le demande.
 * Liste fermée imposée par la bibliothèque ; champ nullable en base.
 */
enum Gender: string
{
    case Woman = 'woman';
    case Man = 'man';
    case NonBinary = 'non-binary';
    case Other = 'other';
    case PreferNotToSay = 'prefer-not-to-say';

    public function label(): string
    {
        return match ($this) {
            self::Woman => 'Femme',
            self::Man => 'Homme',
            self::NonBinary => 'Non-binaire',
            self::Other => 'Autre',
            self::PreferNotToSay => 'Je préfère ne pas répondre',
        };
    }
}
