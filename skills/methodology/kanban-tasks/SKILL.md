---
name: kanban-tasks
description: crée et maintient un board TASKS.md en Markdown compatible avec l'extension Markdown Kanban Roadmap. utiliser pour planifier des sprints, créer ou déplacer des tâches, tenir les fichiers de détail et contrôler le board avant livraison.
---

# Kanban Tasks

## Objectif

Tenir le suivi d'exécution d'un projet dans un fichier `TASKS.md`
lisible en Markdown brut et affichable en board par l'extension
Markdown Kanban Roadmap, sans propriétés inventées.

Le board décrit **l'état d'avancement du travail**. Il ne remplace ni
les spécifications (ce qu'il faut construire), ni les décisions
(pourquoi), ni le code (comment). Une tâche qui contredit une spec
validée signale un écart à arbitrer, elle ne réécrit pas la spec.

## Entrées

Selon leur disponibilité :

- le `TASKS.md` existant et son dossier `tasks/` de détails ;
- les spécifications validées ou prêtes dont les tâches découlent ;
- les arbitrages ouverts, qui ne doivent pas devenir des tâches
  d'implémentation tant qu'ils ne sont pas tranchés ;
- les dates de sprint et échéances connues du projet ;
- les conventions du projet sur l'emplacement du board.

Une information absente (date, sprint, priorité) n'est pas inventée :
la propriété correspondante est omise ou la question est signalée.

## Structure du board

Le board est un fichier `TASKS.md`, à la racine du projet ou du
dossier de delivery concerné. Il commence par un titre `#` puis les
colonnes, titres `##` en majuscules, dans cet ordre exact :

| Colonne | Signification |
|---|---|
| `## BACKLOG` | Tâche identifiée, pas encore commencée |
| `## DOING` | Tâche en cours d'exécution |
| `## REVIEW` | Exécution terminée, en attente de revue ou de validation |
| `## DONE` | Tâche terminée **et** validée |
| `## PAUSED` | Tâche suspendue, bloquée ou sortie temporairement du flux |
| `## NOTAS` | Notes libres du board (colonne optionnelle) |

Règles de structure :

- Les cinq premières colonnes existent toujours, même vides : une
  colonne vide reste visible dans l'extension et prouve que l'état
  a été considéré.
- Aucune autre colonne n'est créée. En particulier, pas de section
  par sprint, par personne ou par thème : ces lectures se font par
  filtrage sur les métadonnées.
- `NOTAS` ne contient pas de tâches : uniquement des notes libres
  du board (rappels, liens, conventions locales du board).

## Format d'une tâche

Chaque tâche est un titre `###` dans sa colonne, suivi de ses
métadonnées en liste indentée de deux espaces :

```md
### Ajouter la validation du formulaire de contact

  - id: T-004
  - tags: [frontend, validation]
  - priority: medium
  - workload: Medium
  - milestone: sprint-26-05_1
  - start: 2026-05-04
  - due: 2026-05-15
  - detail: ./tasks/T-004.md
  - defaultExpanded: true
```

Le titre est une action lisible (« Ajouter… », « Corriger… »,
« Préparer… »), pas un nom de fichier ni un code. Il reste stable :
renommer une tâche ne change jamais son `id`.

## Propriétés fermées

Seules les propriétés ci-dessous sont autorisées. Toute autre
propriété (`status`, `sprint`, `assignee`, `estimate`…) est interdite,
même si elle semble utile : l'extension ne la lira pas et le board
deviendra mensonger.

| Propriété | Obligatoire | Format | Rôle |
|---|---|---|---|
| `id` | oui | `T-XXX` (trois chiffres minimum) | Identifiant unique et permanent |
| `tags` | oui | `[tag1, tag2]` en kebab-case | Thèmes, couches, domaines |
| `priority` | oui | `high` \| `medium` \| `low` | Ordre de traitement relatif |
| `workload` | non | `Easy` \| `Medium` \| `Hard` \| `Extreme` | Effort estimé, grossier et honnête |
| `milestone` | oui si sprints utilisés | `sprint-YY-MM_N` | Sprint de rattachement |
| `start` | non | `YYYY-MM-DD` | Date de début prévue ou réelle |
| `due` | non | `YYYY-MM-DD` | Échéance |
| `updated` | non | `YYYY-MM-DD` | Dernier changement significatif d'état |
| `detail` | non | `./tasks/T-XXX.md` | Fichier de détail associé |
| `defaultExpanded` | non | `true` \| `false` (défaut `true`) | Affichage déplié dans l'extension |

Précisions :

- `id` : attribué une fois, jamais réutilisé après suppression d'une
  tâche. Au-delà de `T-999`, continuer en `T-1000` plutôt que de
  recycler des numéros.
- `tags` : peu de tags, stables, en minuscules. Un tag par couche ou
  domaine concerné suffit ; les tags ne remplacent pas la spec.
- `priority` est relative au board, pas absolue : si tout est `high`,
  rien ne l'est. Réévaluer lors de la planification du sprint.
- `workload` estime l'effort, pas la durée calendaire. `Extreme`
  signale presque toujours une tâche à découper.
- `start` / `due` / `updated` : dates réelles ou engagées seulement.
  Pas de date de complaisance pour « remplir » la tâche.
- Le schéma machine de ces métadonnées est `task-schema`
  (`schemas/tasks/task.schema.json`) : en cas de doute sur un format,
  c'est lui qui fait foi.

## Sprints et milestones

Un sprint n'existe que par la propriété `milestone` des tâches :

- Format : `sprint-YY-MM_N` — `YY` année sur deux chiffres, `MM`
  mois sur deux chiffres, `N` numéro du sprint dans le mois.
  Exemples : `sprint-26-05_1` (premier sprint de mai 2026),
  `sprint-26-05_2`, `sprint-26-06_1`.
- Pas de section Markdown par sprint, pas de propriété `sprint` ou
  `iteration`.
- Le contenu d'un sprint se lit en filtrant les tâches par
  `milestone`, toutes colonnes confondues : c'est ce qui rend
  l'avancement du sprint visible (BACKLOG → DONE).
- Une tâche reportée change de `milestone` ; son `id` et son
  historique de détail ne changent pas. Le report est un fait à
  assumer, pas à masquer en gardant l'ancien sprint.
- Une tâche sans sprint (idée, dette lointaine) reste en `BACKLOG`
  sans `milestone` plutôt qu'avec un sprint fictif.

## Fichiers de détail

Une tâche qui demande des sous-étapes, du contexte ou des critères
d'acceptation reçoit un fichier `tasks/T-XXX.md`, référencé par la
propriété `detail`. Structure imposée :

````md
# T-004

- steps:
  - [ ] Identifier les champs à valider
  - [ ] Ajouter les règles de validation côté client
  - [ ] Ajouter les messages d'erreur utilisateur
  - [ ] Tester les cas valides et invalides

```md
Ajouter la validation du formulaire de contact pour empêcher les
soumissions incomplètes ou invalides.

Critères d'acceptation :

- Un champ obligatoire vide bloque l'envoi et affiche un message.
- Une adresse e-mail mal formée est signalée avant envoi.
```
````

Règles du fichier de détail :

- Le titre `# T-XXX` reprend exactement l'`id` de la tâche.
- `steps` est la seule propriété supportée : une checklist Markdown
  indentée sous `- steps:`. Chaque step est vérifiable ; cocher au
  fur et à mesure, pas en bloc à la fin.
- La description libre va dans un bloc ```` ```md ```` après `steps` :
  contexte, contraintes, critères d'acceptation observables, liens
  vers la spec ou la décision concernée.
- Aucune autre propriété n'est ajoutée au fichier de détail.
- `detail` renseigné ⇒ le fichier existe. Un chemin `detail` cassé
  est un défaut du board, à corriger avant livraison.
- Le gabarit de départ est `task-detail-template`.

Quand créer un détail ? Dès que la tâche dépasse un titre évident :
plusieurs étapes, un critère d'acceptation non trivial, un risque,
une dépendance. Une tâche d'une ligne sans ambiguïté peut s'en passer.

## Instructions

### 1. Créer un board

1. Choisir l'emplacement : racine du projet ou dossier de delivery,
   selon la convention du projet ; un seul board par périmètre.
2. Partir du gabarit `tasks-board-template`.
3. Créer les cinq colonnes obligatoires dans l'ordre, plus `NOTAS`
   seulement si des notes libres sont réellement nécessaires.
4. Créer le dossier `tasks/` dès la première tâche avec détail.
5. Ne créer des tâches que depuis des specs prêtes ou des besoins
   confirmés ; les idées non arbitrées restent hors board ou en
   `NOTAS`, jamais déguisées en tâches d'implémentation.

### 2. Créer une tâche

1. Vérifier que le travail n'est pas déjà couvert par une tâche
   existante (chercher par titre, tags et spec liée).
2. Attribuer le prochain `id` libre.
3. Rédiger un titre d'action, placer la tâche dans la colonne de son
   état réel (en général `BACKLOG`).
4. Renseigner `id`, `tags`, `priority`, et `milestone` si la tâche
   entre dans un sprint ; ajouter les propriétés optionnelles
   seulement si l'information est réelle.
5. Créer le fichier de détail si la tâche le justifie, et référencer
   `detail`.
6. Découper toute tâche `Extreme` ou dont les steps dépassent
   durablement une dizaine d'items : une tâche = un livrable
   revuable.

### 3. Déplacer une tâche (changer d'état)

L'état est porté par la colonne, jamais par une propriété :

1. Déplacer le bloc complet (titre `###` + métadonnées) dans la
   colonne cible.
2. Mettre à jour `updated` lors d'un passage significatif en
   `REVIEW`, `DONE` ou `PAUSED`.
3. Conserver `id`, titre et `detail` inchangés.
4. Passage en `DONE` uniquement après validation (revue, tests,
   critères d'acceptation vérifiés) : « codé » n'est pas « terminé »,
   c'est `REVIEW`.
5. Passage en `PAUSED` : noter la raison du blocage dans le fichier
   de détail (créer le détail s'il n'existe pas). Une tâche en pause
   sans raison écrite est une tâche perdue.
6. Retour de `REVIEW` vers `DOING` si la revue demande des
   corrections ; les findings de revue sont consignés dans le détail.

### 4. Planifier un sprint

1. Sélectionner depuis `BACKLOG` les tâches du sprint selon priorité,
   dépendances et capacité réelle.
2. Poser `milestone: sprint-YY-MM_N` sur chacune ; vérifier que
   `due` et `workload` restent cohérents avec la capacité.
3. Signaler explicitement ce qui n'entre pas dans le sprint plutôt
   que de surcharger le milestone.
4. En fin de sprint : les tâches non terminées sont reportées
   (nouveau `milestone`), mises en `PAUSED` avec raison, ou
   abandonnées en connaissance de cause. Aucune ne reste rattachée
   à un sprint passé en silence.

### 5. Maintenir le board

- Mettre à jour le board dans le même cycle que le travail qu'il
  décrit : un board mis à jour « plus tard » est faux entre-temps.
- Cocher les `steps` au fil de l'exécution.
- Supprimer une tâche seulement si elle est devenue sans objet, et
  le dire ; ne jamais réutiliser son `id`. Une tâche abandonnée
  après travail commencé garde une trace dans son détail.
- Ne pas laisser `DOING` gonfler : trop de tâches en cours signale
  un problème de flux, pas de la productivité. Signaler plutôt que
  d'empiler.

## Contrôle avant livraison

Avant de considérer le board comme valide, vérifier :

- [ ] Les cinq colonnes obligatoires existent, en majuscules, dans
      l'ordre ; `NOTAS` seulement si utilisée.
- [ ] Chaque tâche commence par `###` et ses métadonnées sont
      indentées sous le titre.
- [ ] Aucune propriété hors de la liste fermée ; aucune propriété
      `status`.
- [ ] Chaque `id` est unique, au format `T-XXX`, et n'a pas été
      réutilisé.
- [ ] `priority` et `workload` appartiennent aux énumérations.
- [ ] Chaque `milestone` respecte `sprint-YY-MM_N`.
- [ ] Les dates sont au format `YYYY-MM-DD` et plausibles
      (`start` ≤ `due` quand les deux existent).
- [ ] Chaque chemin `detail` pointe vers un fichier existant dont le
      titre `# T-XXX` correspond.
- [ ] Chaque fichier de détail respecte la structure `steps` +
      bloc de description.
- [ ] Aucune tâche en `DONE` sans validation ; aucune tâche en
      `PAUSED` sans raison écrite.
- [ ] Aucune tâche ne transforme un arbitrage ouvert en travail
      d'implémentation.

## Contraintes

- Ne pas inventer de propriété, de colonne ou de date.
- Ne pas créer de tâche depuis une hypothèse non confirmée sans la
  marquer comme telle hors du flux d'implémentation.
- Ne pas modifier l'état d'une tâche pour faire « propre » : le
  board reflète le réel, y compris les retards.
- Respecter la policy human-in-the-loop pour les arbitrages de
  priorité et de périmètre : proposer, ne pas trancher seul.
- Lors d'un commit du board, ajouter les fichiers de façon sélective
  (board et détails concernés), jamais un ajout global aveugle ;
  appliquer le contrôle secrets avant commit.

## Résultat attendu

- Un `TASKS.md` compatible extension, sans propriété inventée.
- Des tâches identifiées de façon stable, rattachées à leur sprint.
- Des fichiers de détail à jour pour les tâches qui en ont besoin.
- Un état du board qui correspond au travail réel, blocages inclus.
