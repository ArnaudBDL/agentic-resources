# Agentic Resources Registry

## Présentation

Le répertoire `registry/` constitue l'index central du dépôt
`agentic-resources`.

Il permet aux agents IA et aux systèmes d'orchestration de découvrir,
identifier, sélectionner et localiser les ressources disponibles.

Le registre référence notamment :

- Les agents, conventions, skills, workflows, templates, schémas
  et policies
- La mémoire, les outils, les intégrations, MCP, les prompts, les
  exemples, l'orchestration et les évaluations

Seules les familles contenant au moins une ressource sont annoncées dans `index.yaml` ; une famille vide rejoint le catalogue quand elle est remplie. À ce jour, les quinze familles sont remplies et annoncées (le catalogue fait foi pour les comptes) ; le détail fait foi dans chaque catalogue, pas ici.

Le registre ne contient pas les ressources elles-mêmes.
Il fournit uniquement les métadonnées nécessaires à leur découverte.

Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).

## Structure

Le registre est organisé autour d'un index principal et de catalogues
spécialisés par type de ressource.

```text
registry/
├── README.md
├── index.yaml
├── agents.yaml
├── conventions.yaml
├── skills.yaml
├── workflows.yaml
├── templates.yaml
├── schemas.yaml
├── policies.yaml
├── evaluations.yaml
├── examples.yaml
├── integrations.yaml
├── mcp.yaml
├── memory.yaml
├── orchestration.yaml
├── prompts.yaml
└── tools.yaml
```

### Index principal

Le fichier `index.yaml` constitue le point d'entrée du registre.

Il référence les catalogues disponibles.

```yaml
version: "1.0"

name: agentic-resources
description: Centralized registry of reusable agentic resources.

registries:
  agents: agents.yaml
  conventions: conventions.yaml
  skills: skills.yaml
  workflows: workflows.yaml
  templates: templates.yaml
  schemas: schemas.yaml
  policies: policies.yaml
  memory: memory.yaml
  tools: tools.yaml
  integrations: integrations.yaml
  mcp: mcp.yaml
  prompts: prompts.yaml
  examples: examples.yaml
  orchestration: orchestration.yaml
  evaluations: evaluations.yaml
```

Les chemins déclarés dans `registries` sont relatifs au répertoire
`registry/`.

Chaque catalogue peut être chargé indépendamment.

## Format des catalogues

Tous les catalogues utilisent une structure YAML commune.

```yaml
version: "1.0"

resources:
  - id: resource-identifier
    name: Resource Name
    description: Description of the resource.
    path: path/to/resource

    tags: []
    technologies: []
    capabilities: []
    dependencies: []

    status: active
    maturity: validated
```

### Champs obligatoires

| Champ | Type | Description |
|---|---|---|
| `id` | string | Identifiant unique de la ressource |
| `name` | string | Nom lisible de la ressource |
| `description` | string | Description de son rôle et de son utilisation |
| `path` | string | Chemin vers la ressource |
| `status` | string | État de disponibilité |
| `maturity` | string | Niveau de validation de la ressource |

### Champs facultatifs

| Champ | Type | Description |
|---|---|---|
| `tags` | string[] | Mots-clés facilitant la recherche |
| `technologies` | string[] | Technologies concernées |
| `capabilities` | string[] | Capacités proposées par la ressource |
| `dependencies` | string[] | Identifiants des ressources nécessaires |

Les champs facultatifs peuvent être omis ou déclarés sous forme
de listes vides.

Un catalogue qui ne référence encore aucune ressource conserve
le même format, avec une liste vide :

```yaml
version: "1.0"

resources: []
```

Un catalogue vide n'est donc jamais un fichier vide : un chargeur
peut toujours attendre un dictionnaire avec `version` et
`resources`.

## Identifiants

Chaque ressource possède un identifiant unique dans l'ensemble
du registre.

Les identifiants doivent :

- Être écrits en minuscules.
- Utiliser le format `kebab-case`.
- Ne contenir ni espaces ni caractères spéciaux.
- Être suffisamment explicites.
- Rester stables après publication.

### Suffixe de type

L'identifiant d'une ressource est formé de son nom de base suivi
d'un suffixe qui indique son type :

| Type de ressource | Suffixe | Exemple |
|---|---|---|
| Agent | `-agent` | `angular-builder-agent` |
| Skill | `-skill` | `sqlite-migrations-skill` |
| Convention | `-convention` | `symfony-convention` |
| Policy | `-policy` | `human-in-the-loop-policy` |
| Workflow | `-workflow` | `project-resume-workflow` |
| Schéma | `-schema` | `checkpoint-schema` |
| Template | `-template` | `symfony-web-application-template` |

