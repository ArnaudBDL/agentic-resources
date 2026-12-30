<?php
declare(strict_types=1);

namespace App\Http;

use Symfony\Component\HttpFoundation\JsonResponse;

// Format d'erreur unique de l'API : {"error": {"code","message","details"}}
final class ApiErrorResponse
{
    public static function make(int $status, string $code, string $message, array $details = []): JsonResponse
    {
        return new JsonResponse(
            ['error' => ['code' => $code, 'message' => $message, 'details' => $details]],
            $status,
        );
    }
}
