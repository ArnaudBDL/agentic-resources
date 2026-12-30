<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\Item;
use Doctrine\ORM\EntityManagerInterface;

/**
 * Règles métier et persistance des items.
 * Le contrôleur ne connaît ni Doctrine ni les règles d'écriture.
 */
final class ItemManager
{
    public function __construct(
        private readonly EntityManagerInterface $entityManager,
    ) {
    }

    public function save(Item $item): void
    {
        $item->touch();
        $this->entityManager->persist($item);
        $this->entityManager->flush();
    }

    public function delete(Item $item): void
    {
        $this->entityManager->remove($item);
        $this->entityManager->flush();
    }
}
