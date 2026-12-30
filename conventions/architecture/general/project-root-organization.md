# Convention d'organisation de la racine d'un projet

## Objectif

Définir une séparation claire des responsabilités entre les principaux
répertoires situés à la racine d'un projet logiciel.

Cette convention décrit comment organiser le code applicatif, l'infrastructure,
la documentation, les ressources agentiques et les automatisations.

Elle n'impose pas d'arborescence universelle.

## Périmètre

Appliquer cette convention lors de la conception ou de l'évolution de la
structure racine d'un projet logiciel.

L'adapter à la taille du projet, à son framework, à ses outils et à sa
structure existante.

L'organisation du code source propre à un framework relève des conventions
correspondantes.

## Responsabilités

### Répertoire de l'application

Lorsque le dépôt contient aussi une infrastructure séparée ou d'autres
éléments propres au projet, regrouper le code source et la configuration
du framework dans un répertoire applicatif clairement nommé.

Ce répertoire conserve la responsabilité :

- du code source applicatif ;
- de la configuration du framework ;
- des manifestes de dépendances ;
- des points d'entrée de l'application ;
- des ressources nécessaires à son exécution.

Ne pas déplacer les fichiers gérés par le framework dans le seul but
d'uniformiser la racine du dépôt.

### Répertoire de l'infrastructure

Lorsque le code applicatif et l'infrastructure sont maintenus dans un même
dépôt, séparer les définitions de conteneurs et la configuration de
l'infrastructure du code source applicatif.

Organiser les fichiers d'infrastructure selon leur responsabilité.

Par exemple, les définitions de conteneurs peuvent être regroupées par rôle
de service, et les configurations propres aux environnements séparées
des définitions communes.

Ne pas copier le code source applicatif dans la configuration
d'infrastructure ni y intégrer de comportement métier propre au projet.

### Répertoire de documentation

Utiliser un répertoire de documentation à la racine lorsque le volume
de documentation du projet justifie un emplacement dédié.

Garder la documentation à proximité du projet qu'elle décrit et rendre
son rôle facile à identifier.

Ne pas créer ou conserver une structure de documentation vide uniquement
pour respecter cette convention.

De courtes explications propres à un fichier peuvent rester à côté
de celui-ci lorsque c'est plus clair.

### Répertoire des ressources agentiques

Le répertoire `.ai/` peut regrouper les ressources agentiques
spécifiques au projet.

Si l'environnement utilise déjà un autre emplacement, préserver cet
emplacement et ses mécanismes de découverte.

Ce répertoire peut notamment contenir :

- les définitions d'agents propres au projet ;
- les skills spécifiques au projet ;
- les workflows agentiques locaux ;
- les informations nécessaires à la reprise du travail ;
- les configurations agentiques propres au projet.

Organisation recommandée :

```text
.ai/
├── agents/
├── skills/
├── workflows/
└── checkpoint.yaml
```

Les ressources communes à plusieurs projets doivent rester dans
le dépôt central `agentic-resources`.

Ne pas dupliquer inutilement les ressources globales dans `.ai/`.

Les agents doivent pouvoir utiliser les ressources globales et locales
selon les mécanismes de chargement disponibles.

Le répertoire `.ai/` constitue une convention d'organisation.
Sa présence ne garantit pas sa découverte automatique par tous
les environnements IA.

### Répertoire des automatisations GitHub

Utiliser le répertoire `.github/` pour les configurations et
automatisations propres à GitHub.

Il accueille notamment les workflows GitHub Actions utilisés pour :

- l'intégration continue ;
- l'exécution automatisée des tests ;
- les contrôles de qualité ;
- les analyses de sécurité ;
- la construction des applications ;
- la préparation des releases ;
- le déploiement continu, lorsqu'il est autorisé.

Organisation recommandée :

```text
.github/
└── workflows/
```

Les fichiers présents dans `.github/workflows/` sont des workflows
GitHub Actions.

Ils ne doivent pas être confondus avec les workflows agentiques
présents dans `.ai/workflows/`.

Les configurations GitHub supplémentaires peuvent être ajoutées
dans `.github/` lorsque leur utilisation le nécessite.

### Instructions générales des agents

Le fichier `AGENTS.md`, lorsqu'il est utilisé, est placé à la racine
du projet.

Selon l'environnement utilisé, des fichiers d'instructions
complémentaires peuvent également être placés dans des sous-répertoires
pour préciser les règles applicables à leur périmètre.

Le fichier à la racine constitue un point d'entrée documentaire
pour les agents IA.

Il peut notamment indiquer :

- où trouver le contexte du projet ;
- quelles conventions et policies appliquer ;
- où trouver les ressources agentiques locales ;
- comment accéder aux ressources globales ;
- où retrouver les décisions validées ;
- comment reprendre une session interrompue.

Le fichier `AGENTS.md` ne doit pas dupliquer les définitions
complètes des agents, skills ou workflows.

Son utilisation dépend des capacités de l'environnement agentique.

### Contexte du projet

Le fichier `project.context.yaml`, lorsqu'il est utilisé,
est placé à la racine du projet.