Le suffixe rend le type lisible dans les dépendances, où les
identifiants de plusieurs catalogues se côtoient, et garantit
l'unicité entre familles : une convention et un skill portant le
même nom de base restent distinguables.

Pour les agents et les skills, le nom déclaré dans le
frontmatter de la ressource est l'identifiant sans le suffixe :

```text
identifiant registry : angular-builder-agent
name (frontmatter)   : angular-builder

identifiant registry : sqlite-migrations-skill
name (frontmatter)   : sqlite-migrations
```

Les autres familles n'ont pas de frontmatter : seul
l'identifiant registry, suffixe compris, les désigne.

Deux ressources ne doivent jamais partager le même identifiant,
même si elles appartiennent à des catalogues différents.

## Chemins des ressources

Les chemins déclarés dans le champ `path` sont relatifs
à la racine du dépôt `agentic-resources`.

Exemple :

```yaml
id: symfony-crud-skill
path: skills/backend/symfony/symfony-crud/SKILL.md
```

Les chemins doivent :

- Pointer vers une ressource existante.
- Respecter la casse des noms de fichiers.
- Utiliser `/` comme séparateur.
- Ne pas contenir de chemins absolus.
- Ne pas sortir du dépôt avec `../`.

Une ressource peut être représentée par un fichier ou un répertoire,
selon sa nature.

## Technologies

Le champ `technologies` identifie les technologies auxquelles
une ressource s'applique.

Exemple :

```yaml
technologies:
  - nodejs
  - expressjs
  - mongodb
```

Les identifiants technologiques doivent être normalisés.

Exemples de valeurs :

```text
php
javascript
typescript
go
nodejs
expressjs
symfony
angular
mongodb
postgresql
sqlite
docker
electron
tauri
```

Une même technologie doit toujours utiliser le même identifiant.

Par exemple, utiliser `nodejs` plutôt que plusieurs variantes
comme `node`, `node.js` ou `NodeJS`.

Une liste vide indique qu'aucune technologie particulière
n'est requise.

## Capacités

Le champ `capabilities` décrit les opérations ou compétences
proposées par une ressource.

Exemple :

```yaml
capabilities:
  - project-initialization
  - dependency-configuration
  - environment-setup
```

Les capacités doivent :

- Être explicites.
- Utiliser le format `kebab-case`.
- Décrire une action ou une responsabilité.
- Être réutilisables entre plusieurs ressources.

Plusieurs ressources peuvent proposer une même capacité.

Cela permet à un système agentique de rechercher les ressources
correspondant à une tâche donnée.

## Dépendances

Le champ `dependencies` référence les identifiants des ressources
nécessaires au fonctionnement d'une autre ressource.

Exemple :

```yaml
dependencies:
  - symfony-convention
  - general-backend-structure-convention
```

Chaque identifiant référencé doit exister dans le registre.

Les dépendances ne doivent pas former de références circulaires.

Une liste vide signifie que la ressource ne déclare aucune
dépendance obligatoire.

Les dépendances ne représentent pas nécessairement un ordre
d'exécution. Cet ordre peut être défini par un workflow.


## Statut, maturité et disponibilité

Ces trois notions sont indépendantes.

### Statut

Le champ `status` décrit le cycle de vie de la ressource :

| Valeur | Signification |
|---|---|
| `draft` | Ressource en cours de création ou de validation |
| `active` | Ressource publiée comme utilisable |
| `deprecated` | Ressource obsolète, conservée pour compatibilité |

Une ressource `draft` ne doit pas être sélectionnée automatiquement pour
un usage normal ou de production. Une ressource `deprecated` doit être
évitée lorsqu'une alternative compatible existe. Le cas où toutes les
ressources candidates sont `draft` est tranché plus bas (« Cas où toutes
les candidates sont `draft` / `experimental` »).

### Maturité

Le champ `maturity` décrit le niveau de validation :

| Valeur | Signification |
|---|---|
| `experimental` | Ressource préliminaire, à utiliser avec prudence |
| `validated` | Ressource évaluée pour son usage déclaré |
| `stable` | Ressource éprouvée et recommandée pour un usage courant |

Une maturité élevée ne rend pas une ressource `deprecated` utilisable.
De même, `active` ne signifie pas nécessairement `stable`.

### Cas où toutes les candidates sont `draft` / `experimental`

