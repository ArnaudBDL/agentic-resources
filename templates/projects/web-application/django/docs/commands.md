# Aide-mémoire des commandes — Application web Django

> Documentation légère du quotidien ; adapter après l'interview.

```bash
python -m venv .venv && .venv/bin/pip install -e .
python manage.py migrate
python manage.py runserver
python manage.py test
```

- Versions retenues : <version> (à noter ici une fois choisies)
- Déploiement : feu vert humain avant publication.

```bash
# Manifeste front (apps/web/package.json) : sass, @tabler/icons, compilateur retenu
npm install
npm run build:css   # assets/scss/main.scss -> répertoire static/ servi
npm run watch:css
```
