---
name: backend-structure
description: Node.js Backend Structure Convention
status: draft
maturity: experimental
---

# Node.js Backend Structure Convention

## Objectif

Définir une organisation de référence pour le code source des applications
backend Node.js, en séparant les responsabilités selon leur rôle dans
l'application.

Cette convention s'applique aux applications backend. Elle ne s'impose pas
aux scripts simples, aux outils CLI autonomes ni aux projets frontend.

Elle est la déclinaison Node.js du socle commun
`conventions/architecture/general/backend-structure.md`.
Préséance : le socle fait foi sur les règles communes
(responsabilités à séparer), la présente déclinaison fait foi
sur leur traduction Node.js (répertoires, mécanismes).

## Structure de référence

```text
project-root/
├── server.js          démarrage seul, aucune configuration
├── config/            config de l'app, config/routes… (routage lisible)
├── database/
│   ├── migrations/    migrations SQL, hors src/
│   └── seeds/         données initiales, si besoin
├── assets/            sources : scss/, images/, fonts/, video/,
│                      audio/, scripts/ si nécessaire
├── src/
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── validators/
│   ├── services/
│   ├── models/
│   ├── repositories/
│   ├── security/
│   ├── events/
│   │   ├── listeners/
│   │   └── subscribers/
│   └── commands/
├── views/             components/<composant>/, pages/site/<page>/,
│                      pages/admin/<page>/, pages/errors/,
│                      layouts/site/, layouts/admin/
└── public/            servi/compilé uniquement (assets compilés)
```

Cette structure est illustrative. Ne créer que les répertoires nécessaires
aux responsabilités réellement présentes dans le projet.

## Responsabilités

### `server.js`

Point d'entrée d'exécution situé à la racine du projet. Il ne fait
que **démarrer** : charger la configuration depuis `config/` (valeurs
sensibles via `.env` et le module `dotenv`), préparer les dépendances
requises, démarrer le serveur HTTP. **Aucun élément de configuration
ne vit dans `server.js`**, et aucune logique métier non plus.

### `src/app.js`

Configure et assemble l'application : routes, middlewares, gestion des erreurs
et dépendances nécessaires.

Il exporte l'application configurée sans démarrer le serveur HTTP, afin que
les tests puissent la charger sans effets de bord liés à l'écoute réseau.

### `routes/`

Déclare les chemins et méthodes HTTP, puis associe les traitements appropriés
aux middlewares et contrôleurs.

Les routes décrivent le transport HTTP, pas les règles métier.

### `controllers/`

Traite les requêtes et prépare les réponses. Un contrôleur délègue les
opérations métier aux services et l'accès aux données aux abstractions
appropriées.

Éviter d'y concentrer la logique métier ou les requêtes de persistance.

### `middleware/`

Contient les traitements transversaux liés au cycle des requêtes HTTP,
lorsque le framework utilisé propose ce mécanisme : authentification,
autorisation, validation commune ou gestion de contexte.

Un middleware ne doit pas remplacer les services métier.

### `validators/`

Contient les règles de validation et de normalisation des entrées lorsque
cette responsabilité est partagée ou suffisamment conséquente pour être
séparée des contrôleurs.

### `services/`

Contient les opérations métier et la coordination de cas d'utilisation.
Les services ne doivent pas dépendre directement des détails HTTP lorsque
cela peut être évité.

### `models/`

Représente les concepts et données du domaine ou les modèles fournis par
la bibliothèque de persistance choisie.

Le terme `model` peut désigner des responsabilités différentes selon l'ORM
ou l'architecture. Le projet doit préciser son usage et éviter de confondre
modèle métier et accès aux données.

### `repositories/`

Peut contenir les abstractions et implémentations d'accès aux données,
organisées par domaine ou type de persistance.

Ne pas ajouter une couche de repositories qui ne fait que recopier les appels
d'un ORM ou d'un modèle existant sans apporter de séparation utile. Si le
modèle de persistance couvre déjà cette responsabilité, ne pas la dupliquer.

### `security/`

Peut regrouper les mécanismes de sécurité propres au domaine applicatif,
tels que les politiques d'accès ou les services d'autorisation.

Les contrôles intégrés au cycle HTTP peuvent être appliqués par les
middlewares. Éviter de dupliquer les mêmes règles dans plusieurs couches.

### `events/listeners/` et `events/subscribers/`

Peuvent accueillir les traitements réagissant aux événements lorsque
le projet utilise effectivement ce mécanisme.

Un listener traite un événement ou un type d'événement. Un subscriber déclare
les événements auxquels il s'abonne lorsque la bibliothèque utilisée fournit
ce modèle. Les noms et responsabilités exacts dépendent de la bibliothèque.

Ne pas introduire un système d'événements sans besoin réel dans le projet.

### `commands/`

Peut contenir les commandes CLI propres au projet, distinctes du démarrage
du serveur et des scripts gérés par le gestionnaire de paquets.

### `config/`, `database/` et `assets/` (racine de l'application)

- `config/` : configuration de l'application et du routage
  (`config/routes…`, lisible pour vérifier toute la navigation).
  Valeurs sensibles par `.env` + `dotenv` ; `.env.dist` clés vides.
- `database/migrations/` (et `database/seeds/`, `database/fixtures/`
  si besoin) à la racine du projet : migrations SQL **hors de
  `src/`** et hors `.database/` (`.database/` racine = données de
  la base, volume ignoré par Git), nommage générique provisoire en
  attendant la syntaxe maison du mainteneur.
- `assets/` : sources (`entries/` par zone, `scss/`, `images/`,
  `fonts/`, `video/`, `audio/`, `scripts/` si nécessaire), au
  même niveau que `public/` et `src/` dans `app/`, compilées/copiées
  vers `public/` par Vite ou Webpack (choix à l'initialisation).

## Adaptation au framework

Les frameworks Node.js peuvent organiser les routes, les contrôleurs,
les middlewares ou la configuration différemment. Appliquer leurs conventions
spécifiques lorsqu'elles sont pertinentes, sans ajouter de couches ou
d'abstractions qui ne correspondent pas au projet.

## Vues et ressources statiques

Les vues rendues et les fichiers statiques peuvent rester en dehors de `src/`,
selon les conventions du framework et du projet. Leur organisation est définie
par `conventions/general/view-organization.md` et les conventions propres
au framework utilisé.

## Règles d'adaptation

- Préserver l'organisation cohérente déjà utilisée par un projet existant.
- Ne pas créer tous les répertoires de la structure de référence par défaut.
- Séparer une responsabilité lorsque cela améliore réellement la lisibilité,
  les tests ou la maintenance.
- Éviter les fichiers fourre-tout tels que `utils/` pour des responsabilités
  métier identifiables.
- Éviter de dupliquer une même règle métier ou une même responsabilité
  dans plusieurs couches.
- Organiser par domaine fonctionnel à l'intérieur d'une responsabilité
  lorsque le projet grandit et que cela clarifie son organisation.
- Adapter les noms aux conventions du framework ou des bibliothèques utilisées.
- Ne pas ajouter de couche architecturale sans besoin identifiable.

## Principe fondamental

La structure doit rendre la responsabilité de chaque module identifiable,
rester adaptée aux pratiques Node.js et éviter les couches inutiles.
