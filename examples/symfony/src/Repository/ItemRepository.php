<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\Item;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/** @extends ServiceEntityRepository<Item> */
class ItemRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Item::class);
    }

    /**
     * Liste paginée, paramètres bornés : jamais de findAll() exposé.
     *
     * @return array{items: list<Item>, total: int, page: int, perPage: int}
     */
    public function paginate(int $page, int $perPage): array
    {
        $page = max(1, $page);
        $perPage = min(100, max(1, $perPage));

        $query = $this->createQueryBuilder('i')
            ->orderBy('i.updatedAt', 'DESC')
            ->setFirstResult(($page - 1) * $perPage)
            ->setMaxResults($perPage)
            ->getQuery();

        /** @var list<Item> $items */
        $items = $query->getResult();
        $total = (int) $this->createQueryBuilder('i')
            ->select('COUNT(i.id)')
            ->getQuery()
            ->getSingleScalarResult();

        return ['items' => $items, 'total' => $total,
                'page' => $page, 'perPage' => $perPage];
    }
}
