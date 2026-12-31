---
name: symfony
description: Convention Symfony
status: draft
maturity: experimental
---

# Convention Symfony

## Objectif

Définir une organisation de référence pour les applications Symfony :
structure du code par domaine, entités Doctrine, contrôleurs CRUD,
routes et templates Twig.

Cette convention décrit la déclinaison Symfony du squelette backend
commun défini par
`conventions/architecture/general/backend-structure.md`. Elle s'appuie
sur les conventions du framework et de Doctrine sans les dupliquer :
là où Symfony propose déjà une organisation, c'est elle qui fait foi.

## Périmètre

Elle s'applique aux applications Symfony avec rendu serveur (Twig)
et persistance Doctrine. Une API seule, sans templates, n'en retient
que la structure, les entités et les contrôleurs.

La convention PHP sans framework
(`conventions/languages/php.md`) ne s'applique pas ici : un projet
Symfony suit la présente convention.

## Structure du code : par domaine dans chaque couche

Le code est organisé en couches, et chaque couche est subdivisée
par domaine fonctionnel. Le même nom de domaine se retrouve d'une
couche à l'autre, ce qui rend un périmètre fonctionnel localisable
sans recherche :

```text
src/
├── Controller/
│   ├── Business/
│   ├── Customer/
│   ├── Product/
│   └── DashboardController.php
├── Entity/
│   ├── Business/
│   ├── Customer/
│   └── Product/
├── Form/
│   ├── Business/
│   ├── Customer/
│   └── Product/
├── Repository/
│   ├── Business/
│   ├── Customer/
│   └── Product/
├── DataFixtures/
│   ├── Business/
│   ├── Customer/
│   └── Product/
├── Enum/
├── Event/
├── Interfaces/
├── Provider/
├── Services/
├── Trait/
├── Twig/
└── Type/
```

Règles :

- Un domaine = un sous-répertoire de même nom dans chaque couche
  concernée (`Controller/`, `Entity/`, `Form/`, `Repository/`,
  `DataFixtures/`).
- Un contrôleur transversal sans domaine propre (tableau de bord,
  page d'accueil) reste à la racine de `Controller/`.
- Les couches transversales gardent un rôle unique et identifiable :
  `Enum/` pour les énumérations, `Event/` pour les événements,
  `Interfaces/` pour les contrats, `Provider/` pour les classes de
  base et fournisseurs partagés, `Services/` pour la logique métier
  réutilisable, `Trait/` pour les comportements partagés entre
  entités ou contrôleurs, `Twig/` pour les extensions Twig,
  `Type/` pour les types Doctrine personnalisés.
- Ne créer un sous-répertoire de domaine que lorsqu'il contient du
  code. Ne pas créer toutes les couches par défaut : une couche
  n'existe que si la responsabilité existe dans le projet.

## Entités Doctrine

- Mapping en attributs PHP 8 (`#[ORM\Entity]`, `#[ORM\Column]`, …),
  pas en annotations ni en XML/YAML, sauf contrainte du projet.
  `repositoryClass` explicite sur `#[ORM\Entity]`.
- Chaque colonne est entièrement explicite : nom (protégé entre
  backticks si mot réservé), `type` (`Types::…`), `length` quand le
  type en a une, `nullable` écrit même quand il vaut `false`.
  Propriété typée, docblock `@var` quand il apporte le type métier,
  getter typé, setter typé retournant `static` (chaînable).
- Identifiant UUID (générateur Ramsey UUID) plutôt qu'un entier
  auto-incrémenté, lorsque le projet l'a adopté : l'identifiant est
  stable, non devinable et générable avant insertion.
- Nom de table explicite dans l'attribut `#[ORM\Table]`, noms de
  colonnes explicites en `snake_case` dans chaque `#[ORM\Column]`.
  Le schéma en base ne dépend pas des règles de nommage implicites
  de Doctrine : ce qui est écrit dans l'entité est ce qui existe
  en base.
- Les valeurs énumérées contraintes en base le sont explicitement
  (par exemple `columnDefinition` pour un `ENUM` MySQL), en cohérence
  avec l'énumération PHP correspondante dans `Enum/`.
- La classe est découpée en sections commentées, dans un ordre
  constant : identifiants, informations propres à l'entité,
  relations, puis séparateur et getters/setters dans les mêmes
  sections. Exemple de marqueurs : `// ID's`, `// INFOS`,
  `// RELATIONSHIPS`. Le même découpage se retrouve d'une entité
  à l'autre : repères visuels pour l'œil humain.
- Relations : déclarer explicitement le comportement de suppression
  et de cascade (`orphanRemoval`, `cascade`) plutôt que de le laisser
  implicite. Dans une application multi-tenant, chaque entité métier
  porte sa relation `ManyToOne` vers l'entité propriétaire
  (par exemple le business courant) ; cette relation fait partie
  du modèle, pas d'un filtre ajouté après coup.

## Contrôleurs et CRUD

### Classe de base maison

Les contrôleurs étendent une classe de base propre au projet
(type `ControllerProvider`, dans `Provider/`), elle-même fille
d'`AbstractController`. Elle factorise ce que tous les contrôleurs
partagent, par exemple :

- l'accès au contexte courant (business courant, client courant)
  dans une application multi-tenant ;
- la pagination des listes ;
- le tri des listes, piloté par une constante `SORTER` déclarée
  dans chaque contrôleur concerné.

La classe de base ne contient pas de logique métier propre à un
domaine : elle fournit le contexte et les mécanismes communs,
les contrôleurs gardent leurs actions.

### Actions CRUD

Chaque domaine expose les cinq actions usuelles, dans l'esprit
du Maker Symfony : `index`, `new`, `show`, `edit`, `delete`.

- Le corps de chaque action est découpé en étapes numérotées en
  commentaires, dans un ordre constant : contrôle d'accès,
  récupération des entités, pagination et tri, traitement du
  formulaire, réponse. Exemple : `// 1. Access checking`,
  `// 2. Entities`, `// 3. Pager & Sorter`. Une action se lit
  comme une procédure, étape par étape.
- Le contrôle d'accès et le périmètre (par exemple le business
  courant) sont vérifiés en premier, avant toute lecture ou
  écriture.