Il fournit les informations nécessaires pour comprendre
le contexte général de l'application.

Sa structure est définie par le contrat :

`schemas/projects/context.schema.json`

Ce contrat appartient au dépôt global `agentic-resources`.

Le contexte réel reste dans le dépôt du projet.

Il ne doit pas contenir de secrets ni dupliquer les spécifications
fonctionnelles et techniques détaillées.

Lorsque le projet utilise un checkpoint, son état de reprise est
conservé séparément du contexte, par exemple dans
`.ai/checkpoint.yaml`.

Son emplacement et son utilisation dépendent des mécanismes disponibles
dans le projet et dans l'environnement agentique.

## Règles

- Donner à chaque répertoire racine une responsabilité distincte et identifiable.
- Séparer l'implémentation applicative des définitions d'infrastructure
  lorsque leurs responsabilités ou leurs cycles de vie diffèrent.
- Conserver la documentation du projet dans son dépôt et éviter de la
  mélanger au code applicatif exécutable.
- Regrouper les ressources agentiques propres au projet dans `.ai/`,
  sauf si le projet ou l'environnement utilise déjà un autre emplacement.
- Placer les workflows GitHub Actions dans `.github/workflows/`.
- Pour les autres plateformes CI/CD, respecter leurs emplacements
  et conventions propres.
- Ne pas confondre workflows agentiques et workflows GitHub Actions.
- Conserver les ressources agentiques communes dans `agentic-resources`.
- Éviter la duplication des ressources globales dans les projets.
- Préserver une structure existante lorsqu'elle est cohérente et comprise
  par les contributeurs du projet.
- Ajouter des répertoires uniquement lorsqu'ils répondent à une responsabilité
  réelle du projet.
- Ne pas ajouter de répertoires racine qui reproduisent uniquement des couches
  techniques sans bénéfice d'organisation concret.

## Recommandations

- Privilégier des noms de répertoires qui rendent leur responsabilité
  compréhensible pour un nouveau contributeur.
- Lorsque Docker est utilisé, envisager de séparer les définitions
  de conteneurs des configurations d'orchestration propres aux environnements.
- Conserver à la racine les fichiers qui coordonnent l'ensemble du dépôt.
- Placer les fichiers propres à une application ou à un outil auprès
  de celle-ci ou de celui-ci.
- Documenter les relations de configuration non évidentes.
- Utiliser `AGENTS.md` pour orienter les agents vers les ressources applicables.
- Conserver les décisions et spécifications détaillées dans les documents
  propres au projet.
- Prévoir un mécanisme de chargement compatible avec les environnements IA
  utilisés lorsque les ressources sont stockées dans `.ai/`.

## Exemple illustratif

L'organisation suivante illustre une séparation possible.

Elle ne constitue pas un modèle obligatoire :

```text
project-root/
├── .ai/
│   ├── agents/
│   ├── skills/
│   ├── workflows/
│   └── checkpoint.yaml
│
├── .github/
│   └── workflows/
│
├── app/
├── docker/
├── docs/
├── AGENTS.md
└── project.context.yaml
```

Responsabilités :

- `.ai/` : ressources agentiques et état de reprise.
- `.github/` : automatisations et configurations GitHub.
- `app/` : code source et configuration applicative.
- `docker/` : infrastructure de conteneurs.
- `docs/` : documentation du projet.
- `AGENTS.md` : instructions générales destinées aux agents.
- `project.context.yaml` : contexte général du projet.

Une application peut utiliser d'autres noms ou une autre organisation.

Un projet sans conteneurs n'a pas besoin d'un répertoire `docker/`.

Un projet sans automatisation GitHub n'a pas besoin de créer
`.github/workflows/`.

Les répertoires agentiques facultatifs ne doivent pas être créés
lorsqu'aucune ressource locale ne les nécessite.

## Exceptions

Un framework, un outil de monorepo ou une plateforme de déploiement
peut nécessiter une organisation différente.

Respecter sa structure établie lorsqu'elle définit clairement
les responsabilités et ne mélange pas des éléments sans rapport.

Un environnement agentique peut nécessiter des emplacements
spécifiques pour découvrir automatiquement les agents et skills.

Dans ce cas, prévoir un mécanisme d'adaptation ou de chargement
sans multiplier les versions indépendantes des mêmes ressources.

Un projet existant peut conserver une organisation différente
mais cohérente.

Ne pas le réorganiser uniquement pour correspondre
à l'exemple illustratif.

## Validation

- Un contributeur peut identifier les emplacements du code source applicatif,
  de l'infrastructure et de la documentation du projet.
- Les ressources agentiques sont distinguées du code applicatif.
- Les workflows GitHub Actions sont distingués des workflows agentiques.
- Les ressources globales ne sont pas inutilement dupliquées.
- Les fichiers de contexte et de reprise possèdent des responsabilités distinctes.
- Les répertoires racine ont des responsabilités identifiables.
- Les fichiers d'infrastructure ne deviennent pas un second emplacement
  d'implémentation applicative.
- La structure reste compatible avec le framework et les outils choisis.
- Tout écart par rapport à la structure établie du projet est justifié.