"""Test de fumée de l'endpoint de santé."""
from django.test import SimpleTestCase


class HealthTest(SimpleTestCase):
    def test_health(self):
        response = self.client.get("/api/v1/health")
        self.assertEqual(response.json(), {"status": "ok"})
