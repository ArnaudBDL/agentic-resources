# Skills

## Présentation

Le répertoire `skills/` contient les compétences techniques et
méthodologiques réutilisables par les agents IA.

Un skill décrit **comment réaliser une opération précise** :
les entrées nécessaires, les instructions à suivre, les contraintes
à respecter et le résultat attendu. Il ne définit ni le rôle d'un
agent, ni l'enchaînement complet d'un processus, ni les règles de
conception générales : ce sont respectivement les rôles de
`agents/`, `workflows/` et `conventions/`.

Les skills sont sélectionnables selon la tâche et la stack du
projet, et transposables d'une technologie à l'autre en adaptant
les instructions au contexte de chaque stack.

## Organisation

Les skills sont classés par domaine, puis par technologie ou sujet
lorsque c'est pertinent. Chaque skill vit dans son propre
répertoire, qui contient au minimum son fichier `SKILL.md`.

```text
skills/
├── README.md
├── backend/
│   ├── expressjs/
│   ├── nodejs/
│   └── symfony/
│       └── crud/
├── databases/
│   ├── mongodb/
│   ├── postgresql/
│   └── sqlite/
│       ├── migrations/
│       └── schema-design/
├── desktop/
│   ├── electron/
│   └── tauri/
├── frontend/
│   ├── angular/
│   │   └── feature/
│   └── threejs/
├── infrastructure/
│   ├── docker/
│   │   └── project-layout/
│   ├── github-actions/
│   ├── nginx/
│   │   └── reverse-proxy/
│   └── ssh-deployment/
├── integrations/
│   ├── mcp/
│   ├── rest-api/
│   └── websocket/
├── languages/
│   ├── css/
│   ├── go/
│   ├── html/
│   ├── javascript/
│   ├── php/
│   ├── sql/
│   └── typescript/
├── methodology/
│   ├── architecture-design/
│   └── requirements-analysis/
├── resource-installer/
├── testing/
│   ├── jest/
│   ├── phpunit/
│   └── playwright/
└── tooling/
    ├── composer/
    ├── git/
    │   └── pre-commit-secret-scan/
    └── npm/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `backend/` | Développement côté serveur, par framework ou environnement |
| `databases/` | Conception et évolution des bases de données, par moteur |
| `desktop/` | Applications de bureau |
| `frontend/` | Développement côté client, par framework ou bibliothèque |
| `infrastructure/` | Conteneurs, intégration continue, exposition et déploiement |
| `integrations/` | Connexions à des services et protocoles externes |
| `languages/` | Compétences propres à un langage |
| `methodology/` | Compétences transversales d'analyse et de conception |
| `resource-installer/` | Installation et synchronisation des ressources de ce référentiel dans un projet cible ; skill transversal, placé à la racine de `skills/` |
| `testing/` | Conception et exécution des tests, par outil |
| `tooling/` | Outils de développement, par outil |

## Ressources disponibles

Treize skills sont rédigés.

### Backend

| Skill | Objet |
|---|---|
| `backend/symfony/crud/SKILL.md` | Créer ou compléter un CRUD Symfony complet pour un domaine, dans le style de la convention Symfony |

### Bases de données

| Skill | Objet |
|---|---|
| `databases/sqlite/migrations/SKILL.md` | Concevoir et exécuter des migrations de schémas SQLite en préservant les données existantes |
| `databases/sqlite/schema-design/SKILL.md` | Concevoir, créer et organiser les schémas de bases de données SQLite |

### Frontend

| Skill | Objet |
|---|---|
| `frontend/angular/feature/SKILL.md` | Créer une feature Angular complète pour un domaine métier et la brancher au routage central et à la navigation |

### Infrastructure

| Skill | Objet |
|---|---|
| `infrastructure/docker/SKILL.md` | Organiser et configurer des environnements Docker Compose partagés et leurs variantes |
| `infrastructure/docker/project-layout/SKILL.md` | Structurer l'infrastructure Docker d'un projet en conteneurs et environnements séparés |
| `infrastructure/github-actions/SKILL.md` | Analyser, créer et valider les workflows GitHub Actions d'un projet |
| `infrastructure/nginx/reverse-proxy/SKILL.md` | Exposer une application Docker derrière un reverse-proxy nginx partagé, avec certificats TLS |
| `infrastructure/ssh-deployment/SKILL.md` | Déployer une application sur un serveur via SSH, avec bascule atomique et retour arrière |

### Méthodologie

| Skill | Objet |
|---|---|
| `methodology/architecture-design/SKILL.md` | Concevoir l'architecture de base d'un projet logiciel |
| `methodology/requirements-analysis/SKILL.md` | Analyser et clarifier les besoins d'un projet logiciel |

### Transversal

| Skill | Objet |
|---|---|
| `resource-installer/SKILL.md` | Installer et synchroniser les agents, skills et conventions de ce référentiel dans un projet cible |

### Outillage

| Skill | Objet |
|---|---|
| `tooling/git/pre-commit-secret-scan/SKILL.md` | Détecter les secrets avant chaque commit et bloquer le commit en cas de trouvaille |

## Plan à remplir

Les répertoires suivants sont vides : c'est un plan à remplir au
fil des besoins, pas un périmètre abandonné. Ils accueilleront les
skills de leur stack ou de leur sujet lorsqu'un premier projet la
demandera, notamment par transposition d'un skill existant adapté
au contexte de la technologie concernée.

- `backend/expressjs/`, `backend/nodejs/`
- `databases/mongodb/`, `databases/postgresql/`
- `desktop/electron/`, `desktop/tauri/`
- `frontend/threejs/`
- `integrations/mcp/`, `integrations/rest-api/`,
  `integrations/websocket/`
- `languages/css/`, `languages/go/`, `languages/html/`,
  `languages/javascript/`, `languages/php/`, `languages/sql/`,
  `languages/typescript/`
- `testing/jest/`, `testing/phpunit/`, `testing/playwright/`
- `tooling/composer/`, `tooling/npm/`

## Format d'un skill

Chaque skill est décrit par un fichier `SKILL.md` dans son propre
répertoire.

Le fichier commence par un frontmatter YAML comportant :

- `name` : l'identifiant du skill, en minuscules avec des tirets ;
- `description` : ce que fait le skill et quand l'utiliser,
  formulé pour permettre sa sélection par un agent.

Le corps du fichier suit ensuite, dans la plupart des skills
existants, les sections suivantes :

1. **Objectif** : le résultat que le skill permet d'obtenir.
2. **Entrées** : les informations et le contexte nécessaires avant
   de commencer.
3. **Instructions** : la procédure à suivre, étape par étape.
4. **Contraintes** : les règles, limites et interdictions à
   respecter pendant l'exécution.
5. **Résultat attendu** : les livrables et les critères permettant
   de vérifier que l'opération est terminée.

Un skill transversal ou d'installation peut adapter cette structure
à son rôle, à condition de rester explicite sur ses entrées, sa
procédure, ses restrictions et son compte rendu.

Les instructions doivent être génériques et indépendantes d'un
projet particulier. Lorsqu'un skill suppose une convention, une
policy ou un autre skill, il le cite par son chemin dans ce
référentiel au lieu de dupliquer son contenu.

## Relations avec les autres ressources

- `agents/` : mobilise les skills pendant ses missions.
- `conventions/` : définit les règles que les skills appliquent.
- `workflows/` : enchaîne les opérations dont certaines relèvent
  de skills.
- `policies/` : définit les obligations et restrictions que les
  skills doivent respecter.
- `templates/` : fournit des structures de départ conformes aux
  skills et conventions.
- `examples/` : illustre le résultat attendu d'un skill ou d'une
  convention sur une stack donnée.
- `registry/skills.yaml` : référence les skills disponibles pour
  la découverte et la sélection.

## Découverte des skills

Les skills sont référencés dans `registry/skills.yaml`, qui décrit
notamment leur identifiant, leur description, leur emplacement,
leurs technologies, leurs capacités, leurs dépendances et leur
statut.

La découverte et l'exécution automatiques nécessitent un
environnement agentique compatible avec ce registre.

## Création et évolution

Lors de la création d'un skill :

1. Identifier une opération précise et récurrente.
2. Vérifier qu'un skill existant ne couvre pas déjà ce besoin.
3. Choisir le domaine, puis la technologie ou le sujet approprié.
4. Rédiger le `SKILL.md` au format décrit ci-dessus.
5. Citer les conventions, policies et skills dont il dépend.
6. Ajouter son référencement au registre.
7. Vérifier sa cohérence avec les ressources voisines.

Lorsqu'une stack nouvelle est demandée, un skill existant peut
servir de base de transposition : la procédure est reprise et
adaptée aux idiomes, outils et conventions de la technologie
concernée, sans copier ce qui est propre à la stack d'origine.

## Principe fondamental

Un skill transforme un savoir-faire technique ou méthodologique en
procédure réutilisable et vérifiable.

Il dit comment réaliser une opération, dans quel cadre, et comment
savoir qu'elle est terminée, sans se substituer au rôle d'un agent,
à l'enchaînement d'un workflow ni aux règles d'une convention.
