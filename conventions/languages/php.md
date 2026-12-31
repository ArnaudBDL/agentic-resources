---
name: php
description: Convention PHP
status: draft
maturity: experimental
---

# Convention PHP

## Objectif

Définir le style et l'organisation du code PHP écrit sans
framework : structure homemade type micro-MVC, nommage et
présentation du code.

Cette convention concerne uniquement le PHP sans framework.
Un projet Symfony suit sa propre convention
(`conventions/frameworks/symfony.md`) : ne pas appliquer la
présente structure à un projet Symfony, ni l'inverse.

Elle décline pour PHP le squelette backend commun défini par
`conventions/architecture/general/backend-structure.md`.

## Périmètre

Elle s'applique aux sites et applications PHP sans framework,
avec ou sans Composer selon le projet. Elle ne s'impose pas aux
scripts ponctuels d'une page, qui gardent toutefois le style de
code décrit plus bas.

## Structure de référence

```text
www/
├── public/
│   └── index.php          point d'entrée unique
├── core/
│   ├── root.php           bootstrap
│   ├── routing.php
│   ├── environment.php
│   └── dbconnect.php
├── config/
│   └── routes.php         table de routes
├── src/
│   ├── controllers/
│   ├── views/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── components/
│   │   └── errors/
│   └── services/
├── utils/
└── data/
```

Cette structure est illustrative. Ne créer que les répertoires
nécessaires aux responsabilités réellement présentes dans le
projet.

## Responsabilités

### Point d'entrée et bootstrap

- `public/index.php` est le seul fichier exposé au web. Il charge
  le bootstrap (`core/root.php`) et rien d'autre : pas de logique
  métier, pas de HTML.
- Le bootstrap assemble l'application : configuration,
  environnement, connexion aux données si besoin, puis routage.
- `core/` contient la mécanique du micro-MVC : routage, détection
  d'environnement, connexion base de données, compilation
  éventuelle des assets. C'est le « framework maison » : petit,
  lisible, sans règle métier.

### Table de routes

- Les routes sont déclarées dans `config/routes.php`, en une table
  explicite : nom, chemin, cible `controleur:action`, méthodes
  HTTP admises.
- La route 404 est toujours déclarée en dernier : elle ne capte
  que ce qu'aucune autre route n'a pris.
- Une route se lit dans la table sans ouvrir le contrôleur ; le
  nom de route sert à générer les URL plutôt que d'écrire les
  chemins en dur dans les vues.

### Contrôleurs

- Un fichier par domaine ou par page dans `src/controllers/`,
  des fonctions nommées `<domaine>_<action>()`
  (par exemple `home_index()`).
- Un contrôleur prépare les données et choisit la vue ; il délègue
  les appels externes et la logique réutilisable aux services.
- Pas de HTML dans un contrôleur, pas de requête de données dans
  une vue.

### Vues

- `views/layouts/site/` et `views/layouts/admin/` : les squelettes de
  page de chaque espace (pluriel `layouts/` partout).
- `views/pages/site/<page>/` (dont `pages/site/homepage/`) et
  `views/pages/admin/<page>/` : un répertoire par page.
- `views/components/<composant>/` : un répertoire par composant
  partagé. Pas de `partials/`.
- `views/pages/errors/` : les pages d'erreur, dont la 404.
- Admin : par défaut on part du principe qu'il en faut une ;
  l'agent évalue et demande à l'initialisation si elle est
  nécessaire.
- Une vue affiche ce que le contrôleur lui a préparé. L'organisation
  détaillée relève aussi de
  `conventions/general/view-organization.md`.

### Services

