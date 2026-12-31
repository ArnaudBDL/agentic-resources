---
name: backend-structure
description: Architecture Backend Commune
status: draft
maturity: experimental
---

# Architecture Backend Commune

## Objectif

Définir le squelette partagé des applications backend, quel que
soit le langage ou le framework : les responsabilités à séparer,
leur rôle, et la façon dont elles se déclinent selon la stack.

Cette convention est le socle. Chaque stack la décline dans sa
propre convention, qui précise les noms de répertoires et les
mécanismes du framework :

- Node.js : `conventions/architecture/nodejs/backend-structure.md`
- Symfony : `conventions/frameworks/symfony.md`
- PHP sans framework : `conventions/languages/php.md`

Préséance : ce socle fait foi sur les règles communes
(responsabilités à séparer), chaque déclinaison fait foi sur leur
traduction dans sa stack (répertoires, mécanismes). En cas d'écart
entre cette convention et une déclinaison, la déclinaison fait foi
pour sa stack, à condition que l'écart soit un choix du framework
et non une confusion de responsabilités.

## Périmètre

Elle s'applique aux applications backend avec interface HTTP
(rendu serveur ou API). Elle ne s'impose pas aux scripts simples,
aux outils CLI autonomes ni aux projets frontend.

## Le squelette commun

Une application backend se découpe selon les responsabilités
suivantes. Toutes ne sont pas présentes dans tous les projets :
ne créer que les couches nécessaires aux responsabilités
réellement présentes.

```text
point d'entrée
routage
contrôleurs
services            (logique métier)
repositories        (accès aux données)
modèles / entités   (concepts du domaine)
sécurité            (authentification, autorisation)
événements          (réactions aux faits métier ou système)
commandes           (tâches CLI du projet)
configuration
vues                (pages et composants, si rendu serveur)
ressources statiques
```

Ce découpage se retrouve, sous des noms propres à chaque stack,
dans une application PHP sans framework (point d'entrée unique,
table de routes, contrôleurs, vues, services, configuration),
dans une application Symfony (contrôleurs, entités, repositories,
formulaires, templates) comme dans une application Node.js
(routes, contrôleurs, services, repositories, modèles, sécurité,
événements, commandes, configuration, vues).

## Responsabilités

### Point d'entrée

Le fichier par lequel toute requête entre : il charge la
configuration, prépare les dépendances et démarre le traitement
(ou le serveur). Il ne contient aucune logique métier.

Lorsque la stack le permet, séparer le démarrage du serveur de
l'assemblage de l'application, afin que les tests puissent charger
l'application sans effets de bord liés à l'écoute réseau.

### Routage

Déclare les chemins et méthodes HTTP et les associe aux
contrôleurs. Le routage décrit le transport HTTP, pas les règles
métier. Sa forme dépend de la stack : table de routes explicite,
attributs sur les contrôleurs, ou fichiers de routes.

### Contrôleurs

Traitent les requêtes et préparent les réponses : contrôle
d'accès, récupération des entrées, appel aux services ou aux
repositories, choix de la réponse (vue, redirection, JSON).

Un contrôleur orchestre ; il ne concentre ni la logique métier
réutilisable ni les requêtes de persistance. Ce qui sert à
plusieurs contrôleurs descend dans un service ou une classe
de base commune.

### Services

Contiennent les opérations métier et la coordination des cas
d'utilisation : calculs, règles, enchaînements, appels à des
services externes. Un service ne dépend pas des détails HTTP
lorsque cela peut être évité : le contrôleur lui passe des
valeurs, pas la requête entière.

### Repositories et accès aux données

Isolent la persistance : requêtes, lectures et écritures sur une
entité ou un agrégat. Le contrôleur et les services demandent des
données au repository, ils n'écrivent pas de requêtes eux-mêmes.

Ne pas ajouter une couche de repositories qui ne fait que recopier
les appels d'un ORM ou d'un modèle existant sans apporter de
séparation utile. Si la bibliothèque de persistance couvre déjà
cette responsabilité, ne pas la dupliquer.

### Modèles et entités

Représentent les concepts du domaine et, selon la stack, leur
mapping de persistance. Le terme exact (modèle, entité) et ce
qu'il recouvre dépendent de l'ORM ou de l'architecture choisie :
le projet doit préciser son usage et éviter de confondre modèle
métier et accès aux données.

### Sécurité