- La persistance passe par le repository du domaine
  (`save()` / `remove()`, avec flush explicite), pas par
  l'`EntityManager` directement dans le contrôleur.
- Après une écriture réussie, redirection en `303 See Other`
  vers la liste ou le détail : jamais de rendu direct en réponse
  à un POST.
- La suppression exige un jeton CSRF valide ; sans jeton, rien
  n'est supprimé.
- Les formulaires sont rendus avec `renderForm()` lorsque le
  projet suit cette convention du framework.

### Routes

- Routes déclarées en attributs sur les contrôleurs et leurs
  méthodes, pas en fichiers YAML/XML séparés.
- Préfixe de chemin et de nom au niveau de la classe, par exemple
  `#[Route('/product', name: 'app:product:')]`, puis suffixe par
  action. La liste peut compléter le préfixe pour former le
  pluriel (`Route('s')` sur `/product` donne `/products`).
- Noms de routes au format `app:<domaine>:<action>`
  (`app:product:index`, `app:product:new`, …). Le nom dit le
  domaine et l'action sans ouvrir le contrôleur.

## Repositories

- Un repository par entité, dans le sous-répertoire du domaine,
  étendant `ServiceEntityRepository`.
- Méthodes `save()` et `remove()` explicites, avec paramètre de
  flush, dans l'esprit du Maker : le contrôleur dit s'il veut
  flusher, le repository ne flushe pas en silence.
- Docblock `@extends` / `@method` pour le typage statique.
- Les requêtes spécifiques au domaine vivent dans le repository,
  pas dans le contrôleur ni dans un service générique.

## Formulaires

- Un form type par entité ou par cas d'usage, dans `Form/<Domaine>/`.
- Le formulaire ne contient que la définition des champs et leurs
  options ; la logique de traitement reste dans le contrôleur
  ou un service.

## Templates Twig

```text
templates/
├── base/
│   ├── front-office.html.twig
│   └── back-office.html.twig
├── layouts/
│   └── webapp/
│       ├── navbar.html.twig
│       ├── sidebar.html.twig
│       └── topbar.html.twig
├── components/
│   ├── brand/
│   ├── dropdown/
│   ├── flash/
│   ├── form/
│   ├── headers/
│   ├── menu/
│   ├── pager/
│   ├── svg/
│   └── theme/
├── pages/
│   └── <domaine>/
│       ├── index.html.twig
│       ├── new.html.twig
│       ├── show.html.twig
│       ├── edit.html.twig
│       ├── _form.html.twig
│       └── _delete_form.html.twig
└── emails/
```

- `base/` : les squelettes de page, un par grande zone de
  l'application, nommés comme les zones et comme les entrées
  d'assets : `front-office` (site public), `back-office`
  (administration/manager). Chaque base déclare `lang`, meta
  SEO/OG de base et l'entrée d'assets de sa zone, déclarée au
  bundler ; aucun style en ligne dans les pages.
- `layouts/` : les zones structurelles d'une base (barre de
  navigation, barre latérale, barre supérieure), regroupées
  par zone.