- `src/services/` contient les accès et traitements réutilisables,
  en particulier les intégrations externes : un service par source
  (par exemple un service d'API externe), qui isole le reste du
  code du format de cette source.
- Les identifiants et paramètres d'une intégration (clé, identifiant
  d'événement, URL) vivent en configuration ou en environnement,
  pas en dur dans le service.

### Utilitaires

- `utils/` contient les petites fonctions transversales sans
  domaine : rendu de vue, génération d'URL, messages flash,
  redirection, langue de l'utilisateur.
- Une règle métier identifiable n'a pas sa place dans `utils/` :
  elle va dans un service ou un contrôleur.

### Configuration et données

- `config/` contient la configuration versionnée non sensible :
  routes, paramètres publics. Les secrets (identifiants de base
  de données, mots de passe) n'y vivent jamais en clair : ils
  relèvent de l'environnement et des policies de sécurité
  applicables. Un fichier d'exemple (`*-sample.php`) documente la
  forme attendue sans contenir de valeur réelle.
- `data/` peut contenir des données éditoriales simples en fichiers
  (par exemple JSON) lorsqu'une base de données serait
  disproportionnée. Dès que les données deviennent relationnelles
  ou modifiables en ligne, passer à une vraie persistance.

## Style de code

- Code découpé en sections commentées, avec des marqueurs
  constants d'un fichier à l'autre, pour repérer d'un coup d'œil
  où commence chaque partie (configuration, traitement, rendu).
  Le même découpage se retrouve dans les fichiers de
  l'infrastructure du projet lorsqu'ils sont commentés.
- Nommage explicite : un nom dit ce que contient la variable ou
  ce que fait la fonction, sans abréviation à deviner.
- Fonctions de contrôleur en `snake_case` préfixées par le
  domaine ; fichiers nommés comme ce qu'ils contiennent.
- Étapes d'un traitement numérotées ou titrées en commentaires
  lorsque l'enchaînement compte : le fichier se lit comme une
  procédure.
- Préférer du code simple et direct à une abstraction anticipée :
  sans framework, chaque couche ajoutée est une couche à
  maintenir soi-même.
- **SOLID et DRY** (`conventions/general/code-principles.md`) :
  contrôleur-fonction mince, règle métier dans un service à
  responsabilité unique, dépendances passées en paramètres
  plutôt qu'instanciées en dur, interfaces petites aux
  frontières (e-mail, paiement, stockage) ; une règle ou une
  constante à un seul endroit, extraction à la troisième
  occurrence, pas avant.

## Règles d'adaptation

- Préserver l'organisation cohérente déjà utilisée par un projet
  existant ; cette convention sert aux nouveaux projets et aux
  ajouts.
- Ne pas créer tous les répertoires de la structure de référence
  par défaut.
- Ajouter Composer et des bibliothèques lorsque le besoin est
  réel (envoi d'e-mails, HTTP client, gabarits), sans pour autant
  réorganiser le projet comme un framework.
- Si le projet grandit au point de réimplémenter un framework
  (routage complexe, ORM, formulaires, sécurité), envisager de
  passer à Symfony et à sa convention plutôt que d'épaissir le
  `core/` maison.
- Ne jamais versionner de secret, même dans un petit projet :
  la taille du projet ne change pas la règle.

## Principe fondamental

Un point d'entrée unique, une table de routes lisible, des
contrôleurs-fonctions, des vues séparées en pages et composants,
et un `core/` qui reste petit. Le code doit pouvoir être relu
entièrement par une seule personne, sections commentées à
l'appui, sans documentation externe.

## Base de données, assets, messages publics

- Migrations SQL **hors de `src/`** et hors `.database/`
  (`.database/` racine = données de la base, volume ignoré par
  Git) : `database/migrations/` à la racine du projet
  (+ `database/seeds/`, `database/fixtures/` si besoin), nommage
  générique provisoire en attendant la syntaxe maison du mainteneur.
- Assets sources dans `app/assets/` (`entries/` par zone, `scss/`,
  `images/`, `fonts/`, `video/`, `audio/`, `scripts/` si
  nécessaire), au même niveau que `public/` et `src/`,
  compilés/copiés vers `public/` par Vite ou Webpack (choix à
  l'initialisation).
- Jamais de message d'infrastructure au visiteur, même en démo :
  message public neutre, détail technique dans les logs et le README.
