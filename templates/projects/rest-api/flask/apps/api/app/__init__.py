"""Fabrique d'application API Flask — squelette."""
from flask import Flask, jsonify


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)
    if config:
        app.config.update(config)

    @app.get("/health")
    def health():
        return jsonify(status="ok")

    # TODO: enregistrer les blueprints de ressources sous /api/v1.
    return app
