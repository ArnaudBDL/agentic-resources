<?php
declare(strict_types=1);

namespace App\Http;

use Symfony\Component\HttpFoundation\Request;

// Pagination homogène : ?page=1&per_page=20, plafond à configurer par projet.
final class Pagination
{
    public function __construct(
        public readonly int $page,
        public readonly int $perPage,
    ) {}

    public static function fromRequest(Request $request, int $maxPerPage = 100): self
    {
        $page = max(1, $request->query->getInt('page', 1));
        $perPage = min($maxPerPage, max(1, $request->query->getInt('per_page', 20)));
        return new self($page, $perPage);
    }

    public function envelope(array $data, int $total): array
    {
        return [
            'data' => $data,
            'pagination' => [
                'page' => $this->page,
                'per_page' => $this->perPage,
                'total' => $total,
                'pages' => $this->perPage > 0 ? (int) ceil($total / $this->perPage) : 0,
            ],
        ];
    }
}
