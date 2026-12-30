# Express.js

## Périmètre et renvois

Cette note couvre uniquement les vues EJS d'Express (répertoire
et extension) ; ce n'est pas une convention de framework complète.
Pour la structure backend Node.js, voir
`conventions/architecture/nodejs/backend-structure.md` ; pour
l'organisation des vues en général, voir
`conventions/general/view-organization.md`.

## Répertoire des vues

Pour les vues rendues par Express, utiliser `views/` comme répertoire
conventionnel. Séparer ces fichiers des ressources statiques, conservées
dans `public/`.

Dans un projet existant, préserver le nom et l'organisation déjà établis.
Si les vues se trouvent dans un autre répertoire, configurer explicitement
leur chemin avec `app.set('views', ...)`.

## Extension des vues EJS

EJS utilise généralement l'extension `.ejs`. Un projet peut toutefois choisir
`.html` pour ses templates EJS. Dans ce cas, enregistrer explicitement le
moteur EJS pour cette extension et la définir comme moteur de vues Express :

```js
const ejs = require('ejs');

app.engine('html', ejs.renderFile);
app.set('view engine', 'html');
```

Les fichiers `.html` placés dans le répertoire des vues sont alors interprétés
par EJS ; ils ne sont pas servis comme des fichiers HTML statiques. Les fichiers
statiques restent dans le répertoire public de l'application.

Préserver l'extension déjà utilisée dans un projet existant. Ne pas imposer
`.ejs` ou `.html` sans tenir compte des conventions du projet et de la
configuration du moteur de rendu.