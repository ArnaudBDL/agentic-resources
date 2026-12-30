"""Test de fumée de la commande d'exemple."""
from typer.testing import CliRunner

from paquet.main import app

runner = CliRunner()


def test_saluer():
    result = runner.invoke(app, ["saluer", "test"])
    assert result.exit_code == 0
    assert "Bonjour test" in result.output
