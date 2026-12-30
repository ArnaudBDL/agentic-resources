"""Point d'entrée FastAPI — squelette."""
from fastapi import FastAPI

app = FastAPI(title="<nom-du-projet>", version="<version>")


@app.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}

# TODO: monter les routeurs de domaine sous /api/v1.
