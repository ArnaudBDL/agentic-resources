# Express.js

## Répertoire des vues

Pour les vues rendues par Express, utiliser `views/` comme répertoire
conventionnel. Séparer ces fichiers des ressources statiques, conservées
dans `public/`.

Dans un projet existant, préserver le nom et l'organisation déjà établis.
Si les vues se trouvent dans un autre répertoire, configurer explicitement
leur chemin avec `app.set('views', ...)`.