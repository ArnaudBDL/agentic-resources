<?php

declare(strict_types=1);

namespace App\Entity;

use App\Enum\Gender;
use App\Repository\UserRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Bridge\Doctrine\Validator\Constraints\UniqueEntity;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Règles imposées, toutes stacks :
 * - login = adresse e-mail unique ;
 * - mémo anti-phishing : terme connu du seul utilisateur, retranscrit
 *   dans les e-mails de l'application, renseigné dans le profil,
 *   pas exigé à l'inscription (inscription légère) ;
 * - genre optionnel, liste fermée, seulement si l'application le demande.
 */
#[ORM\Entity(repositoryClass: UserRepository::class)]
#[ORM\Table(name: '`user`')]
#[ORM\UniqueConstraint(name: 'uniq_user_email', columns: ['email'])]
#[UniqueEntity(fields: ['email'], message: 'Cette adresse e-mail est déjà utilisée.')]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 180)]
    #[Assert\NotBlank]
    #[Assert\Email]
    private string $email = '';

    /** Hash uniquement, jamais le mot de passe en clair. */
    #[ORM\Column]
    private string $password = '';

    /** @var list<string> */
    #[ORM\Column]
    private array $roles = [];

    /**
     * Mémo anti-phishing. Null tant que l'utilisateur ne l'a pas
     * renseigné dans son profil : l'interface affiche alors une
     * barre d'alerte. Ce n'est pas un secret d'authentification.
     */
    #[ORM\Column(length: 120, nullable: true)]
    #[Assert\Length(max: 120)]
    private ?string $antiPhishingMemo = null;

    #[ORM\Column(length: 20, nullable: true, enumType: Gender::class)]
    private ?Gender $gender = null;

    #[ORM\Column]
    private \DateTimeImmutable $createdAt;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function setEmail(string $email): static
    {
        $this->email = mb_strtolower(trim($email));

        return $this;
    }

    /** L'identifiant de connexion est l'adresse e-mail. */
    public function getUserIdentifier(): string
    {
        return $this->email;
    }

    public function getPassword(): string
    {
        return $this->password;
    }

    public function setPassword(string $hashedPassword): static
    {
        $this->password = $hashedPassword;

        return $this;
    }

    /** @return list<string> */
    public function getRoles(): array
    {
        return array_values(array_unique([...$this->roles, 'ROLE_USER']));
    }

    /** @param list<string> $roles */
    public function setRoles(array $roles): static
    {
        $this->roles = $roles;

        return $this;
    }

    public function getAntiPhishingMemo(): ?string
    {
        return $this->antiPhishingMemo;
    }

    public function setAntiPhishingMemo(?string $memo): static
    {
        $memo = null !== $memo ? trim($memo) : null;
        $this->antiPhishingMemo = '' === $memo ? null : $memo;

        return $this;
    }

    public function hasAntiPhishingMemo(): bool
    {
        return null !== $this->antiPhishingMemo;
    }

    public function getGender(): ?Gender
    {
        return $this->gender;
    }

    public function setGender(?Gender $gender): static
    {
        $this->gender = $gender;

        return $this;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function eraseCredentials(): void
    {
        // Aucune donnée sensible temporaire stockée sur l'entité.
    }
}
