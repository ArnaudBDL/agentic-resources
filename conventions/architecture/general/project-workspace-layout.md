---
name: project-workspace-layout
description: Racine de référence d'un projet créé — .git, .ai, apps, docker, docs — et projection native Copilot.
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
├── apps/                  # applications, une par surface
├── docker/                # conteneurs et environnements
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
├── .editorconfig
└── .gitattributes
```

Les dossiers numérotés des exemples historiques ne sont pas le
défaut. La numérotation ne survit que dans le profil optionnel
« dossier de reprise/passation » de la documentation.

## Responsabilités

- **`apps/`** : une application par surface (`apps/web/`,
  `apps/admin/`, `apps/api/`, `apps/mobile/`…), chacune avec son
  manifeste, ses commandes, et si besoin son `AGENTS.md` imbriqué.
  Un projet à une seule surface a une seule app ; on ne crée pas
  de surfaces vides « au cas où ». Le code partagé entre apps ne
  justifie un dossier supplémentaire (par exemple `packages/`)
  que s'il existe réellement : adaptation documentée dans `.ai/`,
  pas défaut.
- **`docker/`** : définitions de conteneurs par rôle de service,
  configurations d'environnements, sans code métier ni secret.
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
dans `.ai/` : projet sans conteneur → pas de `docker/` vide ;
bibliothèque ou CLI → `apps/` peut contenir l'unique artefact ou
être remplacé par la structure native de l'écosystème, adaptation
écrite ; reprise d'un projet existant → on consolide l'existant,
on ne déplace pas pour uniformiser.

## Initialisation

- **Projet vierge** : interview adaptative, cadrage, choix des
  versions des stacks pendant l'interview, plan montré, validation,
  génération non destructive.
- **Projet existant** : recadrage si pas fait, consolidation,
  relecture des sources si besoin, complétion depuis le profil
  machine sans réinterview complète.
