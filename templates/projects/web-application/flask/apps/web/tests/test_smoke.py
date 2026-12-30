"""Test de fumée : l'application se crée."""
from app import create_app


def test_application_se_cree():
    assert create_app({"TESTING": True}) is not None
