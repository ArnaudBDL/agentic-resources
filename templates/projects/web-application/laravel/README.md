# Template — Application web Laravel

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'application web Laravel : vues Blade avec layouts et
composants partagés, SCSS, entité User imposée (login = adresse e-mail
unique, mémo anti-phishing, genre optionnel selon l'application),
contrôleurs fins et logique en services.

## Arborescence du squelette

```text
composer.json  .env.example
routes/web.php
app/Models/User.php
database/migrations/<date>_add_user_identity_fields.php
resources/views/{layout/site,layout/admin,components/<composant>,pages/site/<page>,pages/admin/<page>,pages/errors}/
resources/scss/app.scss
```

## Architecture imposée

- Contrôleurs fins : valider (Form Requests), appeler un service,
  retourner une vue ou une redirection. Aucune règle métier dedans.
- Vues Blade, découpage imposé : `resources/views/layout/site/` et
  `layout/admin/` (header/footer appartiennent au layout, pas de
  `partials/`), `components/<composant>/` pour les partagés (toast
  fourni, modal, alerte, accordéon, carousel),
  `pages/site/<page>/` (dont `homepage/`), `pages/admin/<page>/`,
  `pages/errors/`. Admin par défaut : évaluer et demander à
  l'initialisation si elle est nécessaire.
- Messages flash de session rendus en toast par le composant dédié.
- Assets sources dans `assets/` (`scss/`, `images/`, `fonts/`,
  `video/`, `audio/`, `scripts/` si nécessaire) compilés/copiés vers
  `public/` par Vite ou Webpack (choix à l'initialisation) ; écart
  documenté si l'outillage du framework impose `resources/`.
- Migrations dans `database/migrations/` (hors `src/`/`app/`),
  nommage du framework ; projet généré complet : CI/CD GitHub
  Actions présent, `docker/` rempli ou écart explicite signalé ;
  jamais de message d'infrastructure au visiteur, même en démo.
- User : `email` unique = login, mot de passe haché par le framework,
  `anti_phishing_memo` nullable (terme connu du seul utilisateur,
  retranscrit dans les e-mails de l'application, emplacement début/fin
  configurable par projet, renseigné dans l'espace profil, barre
  d'alerte tant qu'il est vide, inscription légère), `gender` nullable
  parmi femme / homme / non-binaire / autre / je préfère ne pas
  répondre, seulement si l'application le demande.
- Routes nommées systématiquement, groupes par domaine, middleware
  d'authentification sur tout ce qui n'est pas public.
- Migrations versionnées, seeders génériques sans donnée réelle,
  aucun secret dans le dépôt (`.env.example` clés vides).
- Tests : feature tests sur les parcours critiques, unitaires sur les
  services.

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
composer install
php artisan migrate
php artisan serve
php artisan test
```

## Décisions à trancher à l'interview

- Versions PHP / Laravel / base de données : `<version>` à remplacer.
- Outil de build front (Vite ou autre) et bibliothèque UI éventuelle.
- Genre demandé ou non ; emplacement du mémo dans les e-mails.
- File d'attente, envoi d'e-mails et stockage de fichiers selon besoin.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.example` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
