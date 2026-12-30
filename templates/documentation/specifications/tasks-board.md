# Gabarit de board de tâches — `TASKS.md`

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `TASKS.md` à la racine du projet ou
> du dossier de delivery, remplacer le nom du projet et les tâches
> d'exemple par les tâches réelles, puis supprimer ce mode d'emploi.
> Les règles complètes sont dans le skill `kanban-tasks` ; le format
> des métadonnées est contraint par `task-schema`. Exemple générique :
> aucun nom de projet réel, aucune date à conserver telle quelle.

Rappels qui conditionnent la validité du board :

- Colonnes obligatoires, en majuscules, dans l'ordre : `BACKLOG`,
  `DOING`, `REVIEW`, `DONE`, `PAUSED` ; `NOTAS` optionnelle, sans
  tâches.
- Une tâche = un titre `###` + métadonnées indentées de deux espaces.
- Propriétés fermées : `id`, `tags`, `priority`, `workload`,
  `milestone`, `start`, `due`, `updated`, `detail`,
  `defaultExpanded`. Aucune propriété `status` : l'état est la colonne.
- Sprint uniquement via `milestone: sprint-YY-MM_N`.
- `detail: ./tasks/T-XXX.md` implique que le fichier existe, créé
  depuis `task-detail-template`.

## Board à copier

```md
# Tasks - Nom du projet

## BACKLOG

### Préparer la page de confirmation d'inscription

  - id: T-003
  - tags: [frontend, inscription]
  - priority: medium
  - workload: Easy
  - milestone: sprint-26-05_2

### Étudier l'export des données au format CSV

  - id: T-004
  - tags: [backend, export]
  - priority: low

## DOING

### Ajouter la validation du formulaire de contact

  - id: T-001
  - tags: [frontend, validation]
  - priority: high
  - workload: Medium
  - milestone: sprint-26-05_1
  - start: 2026-05-04
  - due: 2026-05-15
  - detail: ./tasks/T-001.md
  - defaultExpanded: true

## REVIEW

### Corriger l'affichage des dates dans la liste des commandes

  - id: T-002
  - tags: [frontend, commandes]
  - priority: medium
  - workload: Easy
  - milestone: sprint-26-05_1
  - start: 2026-05-06
  - updated: 2026-05-08
  - detail: ./tasks/T-002.md

## DONE

### Mettre en place la structure initiale du projet

  - id: T-000
  - tags: [setup]
  - priority: high
  - workload: Medium
  - milestone: sprint-26-05_1
  - start: 2026-05-04
  - updated: 2026-05-05

## PAUSED

### Brancher l'envoi d'e-mails transactionnels

  - id: T-005
  - tags: [backend, email]
  - priority: medium
  - workload: Hard
  - updated: 2026-05-07
  - detail: ./tasks/T-005.md

## NOTAS

- Revue du board chaque lundi matin.
- Les arbitrages ouverts ne deviennent pas des tâches.
```

## Lecture de l'exemple

- `T-004` n'a pas de `milestone` : idée en backlog, pas encore
  planifiée dans un sprint. C'est préférable à un sprint fictif.
- `T-002` est en `REVIEW` avec `updated` renseigné : l'exécution est
  finie, la validation ne l'est pas encore. Elle ne passera en `DONE`
  qu'après revue.
- `T-005` est en `PAUSED` : la raison du blocage doit être écrite
  dans `tasks/T-005.md`, sinon la tâche est perdue.
- `T-000` illustre une tâche terminée et validée ; un projet réel
  commence en général à `T-001`.

## Contrôle avant livraison

Reprendre la checklist du skill `kanban-tasks` : colonnes, propriétés
fermées, `id` uniques, milestones au format `sprint-YY-MM_N`, chemins
`detail` existants, aucune tâche `DONE` non validée, aucune tâche
`PAUSED` sans raison écrite.
