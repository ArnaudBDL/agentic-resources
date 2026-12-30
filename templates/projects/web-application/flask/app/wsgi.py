"""Point d'entrée WSGI — squelette pour le serveur de production."""
from app import create_app

app = create_app()
