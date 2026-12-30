<?php
declare(strict_types=1);

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

// Login = adresse e-mail unique. Mémo anti-phishing retranscrit dans les
// e-mails de l'application (emplacement configurable par projet).
class User extends Authenticatable
{
    public const GENDERS = ['femme', 'homme', 'non-binaire', 'autre', 'je préfère ne pas répondre'];

    protected $fillable = ['name', 'email', 'password', 'anti_phishing_memo', 'gender'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return ['password' => 'hashed'];
    }
}
