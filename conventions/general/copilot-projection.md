---
name: copilot-projection
description: Projection des ressources de la bibliothèque aux formats natifs Copilot / VS Code dans un projet généré.
status: draft
maturity: experimental
---

# Convention — Projection Copilot / VS Code

## Principe

La bibliothèque est la **source**. Un projet généré reçoit une
**projection** : les ressources sélectionnées, installées aux
emplacements natifs que l'assistant charge réellement. Copilot ne
charge automatiquement que ce qui vit dans le workspace ouvert (plus
le niveau utilisateur) ; un dépôt externe non référencé n'existe pas
pour lui. On ne demande donc jamais à Copilot d'« indexer la
bibliothèque » : on installe, on pointe, on vérifie.

Le dossier `.ai/` d'un projet est le **dossier de travail de
l'agent** (contexte, cadrage, notes, arbitrages ouverts). Ce n'est
pas un emplacement de chargement automatique : rien de ce qui doit
être chargé par Copilot ne vit uniquement dans `.ai/`.

## Emplacements natifs (vérifiés dans la documentation officielle)

| Besoin | Emplacement dans le projet | Format |
|---|---|---|
| Règles toujours chargées, courtes | `AGENTS.md` à la racine (imbriqués possibles par app/package, le plus proche gagne) | Markdown, pas de frontmatter requis |
| Règles scopées par chemin/stack | `.github/instructions/<nom>.instructions.md` | Frontmatter `name`, `description`, `applyTo` (glob relatif à la racine) |
| Rôle sélectionnable | `.github/agents/<nom>.agent.md` | Frontmatter `name`, `description` (requis côté Copilot), `tools`, `model`, `user-invocable` |
| Procédure rejouable | `.github/skills/<name>/SKILL.md` | Frontmatter `name` = nom du dossier, `description` quoi + quand |
| Point d'entrée nouveau projet | `~/.copilot/agents/<nom>.agent.md` et/ou `~/.copilot/skills/<name>/SKILL.md` (niveau utilisateur) | Idem, disponible dans tous les workspaces |
| Réglages éditeur | `.vscode/settings.json`, `.vscode/extensions.json` | JSON |

Sources : documentation GitHub « custom instructions support »,
documentation VS Code « Agent Skills », « Agent Skills reference »,
« Custom agent file reference », « Custom instructions reference »
(consultées le 2026-12-30).

## Règles de projection

1. **Une seule source de vérité par règle.** `AGENTS.md` porte
   l'essentiel toujours chargé. `.github/muse-instructions.md`
   est absent, ou réduit à un pointeur vers `AGENTS.md` — jamais
   une copie qui divergera.
2. **Divulgation progressive.** Toujours-chargé = court et non
   devinable : commandes build/test/lint exactes, carte des
   dossiers, frontières, interdits, pointeurs. Le détail vit en
   instructions scopées (`applyTo`) et en skills chargés à la
   demande. Un `AGENTS.md` de plusieurs centaines de lignes coûte
   du contexte à chaque requête et dégrade le suivi.
3. **Skill : `name` = nom du dossier**, minuscules, chiffres et
   tirets, 64 caractères maximum, sans double tiret ni préfixe de
   namespace. Un nom invalide ou différent du dossier fait échouer
   le chargement **en silence**. `description` : 1024 caractères
   maximum, dit quoi et quand, avec les mots-clés de déclenchement
   en français et en anglais.
4. **Agent : fichier `<nom>.agent.md`**, `description` explicite,
   `tools` restreints au nécessaire (alias Copilot : `execute`,
   `read`, `edit`, `search`, `agent`, `web`, `todo`). Ne pas
   épingler de modèle sans raison ; si `model` est renseigné,
   utiliser les identifiants proposés par l'éditeur.
5. **Pas de prompt files pour du neuf.** Les `.prompt.md` ne
   tournent que dans l'ancien harness Local, déprécié avec retrait
   annoncé en février 2027. Toute procédure rejouable devient un
   skill (invocable en `/nom`).
6. **Liens relatifs, pas identifiants opaques.** Dans les fichiers
   installés, référencer les autres fichiers installés par chemin
   relatif ; les identifiants du registry servent à la sélection
   dans la bibliothèque, pas à la navigation dans le projet.
7. **Vérifiable, pas seulement lisible.** Chaque convention
   installée arrive avec ses commandes de contrôle (et sa CI quand
   le projet en a une). Une règle sans moyen de contrôle est un
   souhait.
