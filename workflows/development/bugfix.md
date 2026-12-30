# Workflow Bugfix

## Objectif

Diagnostiquer et corriger un défaut en traitant sa cause
racine, avec le changement le plus petit qui restaure le
comportement attendu, sans réécriture opportuniste.

Un bug suppose un comportement attendu connu. S'il n'est
documenté nulle part, la première étape est de l'établir
(spec, décision, arbitrage) : ajouter du comportement relève
de `feature-delivery.md`, pas d'un « fix » vers une
préférence inventée.

Conventions : `task-tracking.md`, `git-workflow.md`,
`code-review.md`.

## Déclencheurs

- Signalement d'un dysfonctionnement, écart constaté entre
  réel et spécification, régression détectée par un test,
  une revue ou un utilisateur.

## Triage par sévérité

À la création de l'issue (formulaire bug), sévérité proposée
puis confirmée au triage :

| Sévérité | Critère | Réaction |
| --- | --- | --- |
| `critical` | service inutilisable, perte ou corruption de données, faille de sécurité exploitable | immédiate, hotfix si en production |
| `high` | fonction importante cassée sans contournement | avant tout nouveau développement |
| `medium` | fonction dégradée, contournement existant | planifiée au prochain cycle |
| `low` | gêne mineure, cosmétique | backlog, regroupée si possible |

Label `severity: …` sur l'issue (voir `task-tracking.md` §7).

## Phases

### 1. Qualifier

- Symptôme exact, comportement attendu et sa source,
  environnement et version concernés (`vX.Y.Z` ou commit).
- Chercher les doublons et les régressions connues ; lier
  les issues liées.

### 2. Reproduire

- Étapes de reproduction minimales et fiables, données
  d'exemple génériques (jamais de données personnelles
  réelles dans l'issue).
- **Test qui échoue** : écrire le test de régression qui
  démontre le bug avant de corriger. Non reproductible =
  le dire, instrumenter (logs), et ne pas « corriger » au
  hasard.

### 3. Localiser la cause racine

- Remonter du symptôme à la cause : `git bisect` si
  régression, lecture du code et des logs, hypothèses
  vérifiées une à une.
- Distinguer cause racine et symptômes voisins : corriger
  la cause, lister les autres endroits touchés par le même
  défaut.

### 4. Corriger

- Branche `fix/<issue>-<slug>` depuis `dev` — ou
  `hotfix/<issue>-<slug>` depuis `main` si le bug est en
  production et critique/haut.
- Changement minimal et focalisé ; le refactor opportuniste
  devient une issue séparée.
- Le test de régression passe, la suite complète reste
  verte ; vérifier les cas limites voisins du correctif.

### 5. Revoir et fusionner

- PR vers `dev` (ou `main` pour un hotfix), revue selon
  `code-review.md`, checklist réduite au périmètre pour un
  hotfix urgent mais jamais supprimée.
- Ligne de changelog `Fixed` (et `Security` si pertinent).
- Hotfix : après fusion dans `main` et publication patch,
  **reporter dans `dev`** immédiatement.
- Issue fermée avec la cause racine et la version qui
  corrige, une fois les critères vérifiés.

## Revert d'abord

Si un changement récent casse la production et que le
correctif n'est pas évident et rapide : **revert d'abord**,
diagnostiquer ensuite. Restaurer un état connu vaut mieux
qu'un correctif précipité sur un système cassé.

- `revert: <type>(<scope>): <description>` avec
  `This reverts commit <sha>.`
- Le revert passe par une PR comme le reste, en voie rapide
  si l'urgence l'exige, et l'issue du bug reste ouverte
  jusqu'au vrai correctif.

## Postmortem

Pour tout bug `critical`, et `high` si récurrent :

- Chronologie factuelle : introduction, détection,
  mitigation, correction.
- Cause racine et facteurs contributifs (test manquant,
  revue trop rapide, alerte absente…).
- Actions de prévention en issues GitHub assignées, avec
  échéance : test ajouté, garde-fou, alerte, documentation.
- Sans blâme individuel : on corrige le système qui a laissé
  passer le bug.

## Erreurs et blocages

- Comportement attendu introuvable : arbitrage avant code.
- Correction impossible sans rupture : le dire, proposer
  `BREAKING-CHANGE:` et migration, faire valider.
- Bug dans une dépendance : contournement documenté, issue
  amont liée, suivi de la correction amont.

## Sorties

- Correctif fusionné (et publié si hotfix), test de
  régression en place, cause racine consignée dans l'issue.
- Postmortem et actions de prévention si sévérité l'exige.
