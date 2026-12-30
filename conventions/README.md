# Conventions

## Présentation

Le répertoire `conventions/` contient les règles et standards
de conception et de développement adoptés dans les projets.

Ces conventions formalisent les pratiques techniques,
architecturales et organisationnelles à respecter.

Elles permettent aux agents IA de produire des résultats
homogènes, cohérents et conformes aux méthodes définies.

## Organisation

```text
conventions/
├── README.md
├── architecture/
│   ├── general/
│   └── nodejs/
├── databases/
├── devops/
├── frameworks/
├── general/
├── identity/
└── languages/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `architecture/` | Organisation et conception des applications, en socle commun (`general/`) et en déclinaisons par stack (par exemple `nodejs/`) |
| `databases/` | Modélisation et conventions des bases de données |
| `devops/` | Intégration, livraison et automatisation |
| `frameworks/` | Conventions propres aux frameworks |
| `general/` | Règles transversales de développement |
| `identity/` | Modélisation des utilisateurs et authentification |
| `languages/` | Conventions propres aux langages |

## Ressources disponibles

Quatorze conventions sont rédigées et applicables.

### Architecture

| Convention | Objet |
|---|---|
| `architecture/general/backend-structure.md` | Squelette backend commun, indépendant du langage et du framework |
| `architecture/general/project-root-organization.md` | Organisation des répertoires à la racine d'un projet |
| `architecture/nodejs/backend-structure.md` | Déclinaison du squelette backend commun pour Node.js |

### Bases de données

| Convention | Objet |
|---|---|
| `databases/sqlite.md` | Conception, rédaction et organisation des fichiers SQL SQLite |

### DevOps

| Convention | Objet |
|---|---|
| `devops/github-actions.md` | Organisation, déclencheurs et sécurisation des workflows GitHub Actions |

### Frameworks

| Convention | Objet |
|---|---|
| `frameworks/angular.md` | Applications Angular découpées par domaine métier, routage central, composants autonomes |
| `frameworks/expressjs.md` | Applications Express.js ; périmètre actuel : répertoire des vues et ressources statiques |
| `frameworks/symfony.md` | Applications Symfony : structure par domaine, entités Doctrine, contrôleurs CRUD, routes et templates Twig |

### Règles transversales

| Convention | Objet |
|---|---|
| `general/decision-recording.md` | Quand et comment enregistrer les décisions importantes d'un projet |
| `general/project-discovery.md` | Comprendre le contexte d'un projet et identifier les conventions applicables avant d'intervenir |
| `general/session-resume.md` | Reprise du travail sur un projet après une interruption |
| `general/view-organization.md` | Organisation des vues, indépendamment du framework et du moteur de rendu |

### Identité

| Convention | Objet |
|---|---|
| `identity/user.md` | Modélisation commune des comptes utilisateurs |

### Langages

| Convention | Objet |
|---|---|
| `languages/php.md` | Style et organisation du code PHP écrit sans framework |

## Conventions à venir

Neuf conventions sont annoncées par un fichier « à venir » : leur
périmètre est prévu, mais elles ne contiennent pas encore de règles
applicables. Un agent ne doit pas les appliquer comme si elles
existaient ; il signale le manque et s'appuie sur les conventions
rédigées les plus proches.

| Convention à venir | Périmètre prévu |
|---|---|
| `databases/mongodb.md` | Modélisation et conventions MongoDB |
| `databases/postgresql.md` | Modélisation et conventions PostgreSQL |
| `general/documentation.md` | Structure et rédaction de la documentation |
| `general/formatting.md` | Formatage du code et des fichiers |
| `general/naming.md` | Nommage des éléments de code et des fichiers |
| `identity/authentication.md` | Authentification des utilisateurs |
| `languages/go.md` | Conventions du langage Go |
| `languages/javascript.md` | Conventions du langage JavaScript |
| `languages/typescript.md` | Conventions du langage TypeScript |

Ces conventions seront rédigées au fil des besoins, notamment par
transposition des conventions existantes vers les stacks concernées,
en adaptant les règles au contexte de chaque technologie.

## Définition d'une convention

Chaque convention doit préciser :

1. Son objectif.
2. Son périmètre d'application.
3. Les règles obligatoires.
4. Les recommandations éventuelles.
5. Les exceptions autorisées.
6. Des exemples conformes.
7. Les critères de validation.

Les règles doivent être explicites et vérifiables.

## Application

Les agents doivent :

1. Identifier les conventions applicables.
2. Les consulter avant de produire ou modifier du code.
3. Respecter les règles obligatoires.
4. Vérifier la conformité du résultat.
5. Signaler les contradictions et ambiguïtés.

Les conventions spécifiques à un projet peuvent compléter
ou remplacer les conventions communes lorsqu'une exception
est explicitement définie.

## Relations avec les autres ressources

- `skills/` : décrit comment réaliser les opérations.
- `agents/` : applique les conventions pendant ses missions.
- `templates/` : fournit des modèles conformes aux conventions.
- `policies/` : définit les obligations et restrictions.
- `evaluations/` : vérifie la conformité des résultats.
- `registry/conventions.yaml` : référence les conventions disponibles pour la découverte.

Une convention ne doit pas remplacer un skill ou un workflow.

## Évolution

Les conventions peuvent évoluer avec les pratiques
et les technologies utilisées.

Toute modification doit être documentée et ne doit pas
entraîner automatiquement la modification des projets existants.

## Principe fondamental

Les conventions définissent comment les applications
et leurs composants doivent être conçus, organisés et écrits.

Elles constituent le référentiel commun des pratiques
de développement.
