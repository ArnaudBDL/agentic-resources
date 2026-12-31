---
name: project-workspace-layout
description: Racine de référence d'un projet créé — .git, .ai, app/ en mono-application (par défaut) ou apps/<nom>/ en multi-applications justifié au cadrage, docker, docs — et projection native Copilot.
status: draft
maturity: experimental
---

# Convention — Organisation d'un projet créé

## Racine de référence

Quand un projet se crée, sa racine contient :

```text
<projet>/
├── .git/                  # dépôt Git
├── .ai/                   # dossier de travail de l'agent
├── app/                  # mono-application par défaut : le code de l'unique application
│                         # (multi justifié : apps/<nom>/ à la place — apps/web/, apps/api/…)
├── docker/                # conteneurs et environnements
├── .database/             # données de la base (volume), ignorées par Git
├── docs/                  # documentation humaine
├── .github/               # plateforme GitHub + projection Copilot
│   ├── instructions/      #   règles scopées applyTo
│   ├── agents/            #   agents du projet (.agent.md)
│   ├── skills/            #   skills du projet (name = dossier)
│   └── workflows/         #   GitHub Actions
├── .vscode/               # réglages éditeur recommandés
├── AGENTS.md              # court : commandes, carte, règles, pointeurs
├── README.md              # humain : démarrer, contribuer
├── .gitignore             # référence, avant le premier commit
├── app/.env.dist          # modèle d'environnement application, clés vides
├── docker/.env.dist       # modèle propre à Docker, clés vides
├── .editorconfig
└── .gitattributes
```

Les dossiers numérotés des exemples historiques ne sont pas le
défaut. La numérotation ne survit que dans le profil optionnel
« dossier de reprise/passation » de la documentation.

## Responsabilités

- **`app/` en mono, `apps/` en multi** : **mono-application par
  défaut** — `app/` au singulier, le code vit directement dedans
  (`app/src`, `app/public`, `app/config`,   `app/assets` selon la stack), sans niveau intermédiaire type
  `web/` : en mono, jamais `apps/`, jamais `apps/web/`, jamais un
  niveau `web/` inutile. **Multi-applications seulement si le
  cadrage le justifie** (front et API séparés, application mobile,
  workers distincts) : alors `apps/<nom>/` pour chacune
  (`apps/web/`, `apps/api/`, `apps/mobile/`, `apps/worker/`… —
  en multi, `web/` est le nom d'une application, pas un niveau
  inutile), chacune avec son manifeste, ses
  commandes, et si besoin son `AGENTS.md` imbriqué. Question à
  l'initialisation si le brief est muet et qu'un doute réel existe ;
  sans justification, mono-application sans question. On ne crée
  pas de surfaces vides « au cas où ». Le code partagé entre
  applications ne justifie un dossier supplémentaire (par exemple
  `packages/`) que s'il existe réellement : adaptation documentée
  dans `.ai/`, pas défaut.
- **`docker/`** : **obligatoire dès la génération, jamais absent,
  jamais vide.** `containers/<rôle>/<technologie>/` (`Dockerfile`,
  `config/`, `scripts/`), `environments/compose.yml` + surcouches
  `compose.<environnement>.yml`, `scripts/` communs (convention
  `docker`, devops) ; compose fonctionnel pour la base de données
  et les services du projet (et l'application si pertinent selon la
  stack), `app/.env.dist` et `docker/.env.dist` alignés (nom imposé, une variable un seul fichier, vérité côté application), commande
  de démarrage documentée dans le README, vérification que la base
  démarre. Sans code métier ni secret. Pas de question
  d'initialisation : défaut présent ; seul un brief qui tranche
  explicitement contre Docker fait exception, décision tracée.
- **`.database/`** : données de la base à la racine, volume du
  service `database`, entièrement ignoré par Git ; aucune source
  versionnée dedans (migrations/fixtures/seeds : emplacement natif
  de la stack ou `database/` racine hors framework).
- **`docs/`** : documentation humaine légère (aide-mémoire
  commandes, architecture, `docs/adr/`, runbooks) ; profil reprise
  numéroté seulement si le projet le demande.
- **`.ai/`** : dossier de travail de l'agent — contexte, cadrage,
  notes, arbitrages ouverts, provenance des ressources installées,
  profil machine du projet. Ce que Copilot doit charger
  automatiquement vit aux endroits natifs (voir la convention de
  projection Copilot), jamais uniquement dans `.ai/`.
- **`.github/`** : automatisations GitHub et projection Copilot.
  Les workflows GitHub Actions (`.github/workflows/`) ne sont pas
  les workflows agentiques de la bibliothèque.

## Conditionnalité

Ne générer que le nécessaire, et documenter chaque adaptation
dans `.ai/` : `docker/` obligatoire et rempli (exception seulement si le brief tranche explicitement contre Docker, décision tracée) ;
bibliothèque ou CLI → `app/` (mono) contient l'unique artefact, ou la
structure native de l'écosystème s'y substitue, adaptation
écrite ; reprise d'un projet existant → on consolide l'existant,
on ne déplace pas pour uniformiser.

## Initialisation

- **Projet vierge** : interview adaptative, cadrage, choix des
  versions des stacks pendant l'interview, plan présenté
  brièvement puis exécution enchaînée dans la même exécution
  (génération non destructive) ; validation du plan seulement si
  l'utilisateur la demande explicitement, ou pour écraser,
  supprimer ou trancher un conflit (`BOOTSTRAP.md`,
  `policies/non-destructive-generation.md`).
- **Projet existant** : recadrage si pas fait, consolidation,
  relecture des sources si besoin, complétion depuis le profil
  machine sans réinterview complète.

## Racine de base et emplacements imposés (complément)

Racine : `docs/`, `docker/` (rempli), `.database/` (données de la
base, volume ignoré par Git, au niveau de `app/`, `.github/`,
`.ai/` ; migrations/fixtures/seeds hors `.database/`), `.github/`
(`workflows/` CI/CD obligatoire dès la génération ; `agents/` et
`skills/` Copilot copiés en local), `.ai/`, `app/` (mono par
défaut, différent à chaque projet ; `apps/<nom>/` en multi
justifié). Dans `app/` : `app/assets/` pour tous les projets
(entries par zone, controllers si Stimulus, scss en partials
découpés, images, fonts, videos, audios, scripts),
`config/` déclaratif uniquement avec routes dans `config/routes`
uniquement, `src/` structuré controllers/services/models ou
équivalent, tests découpés par domaine en miroir du code. Détail :
`project-base-structure.md`, conventions SCSS, configuration
déclarative, multilingue, rendu/API.