Authentification (qui est l'utilisateur) et autorisation (ce
qu'il a le droit de faire). Les mécanismes intégrés au cycle HTTP
(middlewares, pare-feu du framework) portent les contrôles
transversaux ; les règles propres au domaine (périmètre d'accès,
propriétaire des données) sont vérifiées explicitement là où
elles s'appliquent, en premier dans le traitement.

Éviter de dupliquer la même règle d'accès dans plusieurs couches.
Les secrets ne vivent ni dans le code ni dans la configuration
versionnée : ils relèvent des policies de sécurité applicables.

### Événements

Traitent ce qui réagit à un fait (métier ou système) sans faire
partie du traitement principal : notifications, journaux,
synchronisations. N'introduire un système d'événements que si le
projet l'utilise effectivement ; un appel direct à un service
suffit souvent.

### Commandes

Les tâches CLI propres au projet (imports, nettoyages, envois
périodiques), distinctes du démarrage du serveur et des scripts
du gestionnaire de paquets. Une commande appelle les mêmes
services que les contrôleurs ; elle ne duplique pas la logique
métier.

### Configuration

Paramètres de l'application et de ses environnements, séparés du
code, dans un répertoire **`config/`** à la racine de l'application :
configuration de l'app, configuration du routage (`config/routes…`),
réglages par environnement. Le fichier de démarrage (`server.js`,
front controller…) ne fait que démarrer : **aucun élément de
configuration n'y vit**. Les valeurs sensibles viennent de
l'environnement (`.env` + module `dotenv` côté Node, équivalent de la
stack ailleurs) ; `.env.dist` versionné, clés vides seulement.

Le **fichier de routage est lisible et vérifiable** : on doit pouvoir
contrôler toute la navigation du projet en le lisant, sans ouvrir
chaque contrôleur. Chaque fonctionnalité est **localisable** : même
nom de domaine d'une couche à l'autre (routes, contrôleur, service,
vues), de sorte qu'on sache immédiatement où une fonctionnalité est
gérée — par exemple un panier : routes, contrôleur, service et vues
portent le même nom de domaine, à un endroit évident.

### Base de données hors `src/`

Les migrations SQL vivent **hors de `src/`** et **hors de
`.database/`** (`.database/` racine = données de la base, volume
ignoré par Git, aucune source versionnée) : dans `app/database/migrations/`,
`app/database/fixtures/`, `app/database/seeds/` (un fichier par
métier), et seeds si des données initiales sont
nécessaires. Jamais de fichier de migration dans le code source
applicatif. Nommage
générique provisoire en attendant la syntaxe maison du mainteneur :
un fichier par migration, préfixe d'ordre croissant et nom explicite
(exemple générique : `0001_create_users.sql`) — **format provisoire,
à remplacer par la syntaxe du mainteneur dès qu'elle est transmise**,
sans l'inventer entre-temps. Quand le framework impose son
emplacement (migrations du framework), on suit le framework et on
documente l'écart.

### Vues et ressources statiques

En rendu serveur, les vues se séparent en pages (une par écran
ou par action) et composants réutilisables, au-dessus de
squelettes de page communs. Les ressources statiques (styles,
scripts, images) vivent à part des vues. L'organisation détaillée
relève de `conventions/general/view-organization.md` et de la
convention du framework.

## Fixtures et seeds obligatoires

Tout projet **avec base de données** livre, dès la génération :

- des **fixtures** (données de développement et de test) et, si
  besoin, un **seed** de données initiales, séparés des migrations de
  schéma et idempotents (rejouables sans doublon) ;
- le **catalogue et les données métier vivent en base de données**,
  pas en dur dans le code : une migration sans aucun `INSERT` ni
  fixture qui peuple les tables livrées est un défaut — l'application
  générée doit montrer ses données, pas un catalogue codé en dur
  dans les sources ;
- une **commande documentée** pour charger les fixtures (README et
  aide-mémoire des commandes), vérifiée avant livraison.

Emplacement : emplacement natif de la stack (Symfony :
`src/DataFixtures/` ; Laravel : `database/seeders/`) ou, hors
framework, `database/fixtures/` et `database/seeds/` à la racine du
projet, hors `src/` et hors `.database/` (données, ignorées par Git).

### Comptes fictifs de développement (défaut maison)

Quand le projet a des comptes, les fixtures créent trois profils
fictifs de développement :

| E-mail | Rôle |
|---|---|
| `john@doe.com` | admin |
| `bob@doe.com` | user |
| `jane@doe.com` | contributrice |

Mot de passe de développement commun, documenté comme tel dans le
README du projet : `dev-password`. **Comptes fictifs de
développement uniquement : jamais en production**, jamais sur un
environnement exposé, à supprimer ou désactiver avant toute mise en
production — c'est signalé dans le README et dans la commande de
chargement des fixtures.

## Code aéré et commenté simplement

Le code généré est **aéré et commenté simplement**, quelle que soit
la stack : sections séparées par des lignes vides, un **commentaire
court en tête de chaque bloc logique** qui dit ce que fait le bloc et
donne un repère à l'œil humain. Pas de paraphrase ligne à ligne, pas
de commentaire qui répète le code : le commentaire titre le bloc, le
code dit le détail. Même discipline dans les fichiers de
configuration et d'infrastructure commentés. Voir aussi
`conventions/general/formatting.md`.

## Messages publics

**Jamais de message d'infrastructure au visiteur**, même en démo ou
sur un site fictif : pas de « serveur SMTP non configuré », pas de
détail de configuration, de chemin, de driver ou d'état interne dans
une page publique. Le visiteur voit un message public neutre
(« L'inscription est momentanément indisponible, réessayez plus
tard. ») ; le détail technique va dans les **logs** et dans le
**README** du projet, où l'exploitant le lira.

## Projet généré complet

Un projet généré est livré **complet ou avec ses écarts explicites** :