8. **Non-écrasement.** La projection ne remplace jamais un fichier
   existant sans montrer le diff et obtenir validation ; rapport
   créés / préservés / non générés (voir la policy de génération
   non destructive). Pour des fichiers nouveaux, présenter le plan
   n'est pas attendre une validation : brief complet + demande de
   développer = présentation brève puis exécution enchaînée
   (installation, génération, développement, tests).
9. **Provenance.** Une seule source de vérité : le manifeste de
   provenance des ressources installées, défini par
   `skills/resource-installer/SKILL.md` (section « Suivi des
   installations »). Il est placé selon l'outil IA retenu :
   `.github/agentic-resources.lock.json` avec Copilot,
   `.ai/agentic-resources.lock.json` avec une autre IA. Aucun
   second fichier de provenance à côté.

## Point d'entrée : projet vierge ou existant

Depuis un dossier vide, rien dans le workspace ne peut déclencher
l'interview. Le déclencheur est donc au **niveau utilisateur** :
un agent `project-init` installé dans `~/.copilot/agents/` (et/ou
le skill homonyme dans `~/.copilot/skills/project-init/`), qui
pointe vers le clone local de la bibliothèque. Gabarits prêts à
copier : `templates/copilot/`.

À l'ouverture d'un projet, l'agent regarde d'abord ce qui existe :

- **Projet vierge** : interview adaptative limitée aux points non
  tranchés par le brief et les défauts maison, cadrage, plan
  présenté brièvement avant application, puis exécution enchaînée
  dans la même session si le développement est demandé.
- **Projet existant** : recadrage si le cadrage n'a pas été fait,
  consolidation de l'existant, relecture des sources si besoin ;
  jamais de régénération par-dessus.

Alternatives documentées, pas défauts : bibliothèque ouverte comme
dossier d'un workspace multi-root ; template repository GitHub
pré-équipé.

## Ce qui ne se projette pas

- Le contexte de travail (cadrage, notes, arbitrages) : `.ai/`.
- La documentation humaine : `docs/` (retrouvée par recherche,
  citée par pointeurs depuis `AGENTS.md`).
- Les décisions : `docs/adr/NNNN-titre.md` au format MADR.
- Les secrets : jamais, dans aucun fichier projeté.

## Copies dans le projet : auto-évaluation avant exécution (complément)

Les copies vont du référentiel local vers le projet cible. Les
agents, skills et instructions retenus — ceux pertinents pour ce
projet — sont **copiés dans le projet généré**, aux emplacements
natifs (`.github/agents/`, `.github/skills/` ou emplacements
natifs de l'assistant visé), adaptés au projet, provenance
tracée dans le manifeste unique (voir point 9 ci-dessus). Avant d'exécuter, l'agent s'assure qu'il a
bien récupéré les bonnes copies ; copie manquante, conforme ou
périmée non modifiée : il la récupère ou la corrige
automatiquement, puis exécute, sans bloquer ni poser de
question ; copie personnalisée : validation avant remplacement,
jamais d'écrasement silencieux (voir
`policies/non-destructive-generation.md`). L'état du dépôt `agentic-resources` n'est
pas vérifié, jamais bloquant, sans contrôle de fraîcheur ;
seule une impossibilité réelle de récupérer/corriger une copie
pertinente est documentée. Même exigence : `.github/workflows/`
CI/CD présent dès la génération, jamais absent.

## Outil IA du projet : Copilot ou autre IA (question « Outil IA »)

L'outil IA se demande à l'initialisation (`BOOTSTRAP.md`,
question « Outil IA ») ; la réponse décide de l'emplacement des copies
locales :

- **Copilot** : agents, skills et instructions dans `.github/`
  (`.github/agents/`, `.github/skills/`,
  `.github/instructions/`), emplacements natifs ci-dessus.
- **Autre IA** : agents, skills et instructions déplacés dans
  `.ai/` (`.ai/agents/`, `.ai/skills/`, `.ai/instructions/`),
  aux formats que cet outil charge ; `.ai/` garde aussi le
  contexte de travail.
- **Dans tous les cas** : `.github/workflows/` porte la CI/CD
  GitHub Actions, quel que soit l'outil IA.

Ne jamais dupliquer les mêmes copies dans `.github/` et `.ai/` :
un seul emplacement, celui de l'outil retenu, et un seul
manifeste de provenance, au même emplacement que les copies :
`.github/agentic-resources.lock.json` avec Copilot,
`.ai/agentic-resources.lock.json` sinon (définition :
`skills/resource-installer/SKILL.md`).

## Gabarit Copilot : renvoi, pas de copie

Le gabarit Copilot du projet renvoie à `BOOTSTRAP.md` de la bibliothèque (source unique des questions d'initialisation), il ne les recopie jamais (principe anti-dérive).