Lorsque toutes les ressources candidates pour une tâche sont
`draft` / `experimental` — par exemple parce que la bibliothèque
entière est encore en cours de validation — la sélection reste
possible, mais elle ne doit jamais être silencieuse :

- L'agent signale explicitement à l'humain que les ressources
  retenues sont en `draft`, donc non validées, et lesquelles.
- Il ne bloque pas totalement le travail au seul motif qu'aucune
  ressource `active` n'existe : signaler, puis avancer avec
  l'accord de l'humain.
- Un usage de production exige en plus une validation humaine
  explicite portant sur cet usage ; sans elle, l'agent s'en tient
  à un usage hors production et le dit.

Autrement dit : pas de blocage total, pas de sélection
silencieuse. Dès qu'une alternative `active` compatible existe,
les règles ordinaires de sélection reprennent le dessus.

### Disponibilité dans l'environnement

La disponibilité n'est pas une valeur permanente enregistrée dans le catalogue.
Elle est déterminée par l'environnement au moment du chargement.

Une ressource est :

- `available` si son chemin est accessible, son format est pris en charge et
  ses dépendances nécessaires sont disponibles ;
- `unavailable` si le chemin, le format ou une dépendance nécessaire est
  inaccessible ;
- `unknown` si l'environnement ne peut pas vérifier ces conditions.

Un agent ne doit pas présenter une ressource comme chargée ou disponible
lorsque cette information n'a pas été vérifiée.

## Exemple d'indexation d'un agent

Fichier : `registry/agents.yaml`

```yaml
version: "1.0"

resources:
  - id: project-init-agent
    name: Project Init
    description: >
      Initializes a blank project (adaptive interview, 5-step framing, stack
      versions chosen in the interview, generation plan presented
      briefly then chained execution) or
      reframes and consolidates an existing one; plan and diff before
      applying, never overwrites.
    path: agents/development/project-init.md
    tags:
      - initialization
      - interview
      - framing
      - copilot
    technologies:
      - github-copilot
    capabilities:
      - project-initialization
      - project-framing
    dependencies:
      - project-framing-workflow
      - framing-interview-skill
      - project-profile-schema
      - project-workspace-layout-convention
    status: draft
    maturity: experimental
```

## Exemple d'indexation d'un skill

Fichier : `registry/skills.yaml`

```yaml
version: "1.0"

resources:
  - id: symfony-crud-skill
    name: Symfony CRUD
    description: >
      Creates a complete Symfony feature for a domain: entity,
      repository, form type, CRUD controller, templates by domain,
      validation, access control, fixtures and unit and functional
      tests, with the Symfony commands aide-memoire.
    path: skills/backend/symfony/symfony-crud/SKILL.md
    tags:
      - backend
      - symfony
      - crud
    technologies:
      - symfony
      - php
    capabilities:
      - crud
    dependencies:
      - symfony-convention
      - general-backend-structure-convention
      - symfony-commands-template
    status: draft
    maturity: experimental
```

## Découverte, sélection et chargement

Un environnement agentique compatible peut suivre ce protocole :

1. Charger `registry/index.yaml`.
2. Charger les catalogues pertinents pour la tâche.
3. Identifier les capacités nécessaires.
4. Rechercher un ensemble de ressources dont les capacités couvrent le besoin.
5. Vérifier leur compatibilité technologique :
   - une liste `technologies` vide indique une ressource générique ;
   - sinon, les technologies déclarées doivent être compatibles avec le projet.
6. Appliquer les règles de sélection fondées sur `status` et `maturity`.
7. Résoudre récursivement les dépendances par leur identifiant.
8. Vérifier la disponibilité réelle des ressources et dépendances.
9. Résoudre `path` relativement à la racine du dépôt `agentic-resources`.
10. Charger le contenu des ressources sélectionnées.

Si une dépendance obligatoire est introuvable ou indisponible, l'agent doit
signaler le problème et ne pas prétendre que la ressource dépendante a été
chargée complètement.

Une ressource `experimental` ne doit pas être choisie automatiquement pour
un usage de production. Si aucune ressource compatible n'est disponible,
l'agent doit le signaler plutôt que de supposer qu'une ressource est adaptée.
Si les seules candidates compatibles sont `draft` / `experimental`,
l'agent peut les proposer en le signalant explicitement à l'humain,
selon la règle « Cas où toutes les candidates sont
`draft` / `experimental` » ci-dessus ; un usage de production exige
alors une validation humaine explicite.

Le registre décrit les ressources et la manière de les découvrir. Il ne
fournit pas lui-même un mécanisme universel de chargement : l'environnement
agentique doit savoir accéder au dépôt et interpréter le format des ressources.

