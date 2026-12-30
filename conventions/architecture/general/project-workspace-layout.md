# Convention d'organisation du workspace d'un projet

## Objectif

Définir la structure de référence — le **défaut maison adaptable** —
du workspace d'un projet initialisé depuis `agentic-resources` :
des sections numérotées qui séparent le contexte, la fondation, le
design, le produit, l'ingénierie, l'expérimentation et, le cas
échéant, le legacy.

Cette convention arbitre entre plusieurs structures connues (voir
« Variantes écartées ou adaptables »). Elle ne bloque rien : un
projet peut adapter la structure, à condition de documenter l'écart
dans son `00-META/context/architecture.md` et de conserver les
responsabilités décrites ici.

## Périmètre

Appliquer cette convention à l'initialisation d'un nouveau projet et
à la complétion d'un projet existant qui l'adopte.

Elle complète, sans la remplacer :

- `conventions/architecture/general/project-root-organization.md`,
  qui décrit les responsabilités des répertoires racine d'un dépôt
  applicatif (code, infrastructure, documentation, `.ai/`,
  `.github/`, `AGENTS.md`) ;
- `BOOTSTRAP.md`, qui décrit le processus d'installation des
  ressources agentiques (format natif de l'assistant d'abord, `.ai/`
  ensuite, `AGENTS.md` point d'entrée commun).

Lecture conjointe : le workspace numéroté est l'organisation du
**projet** (produit + ingénierie) ; `project-root-organization`
reste la référence à l'intérieur de chaque dossier applicatif et
pour les emplacements imposés par les outils (`.github/`, `.ai/`,
fichiers racine). En cas de tension, les emplacements imposés par
un outil ou un assistant priment, et l'écart est documenté.

## Principes

1. **Conditionnalité.** Tout est conditionnel : on ne génère que ce
   que le profil du projet (`00-META/context/stack.yml`, schéma
   `schemas/projects/project-profile.schema.json`) et son cadrage
   rendent nécessaire. Pas de dossiers de marque, de réseaux
   sociaux, de brand complet ou de lab générés par défaut.
2. **Une responsabilité par section.** Chaque section numérotée a
   un rôle unique, identifiable par un nouveau contributeur.
3. **Le contexte avant le code.** `00-META` porte le contexte, la
   gouvernance, les skills, les playbooks, les décisions et les
   templates du projet : c'est ce qu'un agent lit en premier.
4. **Non-destruction.** La génération et la complétion suivent
   `policies/non-destructive-generation.md` : jamais d'écrasement,
   rapport créés/préservés.
5. **Adaptation documentée.** Renommer, fusionner ou omettre une
   section est permis si le profil le justifie ; l'écart et sa
   raison sont écrits dans le contexte du projet.

## Structure de référence

```text
<projet>/
├── AGENTS.md                  # point d'entrée des agents (ordre de lecture)
├── README.md
├── .gitignore                 # .gitignore de référence de la bibliothèque
├── .editorconfig              # si le projet l'adopte
├── .github/                   # automatisations GitHub + formats natifs Copilot
├── .ai/                       # ressources agentiques neutres, si utilisées
│
├── 00-META/
│   ├── context/               # identity, vision, framing, stack.yml,
│   │                          # architecture, open-arbitrations, risks
│   ├── governance/            # règles du projet (architecture, nommage,
│   │                          # git, sécurité)
│   ├── skills/                # skills du projet (technos sélectionnées
│   │                          # + kanban + specs)
│   ├── playbooks/             # feature, bugfix, migration, release, review
│   ├── decisions/             # ADR du projet
│   └── templates/             # ADR, spec, tâches kanban
│
├── 01-FOUNDATION/             # inspirations, benchmarks, recherche, assets bruts
├── 02-DESIGN/                 # système de design, tokens, typographie, UI
├── 03-PRODUCT/                # specs, features, flux UX, roadmap, kanban
│
├── 04-ENGINEERING/
│   ├── client/                # surfaces : <slug>-frontoffice, <slug>-backoffice
│   ├── server/                # modules/, local/, remote/, assets/
│   └── shell/                 # desktop/, mobile/, web/
│
├── 05-LAB/                    # playground, prototypes (conditionnel)
└── 09-LEGACY/                 # codebase/ + migration/ (conditionnel)
```

Les sections 06, 07 et 08 sont volontairement libres : elles
accueillent, si un projet en a réellement besoin, des sections
propres (par exemple données, livraison, marketing) sans renuméroter
l'existant. Ne pas les créer par anticipation.

## Rôle de chaque section

### 00-META — contexte et gouvernance

Toujours présente : c'est le cerveau du projet.

- `context/` : les documents de cadrage et le profil technique.
  Gabarits dans `templates/projects/_shared/context/`. `stack.yml`
  est le contrat machine du profil ; les autres documents sont
  écrits pour les humains et les agents.
- `governance/` : les règles propres au projet, déclinées des
  conventions et policies de la bibliothèque. Ne pas recopier la
  bibliothèque entière : référencer, et n'écrire localement que les
  adaptations.
- `skills/` : les skills installés pour ce projet — uniquement ceux
  des technologies sélectionnées dans le profil, plus les skills
  transverses kanban et specs. Un skill générique de repli se
  déclare comme tel.
- `playbooks/` : les modes opératoires récurrents du projet
  (feature, bugfix, migration, release, review).
- `decisions/` : les ADR, au format de la convention
  decision-recording.
- `templates/` : les gabarits locaux (ADR, spec, tâche kanban).

Articulation avec BOOTSTRAP : les ressources agentiques installées
dans le projet vivent d'abord au format natif de l'assistant utilisé
(par exemple `.github/agents/*.agent.md`, `.github/skills/*/SKILL.md`,
`.github/prompts/*.prompt.md`, `.github/muse-instructions.md`
pour Copilot), ensuite dans `.ai/` comme emplacement neutre.
`00-META/skills/` et `00-META/playbooks/` portent la version
lisible et durable du projet ; l'installation génère les formats
natifs à partir des ressources canoniques de la bibliothèque, sans
multiplier les versions indépendantes d'une même ressource.
`AGENTS.md` à la racine reste le point d'entrée commun : ordre de
lecture obligatoire, sélection des skills, workflow du projet.

### 01-FOUNDATION — matière première

Inspirations, benchmarks, recherches, assets bruts non triés.
Conditionnelle : ne la créer que si le projet accumule réellement
cette matière. Rien d'ici n'est une spécification : ce qui devient
une décision part dans `00-META/decisions/`, ce qui devient un
besoin part dans `03-PRODUCT/`.

### 02-DESIGN — design

Système de design, tokens, typographie, écrans, composants et flux
d'interface. Conditionnelle aux projets avec une surface visuelle.
La marque (brand, réseaux sociaux) n'est créée que si le projet a
une identité publique à gérer — jamais par défaut.

### 03-PRODUCT — produit

Spécifications, features, flux UX, roadmap et kanban
(`TASKS.md` + `tasks/`). C'est la sortie du cadrage
(workflow de cadrage, skill framing-interview) et l'entrée de
l'implémentation : aucune feature ne part en code sans spec ni
tâche.

### 04-ENGINEERING — ingénierie

Le code. Organisation par défaut : **client / server / shell**,
qui reflète le profil technique.

- `client/` : une application par surface activée, nommée
  `<slug>-frontoffice` et/ou `<slug>-backoffice`. À l'intérieur,
  l'organisation relève des conventions du framework et de
  `project-root-organization`.
- `server/` : `modules/` (logique partagée réutilisable), `local/`
  (runtime local), `remote/` (runtime distant : monolithe, ou un
  dossier `<slug>-server-<domaine>-service` par domaine en
  microservices), `assets/` (serveur d'assets autonome). Chaque
  sous-dossier n'existe que si le profil l'active.
- `shell/` : `desktop/`, `mobile/`, `web/`, uniquement pour les
  shells sélectionnés et seulement si une surface client existe.
  Un shell reste mince : il expose le client, il ne contient pas la
  logique métier.

**Variante monorepo documentée** : quand le projet est un monorepo
applicatif classique, `04-ENGINEERING` peut s'organiser en
`apps/` (applications), `services/` (api, auth, workers, storage…),
`packages/` (ui-kit, utils, sdk…), `tests/` et `infra/`
(ci-cd, configs, scripts). Choisir une seule des deux organisations
par projet, l'écrire dans `00-META/context/architecture.md`, et ne
pas les mélanger.

### 05-LAB — expérimentation

Playground et prototypes jetables. Conditionnelle. Rien de ce qui
vit ici n'est une dépendance de production ; un prototype qui
survit est promu dans `04-ENGINEERING` par une tâche explicite.

### 09-LEGACY — existant à migrer

Conditionnelle au profil (`legacy.enabled`). `codebase/` accueille
le code existant tel quel, `migration/` les documents d'analyse et
le plan de migration (inventaire, règles métier, dépendances,
dette, risques, plan, tâches). Le legacy ne se modifie pas en place
sans tâche de migration.

## Nommage des dossiers applicatifs

- Préfixe `<slug>-` (le slug du profil) pour toute application ou
  service du projet : `<slug>-frontoffice`, `<slug>-backoffice`,
  `<slug>-server-<domaine>-service`.
- Slugs en minuscules, chiffres et tirets, stables : un renommage de
  dossier est une décision documentée, pas un refactor silencieux.
- Les sections numérotées gardent leurs noms en majuscules
  (`00-META`, `04-ENGINEERING`…) pour rester triées et visibles ;
  à l'intérieur, les noms de rôle sont en minuscules.

## Conditionnalité, en pratique

La génération suit le profil, pas l'inverse :

| Élément | Généré si |
|---|---|
| `00-META/` | toujours |
| `01-FOUNDATION/` | matière de recherche/benchmark réelle |
| `02-DESIGN/` | surface visuelle à concevoir |
| brand / réseaux sociaux | identité publique à gérer, explicitement |
| `03-PRODUCT/` | toujours dès qu'il y a un produit à spécifier |
| `04-ENGINEERING/client/<slug>-frontoffice` | `surfaces.frontoffice.enabled` |
| `04-ENGINEERING/client/<slug>-backoffice` | `surfaces.backoffice.enabled` |
| `04-ENGINEERING/server/modules` | `server.shared_modules` |
| `04-ENGINEERING/server/local` | `server.local` |
| `04-ENGINEERING/server/remote` | `server.remote_architecture` ≠ `none` |
| `04-ENGINEERING/server/assets` | `server.assets_server` |
| `04-ENGINEERING/shell/<plateforme>` | shell activé et surface client présente |
| `05-LAB/` | expérimentation assumée |
| `09-LEGACY/` | `legacy.enabled` |

Un dossier vide « au cas où » est un défaut : il promet une
responsabilité que personne ne tient. Les `.gitkeep` ne servent
qu'à versionner un dossier conditionnel déjà décidé mais pas encore
rempli.

## Variantes écartées ou adaptables

D'autres structures sont connues et ont été écartées comme défaut,
sans être interdites comme adaptations documentées :

- **Documentation de cadrage seule** (`docs/00_inception` …
  `05_delivery` + `99_decisions`) : excellente pour le dossier de
  cadrage, mais elle ne couvre ni le code, ni les shells, ni le
  legacy. Ses documents vivent ici dans `00-META/context/` et
  `03-PRODUCT/`.
- **Sections étendues** (produit/UX/données/IA/livraison/marketing
  numérotées d'emblée) : trop de volume par défaut ; les numéros
  06–08 restent disponibles si le besoin apparaît.
- **Ingénierie apps/services/packages comme seul défaut** :
  conservée comme variante monorepo documentée ci-dessus, pas comme
  défaut, car client/server/shell reflète mieux le profil technique
  et les cibles desktop/mobile.
- **Racine applicative plate** (code à la racine, `docs/`, `.ai/`,
  `.github/`) : reste la bonne réponse pour un dépôt applicatif
  simple, selon `project-root-organization` ; le workspace numéroté
  s'impose quand le projet porte produit, design et plusieurs
  surfaces ou cibles.

## Validation

- Chaque section présente répond à une responsabilité réelle,
  traçable au profil ou au cadrage.
- Aucun dossier brand/réseaux sociaux, lab ou legacy sans besoin
  explicite.
- `00-META/context/stack.yml` valide le schéma du profil et décrit
  les dossiers d'ingénierie réellement présents.
- `AGENTS.md` donne l'ordre de lecture et pointe vers `00-META`.
- Les formats natifs de l'assistant et `.ai/` suivent BOOTSTRAP,
  sans doublon indépendant des ressources.
- Tout écart à cette structure est écrit dans
  `00-META/context/architecture.md`.
