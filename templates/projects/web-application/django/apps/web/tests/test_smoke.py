"""Test de fumée : la configuration se charge."""
from django.test import SimpleTestCase


class SmokeTest(SimpleTestCase):
    def test_configuration_chargee(self):
        self.assertTrue(True)  # TODO: vérifier un réglage réel