- `components/` : les éléments réutilisables, un sous-répertoire
  par famille de composant.
- `pages/<domaine>/` : les vues d'un domaine, nommées comme les
  actions du contrôleur (`index`, `new`, `show`, `edit`), avec
  les fragments partagés préfixés par `_` (`_form`,
  `_delete_form`).
- `emails/` : les templates d'e-mails, séparés des pages.

Un template de page ne contient pas de logique métier : il affiche
ce que le contrôleur lui a préparé.

## Services

- La logique métier réutilisable ou transversale vit dans
  `Services/` (par exemple un service de pagination, un service
  de numérotation), injectée par le conteneur.
- Un service ne dépend pas des détails HTTP (requête, session)
  lorsque cela peut être évité ; le contrôleur lui passe des
  valeurs, pas la requête entière.

## SOLID et DRY

`conventions/general/code-principles.md` : injection par le
conteneur (autowiring) plutôt qu'instanciation en dur,
interfaces aux frontières quand une deuxième implémentation
est réelle ou les tests l'exigent, contrôleurs minces, services
à responsabilité unique, entités sans logique d'infrastructure.
DRY : règle métier et constantes à un seul endroit, extraction
à la troisième occurrence ; la classe de base CRUD ne devient
pas un fourre-tout.

## Règles d'adaptation

- Préserver l'organisation cohérente déjà utilisée par un projet
  existant ; cette convention sert aux nouveaux projets et aux
  ajouts, pas à réorganiser l'existant sans raison.
- Adapter les noms de domaines au vocabulaire du projet ; la
  structure par domaine compte, pas les exemples cités ici.
- Le multi-tenant (business courant, relation propriétaire) ne
  s'applique que si le projet le requiert ; ne pas l'introduire
  par défaut.
- Ne pas ajouter de couche ou d'abstraction sans besoin
  identifiable. Un petit projet peut vivre avec moins de couches.
- Suivre les conventions du framework lorsqu'elles évoluent
  (par exemple le rendu de formulaire) plutôt que de figer une
  habitude d'une version donnée.

## Principe fondamental

Le même domaine se retrouve au même endroit dans chaque couche,
le schéma en base est écrit explicitement dans les entités, et
chaque action de contrôleur se lit comme une procédure en étapes.
La structure doit permettre de localiser un périmètre fonctionnel
sans recherche, et de prévoir où ira le prochain ajout.

## Structure de base, entités, assets (complément)

- Racine imposée commune : `docs/`, `docker/`
  (`containers/<rôle>/<technologie>/`, `environments/compose.yml`
  + surcouches, convention `docker` devops), `.database/`
  (données de la base, volume ignoré par Git, aucune source
  versionnée), `.github/` (workflows CI/CD obligatoires,
  agents/skills Copilot copiés en local), `.ai/`, `app/` portant
  le projet Symfony (différent à chaque projet) ; `.env.dist`
  racine comme modèle imposé, `.env` applicatif
  généré ou local, jamais commité avec des valeurs réelles.
- **`app/assets/`** pour tous les projets : `entries/` par zone
  (front-office / back-office), `controllers/` Stimulus si utilisé,
  `scss/` en partials découpés (tokens, base, layouts, composants,
  ui, thèmes, pages, shames), `images/`, `fonts/`, `videos/`,
  `audios/`, `scripts/` ; compilé/copié vers le répertoire servi
  (`public/build/` avec Webpack Encore ou équivalent), aucun CSS
  manuscrit servi, jamais un `styles.scss` monolithique, entrées
  référencées = entrées déclarées au bundler.
- **Entités** : une classe par entité dans `src/Entity/`, mapping
  Doctrine en attributs PHP 8, repository dédié dans
  `src/Repository/` par entité requêtée, aucune requête dans les
  contrôleurs ni les vues, logique métier dans `src/Service/`,
  contrôleurs minces dans `src/Controller/`. Login User = e-mail
  unique, mémo anti-phishing champ User chiffré au repos.
  Migrations à l'emplacement natif `app/migrations/`, fixtures
  dans `src/DataFixtures/`, données de la base dans `.database/`
  racine (volume ignoré par Git) : jamais de migration ni de
  fixture dans `.database/`.
- **Multilingue FR/EN** : traductions externalisées
  (`translations/`), aucun texte en dur dans les gabarits Twig,
  sélecteur de langue, `hreflang` aligné, langue par défaut
  configurable.
- Aucune bannière ni message de démonstration/infrastructure dans
  l'interface, même en démo. Maquette fournie = contrainte
  vérifiable, écart documenté.
