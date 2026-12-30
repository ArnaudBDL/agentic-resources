"""URLs racine de l'API — squelette versionné."""
from django.http import JsonResponse
from django.urls import path


def health(_request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("api/v1/health", health),
    # TODO: inclure les URLs de chaque domaine sous api/v1/.
]
