<?php
declare(strict_types=1);

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;
use Symfony\Component\Security\Core\User\UserInterface;

// Login = adresse e-mail unique, quelle que soit la stack.
// Mémo anti-phishing : terme connu du seul utilisateur, retranscrit dans
// les e-mails de l'application (emplacement configurable par projet).
#[ORM\Entity]
#[ORM\Table(name: 'app_user')]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    public const GENDERS = ['femme', 'homme', 'non-binaire', 'autre', 'je préfère ne pas répondre'];

    #[ORM\Id, ORM\GeneratedValue, ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 180, unique: true)]
    private string $email;

    #[ORM\Column]
    private string $password;

    #[ORM\Column(length: 120, nullable: true)]
    private ?string $antiPhishingMemo = null;

    /** Optionnel : seulement si l'application le demande. */
    #[ORM\Column(length: 40, nullable: true)]
    private ?string $gender = null;

    public function getUserIdentifier(): string { return $this->email; }
    public function getRoles(): array { return ['ROLE_USER']; }
    public function eraseCredentials(): void {}
    public function getPassword(): string { return $this->password; }
    public function getAntiPhishingMemo(): ?string { return $this->antiPhishingMemo; }
    public function setAntiPhishingMemo(?string $memo): void { $this->antiPhishingMemo = $memo; }
    public function getGender(): ?string { return $this->gender; }
}
