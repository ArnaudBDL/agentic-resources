# Template — Application web Express + EJS

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter serveur Express avec vues EJS rendues côté serveur : layouts,
partials header/footer, messages flash affichés en toast, sessions.
Adapté aux applications simples où un framework front serait excessif.

## Arborescence du squelette

```text
package.json  .env.example
src/{app.js,server.js,routes/,middleware/}
views/{layouts/main.ejs,partials/,pages/home.ejs}
public/scss/main.scss
```

## Architecture imposée

- `src/app.js` construit l'application (middlewares, routes, vues),
  `src/server.js` ne fait que démarrer l'écoute : testable sans port.
- Vues : `views/layouts/` (layout principal), `views/partials/`
  (header, footer, toast), `views/pages/` (une page = un fichier).
  Aucune logique métier dans les templates EJS.
- Messages flash en session, rendus en toast par le partial dédié,
  consommés une seule fois puis effacés.
- Sessions : cookie `httpOnly`, `sameSite=lax`, `secure` en production,
  secret lu depuis l'environnement, jamais commité.
- **CSRF — TODO explicite, bloquant avant production** : brancher une
  protection CSRF sur tous les formulaires POST/PUT/DELETE (jeton par
  session vérifié par middleware) et ajouter le champ caché dans chaque
  formulaire. Le squelette ne l'implémente pas : ne pas déployer sans.
- SCSS compilé vers `public/css/` ; aucun CSS inline dans les vues.
- Erreurs : page d'erreur générique, détail journalisé côté serveur
  seulement, jamais de stack trace dans la réponse.
- Validation des entrées côté serveur systématique, échappement EJS
  (`<%= %>`) par défaut, `<%- %>` réservé aux partials de confiance.

## Règles communes imposées

- Racine du projet créé : `.git/`, `.ai/`, `apps/`, `docker/`, `docs/`.
  Ce starter se place dans `apps/<nom-application>/` sauf décision contraire
  consignée à l'interview de cadrage.
- Versions : choisies pendant l'interview, jamais figées ici. Remplacer
  chaque `<version>` par la version retenue, puis verrouiller (lockfile).
- Layouts (header, top bar, sidebar, footer, breadcrumb, drawer, loader)
  séparés des composants partagés (modal, toast, alerte, accordéon,
  carousel) quand l'application a une interface.
- SCSS par défaut ; CSS simple seulement si l'interview le retient pour un
  petit site statique.
- GitFlow maison : une branche par feature, merge dans `dev`, `main` =
  publication. Conventional Commits et Conventional Comments, SemVer et
  changelog, décisions en MADR, niveau ASVS/NIST selon le projet.
- Suivi des tâches sur GitHub, visible dans l'éditeur. Documentation légère :
  aide-mémoire des commandes dans `docs/`, pas de prose superflue.
- Génération non destructive : ne jamais écraser un fichier existant sans
  feu vert humain. Aucune publication, aucun déploiement, aucun push sans
  feu vert humain explicite.
- Aucun secret dans le dépôt : `.env.example` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker : un fichier compose complet par environnement (dev, test, prod),
  pas de compose de base bricolé par surcharges successives.

## Commandes (à adapter après choix des versions)

```bash
npm install
npm run dev        # développement avec rechargement
npm start          # production
npm run build:css  # compilation SCSS
```

## Décisions à trancher à l'interview

- Versions Node / Express / EJS : `<version>` à remplacer.
- Stockage de session (mémoire en dev seulement, magasin partagé en prod).
- Base de données éventuelle et ORM/query builder.
- Protection CSRF : bibliothèque retenue, à brancher avant production.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.example` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
