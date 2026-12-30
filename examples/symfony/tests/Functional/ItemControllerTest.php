<?php

declare(strict_types=1);

namespace App\Tests\Functional;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

/**
 * CRUD vu de l'extérieur. Suppose une base de test et un utilisateur
 * de test créés par les fixtures du projet créé (hors exemple).
 * Non exécuté dans le cadre de cet exemple.
 */
class ItemControllerTest extends WebTestCase
{
    public function testIndexIsReachable(): void
    {
        $client = static::createClient();
        $client->request('GET', '/items');

        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('h1', 'Items');
    }

    public function testCreateThenShowItem(): void
    {
        $client = static::createClient();
        // Authentification de test : loginUser() avec un utilisateur
        // de fixtures, selon la configuration du projet créé.

        $crawler = $client->request('GET', '/items/new');
        self::assertResponseIsSuccessful();

        $form = $crawler->selectButton('Enregistrer')->form([
            'item[name]' => 'Item de test',
            'item[description]' => 'Créé par le test fonctionnel.',
            'item[status]' => 'draft',
        ]);
        $client->submit($form);

        self::assertResponseRedirects();
        $client->followRedirect();
        self::assertSelectorTextContains('h1', 'Item de test');
    }

    public function testDeleteRequiresValidCsrfToken(): void
    {
        $client = static::createClient();
        // Id d'un item de fixtures, à adapter au projet créé.
        $client->request('POST', '/items/1/delete', ['_token' => 'invalide']);

        self::assertResponseStatusCodeSame(403);
    }
}
