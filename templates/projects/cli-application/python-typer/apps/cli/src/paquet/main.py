"""Point d'entrée CLI Typer — squelette."""
import typer

app = typer.Typer(help="<description-de-l-outil>")


@app.command()
def saluer(nom: str = "monde") -> None:
    """Exemple de commande à remplacer par le domaine réel."""
    typer.echo(f"Bonjour {nom}")


if __name__ == "__main__":
    app()