### Exemple

Demande utilisateur :

> Initialise un projet Node.js avec Express.js et MongoDB.

Le système peut identifier :

- Un agent capable d'initialiser un projet.
- Un skill de configuration Node.js.
- Un template Express.js et MongoDB.
- Un workflow d'initialisation.

Le registre facilite cette sélection, mais ne réalise
pas lui-même l'exécution des ressources.

La sélection automatique nécessite un environnement IA
capable de consulter et d'interpréter le registre.

## Ajout d'une ressource

Pour ajouter une nouvelle ressource :

1. Créer le fichier ou le répertoire correspondant.
2. Définir son identifiant unique, nom de base plus suffixe de
   type (voir « Suffixe de type »).
3. Rédiger une description précise.
4. Identifier ses technologies et capacités.
5. Déclarer ses éventuelles dépendances.
6. Ajouter son entrée dans le catalogue approprié.
7. Vérifier la validité du YAML.
8. Vérifier l'existence du chemin référencé.
9. Définir son statut.

Une ressource en cours de développement doit utiliser
le statut `draft`.

Elle peut passer à `active` lorsqu'elle est prête
à être utilisée.

## Modification d'une ressource

Lorsqu'une ressource évolue :

- Conserver son identifiant si sa responsabilité reste identique.
- Mettre à jour sa description si nécessaire.
- Actualiser ses capacités et technologies.
- Vérifier ses dépendances.
- Mettre à jour son chemin si elle est déplacée.
- Vérifier les ressources qui en dépendent.

Les modifications doivent être versionnées avec Git.

## Suppression d'une ressource

Avant de supprimer une ressource :

1. Identifier les autres ressources qui en dépendent.
2. Vérifier les conséquences de sa suppression.
3. Prévoir une alternative si nécessaire.
4. Supprimer ou actualiser les références concernées.
5. Retirer son entrée du registre.
6. Vider le fichier de la ressource en n'y laissant que le repère
   unique de suppression (`TODO` + `: supprimer le fichier`),
   seul contenu du fichier, rien d'autre : ni syntaxe de
   commentaire, ni mention de déplacement ou de remplacement, ni
   chemin de remplacement. Le mainteneur le retrouve par
   recherche de ce repère et le supprime lui-même. Cette règle ne
   cite jamais le repère en clair, pour que la recherche ne tombe
   que sur les fichiers vidés.

Une ressource encore utilisée peut être marquée
`deprecated` avant sa suppression définitive.

## Validation du registre

Le registre doit respecter les règles suivantes :

- Tous les fichiers YAML doivent être syntaxiquement valides.
- Chaque identifiant doit être unique et porter le suffixe de
  son type.
- Un catalogue sans ressource déclare `resources: []`.
- Chaque chemin doit pointer vers une ressource existante.
- Les dépendances doivent référencer des identifiants existants.
- Les dépendances circulaires sont interdites.
- Les technologies doivent utiliser les identifiants normalisés.
- Les statuts doivent appartenir aux valeurs autorisées.
- Les ressources actives doivent être disponibles.

Ces contrôles pourront être automatisés à l'aide d'un schéma
de validation et d'un outil dédié.

## Évolution du format

Le champ `version` présent dans chaque catalogue correspond
à la version du format du registre.

Il ne représente pas la version des ressources référencées.

Toute modification incompatible du format devra entraîner
une évolution de sa version.

Le registre pourra évoluer pour prendre en charge :

- Des métadonnées supplémentaires.
- La compatibilité entre ressources.
- Les versions individuelles des ressources.
- Les contraintes d'environnement.
- La génération automatique des catalogues.
- La validation automatisée.
- Des mécanismes de sélection plus avancés.

## Principes fondamentaux

Le registre doit rester :

- **Centralisé** : un point d'entrée commun.
- **Cohérent** : un format partagé entre les catalogues.
- **Léger** : uniquement les métadonnées nécessaires.
- **Extensible** : possibilité d'ajouter de nouvelles ressources.
- **Indépendant** : aucune dépendance obligatoire envers un fournisseur d'IA.
- **Maintenable** : des conventions simples et documentées.
- **Exploitable** : des données structurées pour les systèmes agentiques.

## Exemples

Les exemples de ce README sont **schématiques et fictifs** : ils montrent la forme, jamais un contenu réel recopié du catalogue (principe anti-dérive, source unique : les fichiers `registry/*.yaml`).

```yaml
# Exemple schématique fictif
- id: exemple-fictif-convention
  name: Exemple fictif
  status: draft
  maturity: experimental
```
