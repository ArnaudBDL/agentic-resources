"""Test de fumée de l'endpoint de santé."""
from app import create_app


def test_health():
    client = create_app({"TESTING": True}).test_client()
    assert client.get("/health").get_json() == {"status": "ok"}
