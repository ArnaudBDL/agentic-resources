# Template — Application web PHP sans framework

> Statut : draft / experimental. Squelette non testé en production :
> le vérifier sur le projet créé avant tout usage réel.

## Ce que c'est

Point de départ d'une application web PHP **sans framework**, avec
front controller unique, routeur à routes nommées, contrôleurs,
vues PHP, layouts et composants partagés, et SCSS par défaut.
L'architecture est imposée par la bibliothèque ; l'interview de
cadrage choisit les versions et les options, pas la structure.

## Où va ce squelette

Le contenu de ce dossier (hors ce README) **est le contenu de
`apps/web/`** dans la racine de projet imposée :

```text
<projet>/
  .git/
  .ai/            dossier de travail de l'agent
  apps/
    web/          <-- tout le squelette ci-dessous
      public/     seul dossier exposé par le serveur web
      src/
      views/
      assets/scss/
      config/
      composer.json
      .env.example
  docker/
  docs/           <-- y copier docs/commandes.md du squelette
```

Ne jamais exposer la racine du projet ni `apps/web/` : le document
root du serveur (ou du conteneur) pointe sur `apps/web/public/`.

## Placeholders à trancher à l'interview

| Placeholder | Signification |
|---|---|
| `<version-php>` | Version PHP choisie à l'interview (ex. dans `composer.json`, `platform` / `require.php`) |
| `<nom-du-projet>` | Nom Composer `vendor/projet`, namespace racine `App\` à adapter si besoin |
| `<version-sass>` | Version de l'outil SCSS si compilation hors PHP |
| `<url-de-base>` | URL publique, sans slash final, dans `.env` (`APP_URL`) |

Aucune version n'est figée dans ce template : les remplacer au
moment de la création, puis les verrouiller dans le projet créé
(`composer.lock`, image Docker épinglée).

## Structure du squelette

- `public/index.php` — front controller : charge l'autoload,
  la configuration et les routes, dispatch, émet la réponse.
- `src/Router.php` — routes nommées, paramètres typés
  (`{id:int}`, `{slug:slug}`, `{nom}`), génération d'URL par nom,
  réponses 404 et 405 (avec en-tête `Allow`) distinctes.
- `src/Request.php`, `src/Response.php` — objets requête/réponse
  minimaux, sans superglobales dans les contrôleurs.
- `src/Controller/` — contrôleur de base (rendu de vue, redirection)
  et contrôleur d'exemple `HomeController`.
- `src/View/View.php` — rendu de vues avec layout, échappement
  `e()`, génération d'URL `url()` depuis les routes nommées.
- `views/layouts/` — `main.php` assemble `header.php` et
  `footer.php` (top bar, sidebar, breadcrumb, drawer, loader :
  ajouter ici, jamais dans les pages).
- `views/components/` — composants partagés : `alert.php`,
  `toast.php` (modal, accordéon, carousel : même endroit).
- `views/errors/` — pages 404 et 405.
- `assets/scss/` — `main.scss` importe variables, layouts et
  composants ; compilé vers `public/css/main.css`.
- `config/` — `config.php` (lecture de l'environnement) et
  `routes.php` (déclaration des routes nommées).
- `.env.example` — clés **vides** uniquement ; le vrai `.env`
  reste hors dépôt.

## Règles non négociables

1. Toute URL interne est générée par le nom de route
   (`url('home')`), jamais écrite en dur dans une vue.
2. Tout affichage de donnée passe par `e()` (échappement HTML).
3. Un contrôleur ne lit ni `$_GET`/`$_POST` ni `$_SERVER`
   directement : il reçoit une `Request`.
4. Aucun secret dans le dépôt : `.env` ignoré par Git,
   `.env.example` ne contient que des clés vides.
5. SCSS par défaut ; pour un petit site statique, l'interview
   peut arbitrer CSS simple — le noter dans les décisions (MADR).
6. Une responsabilité par fichier ; pas de logique métier dans
   les vues ni dans le front controller.

## Démarrage (après copie dans `apps/web/`)

Voir `docs/commandes.md` (aide-mémoire à copier dans `docs/` du
projet) : installation Composer, serveur de développement PHP,
compilation SCSS, vérifications. En résumé : copier `.env.example`
en `.env`, remplir les valeurs localement, `composer install`,
servir `public/`.

## Décisions d'interview à enregistrer

Version PHP, outil SCSS (ou CSS simple), base de données éventuelle,
hébergement (Docker sous `docker/`), compte utilisateur ou non
(voir le template compagnon `user-account/`), langue(s) des vues.
Chaque arbitrage structurant donne lieu à un ADR (format MADR).

## Limites

Pas d'ORM, pas de moteur de templates externe, pas d'injection de
dépendances : si le projet grandit au-delà (API riche, files
d'attente, admin complexe), réévaluer un framework plutôt
qu'empiler des couches maison. Génération non destructive :
ne jamais écraser un `apps/web/` existant sans feu vert humain.