- workflow **CI/CD GitHub Actions présent** dès la génération
  (voir `conventions/devops/github-actions.md`) ;
- `docker/` **rempli** : base de données démarrable, un fichier
  compose complet par environnement — jamais un répertoire `docker/`
  vide livré sans explication ;
- fixtures/seeds livrés et commande de chargement documentée
  (projet avec base de données) ;
- `.env.dist` présent (clés vides), fichier de routage lisible,
  instructions de démarrage vérifiées dans le README.

Tout élément absent est un **écart explicite signalé** dans le plan et
le README (« pas de Docker parce que… », « CI à brancher quand… »),
jamais un dossier vide ou un silence.

## Organisation par domaine

À l'intérieur d'une couche, organiser par domaine fonctionnel
lorsque le projet grandit : le même nom de domaine se retrouve
d'une couche à l'autre (contrôleurs, entités, repositories,
vues), ce qui rend un périmètre fonctionnel localisable sans
recherche.

Pour un petit projet, une couche plate suffit. Le passage au
découpage par domaine se fait quand la couche devient difficile
à parcourir, pas par anticipation.

## Sens des dépendances

Le flux habituel d'une requête descend les couches, sans remonter :

```text
routage → contrôleur → service → repository → persistance
                    ↘ vue / réponse
```

- Une couche ne dépend que des couches situées sous elle ou au
  même niveau transversal (configuration, sécurité).
- Les modèles et entités ne dépendent ni des contrôleurs ni des
  vues.
- Une règle métier ne vit qu'à un seul endroit : si deux couches
  semblent la porter, l'une des deux doit déléguer.

## SOLID et DRY dans le squelette

Point de vigilance transverse (`conventions/general/code-principles.md`) :
le découpage en couches est la déclinaison backend de **SOLID** —
responsabilité unique par couche et par fichier, extension par
ajout d'une implémentation plutôt que modification du stable,
contrats petits aux frontières (services, repositories),
dépendances injectées et sens descendant ci-dessus (inversion :
le métier ne dépend pas des détails d'infrastructure). **DRY** :
une règle métier, une constante, une liste vivent à un seul
endroit (source unique de vérité) ; extraction à la troisième
occurrence (règle de trois), jamais d'abstraction prématurée
pour un seul usage.

## Règles d'adaptation

- Préserver l'organisation cohérente déjà utilisée par un projet
  existant ; le squelette sert aux nouveaux projets et aux ajouts.
- Ne pas créer toutes les couches par défaut. Une couche n'existe
  que si la responsabilité existe et mérite d'être séparée.
- Séparer une responsabilité lorsque cela améliore réellement la
  lisibilité, les tests ou la maintenance.
- Adapter les noms aux conventions du framework ou des
  bibliothèques utilisées ; la responsabilité compte, pas le nom
  du répertoire.
- Éviter les fichiers fourre-tout (type `utils/`) pour des
  responsabilités métier identifiables ; un utilitaire générique
  sans domaine peut y vivre, une règle métier non.
- Éviter de dupliquer une même règle métier ou une même
  responsabilité dans plusieurs couches.
- Ne pas ajouter de couche architecturale sans besoin
  identifiable.

## Principe fondamental

Chaque responsabilité a une place identifiable, la même d'une
stack à l'autre sous des noms différents. Changer de framework
change les noms et les mécanismes, pas le découpage : point
d'entrée, routage, contrôleurs, services, accès aux données,
modèles, sécurité, configuration, vues.

## Couches, configuration, routes, tests, base (complément bloquant)

- **`src/` structuré obligatoire** : couches controllers /
  services / models (ou équivalent stack : Controller / Service /
  Entity+Repository…) présentes et utilisées ; jamais `src/` plat
  ou vidé de ses couches, jamais la logique dans les routes, les
  vues ou le fichier de démarrage (bootstrap seulement).
- **`config/` déclaratif uniquement** : valeurs et déclarations,
  aucune exécution, aucune connexion base de données, aucun effet
  de bord à l'import. Exécution dans `src/` (bootstrap, services).
- **Routes uniquement dans `config/routes`** (fichier ou dossier
  découpé par surface), jamais `src/Routes` ni équivalent ; toute
  la navigation vérifiable depuis cette déclaration. Framework à
  attributs imposés : index de routes lisible maintenu/généré,
  écart tracé.
- **Tests découpés par domaine/fonctionnalité**, structure miroir
  du code ; jamais tous les tests en un seul fichier.
- **Données de la base à la racine `.database/`** (volume ignoré
  par Git, aucune source versionnée), jamais buildée dans le
  fichier de démarrage ni dans `app/` ; migrations, fixtures,
  seeds à l'emplacement natif de la stack ou dans `database/`
  racine, hors `src/` et hors `.database/`.
- **Rendu/API** : question d'initialisation SSR seul / SSR + API
  (défaut si API demandée, front SSR ne consommant pas l'API) /
  SPA + API / API seule, réponse au profil. Détail : convention
  `rendering-and-api-architecture`.
- **Multilingue FR/EN imposé**, langue par défaut configurable,
  textes externalisés, aucun texte en dur dans les vues.
