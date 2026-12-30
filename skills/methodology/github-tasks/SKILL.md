---
name: github-tasks
description: Crée, trie et fait avancer les tâches d'un projet dans GitHub Issues et GitHub Projects (états, labels, DoR/DoD, lien issue-branche-PR), visibles depuis VS Code. À utiliser pour planifier, découper une spec en issues, trier un backlog, démarrer ou clore une tâche, préparer une release. Creates, triages and moves project tasks in GitHub Issues and Projects; use for planning, splitting specs into issues, triage, starting or closing work.
---

# GitHub Tasks

## Objectif

Tenir le suivi d'exécution d'un projet dans GitHub Issues +
GitHub Projects, pour tous les projets y compris les petits.
Pas de board Markdown local. Le board décrit l'état
d'avancement ; il ne remplace ni les specs (quoi construire),
ni les décisions ADR (pourquoi), ni le code (comment).

Convention de référence :
`conventions/general/task-tracking.md` (états, WIP, DoR/DoD,
labels, traçabilité). Ce skill est son mode d'emploi.

## Entrées

- Spec, décision ou demande à découper, avec ses exigences.
- État du board et des issues ouvertes (API GitHub, `gh`, ou
  contenu fourni par le porteur si aucun accès).
- Arbitrages ouverts : ils ne deviennent pas des tâches
  d'implémentation tant qu'ils ne sont pas tranchés.

Une information absente (priorité, échéance, assigné) n'est
pas inventée : elle est demandée ou laissée vide et dite.

## Instructions

### 1. Créer une issue

- Choisir le formulaire : bug ou feature (gabarits
  `templates/github/issue-form-*.yml` installés dans
  `.github/ISSUE_TEMPLATE/`).
- Titre court et actionnable, à l'infinitif pour une feature
  (« Ajouter l'export CSV »), symptôme pour un bug
  (« L'export CSV tronque les accents »).
- Corps : problème, critères d'acceptation observables, spec
  ou décision liée, hors périmètre explicite.
- Labels : `type: …`, `priority: …`, `area: …` si pertinent,
  `severity: …` pour un bug.
- Ajouter au board Projects en `Backlog`, ou `Ready` si la
  DoR est déjà remplie.
- Trop gros pour une PR : issue parente + issues filles
  liées (task list / sub-issues), chacune livrable seule.

### 2. Découper une spec en issues

- Une exigence ou un groupe cohérent d'exigences = une issue,
  référençant les numéros d'exigences couverts.
- Ordonner par dépendances ; lier les issues bloquantes
  plutôt que les cacher dans le texte.
- Vérifier la couverture : chaque exigence a une issue ou
  est explicitement reportée/hors périmètre.
- Ne créer aucune issue d'implémentation sur un arbitrage
  encore ouvert : créer l'issue de décision
  (`needs-decision`) ou attendre.

### 3. Trier (triage)

- Nouvelles issues : type, priorité, sévérité si bug,
  doublons fermés avec lien vers l'originale.
- `Backlog` → `Ready` seulement quand la DoR est remplie
  (critères testables, spec liée, dépendances connues,
  périmètre tenant dans une PR).
- Issues périmées ou abandonnées : fermées « not planned »
  avec le motif en commentaire, jamais supprimées en silence.

### 4. Démarrer une tâche

- Vérifier le WIP : une issue `In progress` par personne.
- Passer en `In progress`, s'assigner, créer la branche
  depuis `dev` : `feat/<issue>-<slug>` ou
  `fix/<issue>-<slug>` (préfixe = type Conventional Commits).
- Depuis VS Code : extension GitHub Pull Requests and Issues,
  « Start working on issue » crée la branche ; sinon
  `gh issue develop <numéro>` ou création manuelle au même nom.

### 5. Faire avancer et lier la PR

- Commits : `Refs #<issue>` ; PR vers `dev` : `Closes
  #<issue>`, titre Conventional Commits, gabarit de PR rempli.
- PR ouverte → statut `In review`. Blocage → label `blocked`
  + commentaire nommant le bloqueur (issue ou décision liée) ;
  le statut ne change pas.
- Décisions de périmètre prises en route : commentaire dans
  l'issue ; décision d'architecture durable : ADR (MADR) lié.

### 6. Clore

- Fusion squash dans `dev`, CI verte, revue approuvée :
  statut `Done`, issue fermée par `Closes` ou à la main après
  vérification des critères (selon la branche par défaut).
- DoD vérifiée : tests, documentation, ligne de changelog si
  visible, rien en plan sans issue de suivi.
- À la release : issues de la version en `Released` si le
  board a ce statut, milestone close.

### 7. Tenir le board

- Le board dit la vérité : pas d'issue `In progress` sans
  branche ni activité, pas de `Done` non fusionné.
- Revue régulière du `Backlog` et des `blocked` anciens.
- Depuis VS Code, les issues et PR se consultent via
  l'extension GitHub Pull Requests and Issues ; le board
  Projects se consulte sur le web. Recommander l'extension
  dans `.vscode/extensions.json`.

## Contraintes

- Aucune donnée personnelle réelle ni secret dans une issue,
  un commentaire ou une capture : exemples génériques.
- Un agent ne ferme pas une issue dont les critères ne sont
  pas vérifiés, et ne s'assigne pas dix tâches en parallèle.
- Sans accès GitHub, produire les textes d'issues prêts à
  coller et le dire, plutôt que prétendre les avoir créées.

## Résultat attendu

Un board à jour où chaque tâche a un état vrai, des critères
vérifiables, un lien vers sa spec et, une fois démarrée, vers
sa branche et sa PR — traçabilité spec → issue → PR → release
intacte.
