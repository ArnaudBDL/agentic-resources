"""URLs racine — squelette à compléter par domaine."""
from django.contrib import admin
from django.urls import path

urlpatterns = [
    path("admin/", admin.site.urls),
    # TODO: inclure les URLs de chaque application de domaine.
]
