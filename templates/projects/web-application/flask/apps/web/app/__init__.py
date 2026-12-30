"""Fabrique d'application Flask — squelette."""
from flask import Flask


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)
    if config:
        app.config.update(config)
    # TODO: enregistrer les blueprints de domaine ici.
    return app
