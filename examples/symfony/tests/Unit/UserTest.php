<?php

declare(strict_types=1);

namespace App\Tests\Unit;

use App\Entity\User;
use App\Enum\Gender;
use PHPUnit\Framework\TestCase;

/** Règles d'identité imposées, testées sans base de données. */
class UserTest extends TestCase
{
    public function testLoginIsNormalizedEmail(): void
    {
        $user = (new User())->setEmail('  Personne@Exemple.fr ');

        self::assertSame('personne@exemple.fr', $user->getEmail());
        self::assertSame('personne@exemple.fr', $user->getUserIdentifier());
    }

    public function testMemoIsOptionalAndEmptyMeansAbsent(): void
    {
        $user = new User();
        self::assertFalse($user->hasAntiPhishingMemo());

        $user->setAntiPhishingMemo('  phare bleu  ');
        self::assertTrue($user->hasAntiPhishingMemo());
        self::assertSame('phare bleu', $user->getAntiPhishingMemo());

        $user->setAntiPhishingMemo('   ');
        self::assertFalse($user->hasAntiPhishingMemo());
        self::assertNull($user->getAntiPhishingMemo());
    }

    public function testGenderIsOptionalWithClosedList(): void
    {
        $user = new User();
        self::assertNull($user->getGender());

        $user->setGender(Gender::PreferNotToSay);
        self::assertSame('Je préfère ne pas répondre', $user->getGender()?->label());
        self::assertCount(5, Gender::cases());
    }

    public function testRoleUserIsAlwaysPresent(): void
    {
        self::assertSame(['ROLE_USER'], (new User())->getRoles());
    }
}
