<?php
declare(strict_types=1);

namespace App\Controller\Api;

use App\Http\Pagination;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

// Contrôleur fin : entrée -> service -> sortie. Exemple générique.
final class CatalogueController
{
    #[Route('/catalogue', name: 'api_catalogue_list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $pagination = Pagination::fromRequest($request);
        // TODO: appeler le service de domaine et sérialiser ses résultats.
        return new JsonResponse($pagination->envelope([], 0));
    }
}
