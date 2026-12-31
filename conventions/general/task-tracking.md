---
name: task-tracking
description: Suivi des tâches : GitHub Issues et Projects
status: draft
maturity: experimental
---

# Suivi des tâches : GitHub Issues et Projects

## 1. Décision

Le suivi des tâches se fait sur **GitHub Issues + GitHub
Projects, pour tous les projets, y compris les petits**.
Pas de board Markdown local, pas de `TASKS.md`, pas de profil
« solo » : tout projet est versionné sur GitHub, le suivi y
vit aussi, là où sont le code, les PR et la CI.

Le suivi est consultable et modifiable **depuis VS Code**
(§8), ce qui rend le fichier local inutile.

Ressources liées : skill `skills/methodology/github-tasks/`,
gabarits `templates/github/` (formulaires d'issue, PR),
`conventions/general/git-workflow.md` (branches, `Closes
#123`).

## 2. Ce qu'est une issue, ce qu'elle n'est pas

- Une issue = une unité de travail livrable et vérifiable :
  feature, bug, tâche technique, documentation.
- Une issue n'est pas une spécification : elle **référence**
  la spec (lien vers le document, section ou exigence
  numérotée) et porte les critères d'acceptation de son
  périmètre.
- Une issue n'est pas un arbitrage ouvert : tant qu'une
  décision n'est pas tranchée, elle reste un arbitrage
  (documenté comme tel), pas une tâche d'implémentation.
  Une issue « décider de X » est possible si elle nomme qui
  décide et ce qui clôt la décision.
- Trop gros pour une PR relisible = trop gros pour une
  issue : découper en issues filles reliées à une issue
  parente (task list ou sub-issues).

## 3. États

Le board Projects porte un champ statut unique :

| Statut | Signification | Entrée |
| --- | --- | --- |
| `Backlog` | identifié, pas encore prêt | création |
| `Ready` | prêt à démarrer (DoR §5) | triage |
| `In progress` | branche ouverte, travail en cours | assignation + branche |
| `In review` | PR ouverte vers `dev` | ouverture de la PR |
| `Done` | fusionné dans `dev`, critères vérifiés | fusion |
| `Released` | publié depuis `main` (optionnel selon projet) | release |

- `blocked` est un **drapeau** (label + champ du board),
  pas un statut : une issue bloquée garde son statut et dit
  par quoi elle est bloquée (lien vers l'issue ou la décision
  bloquante). Ne pas créer de colonne « Paused » qui confond
  état et blocage.
- Fermeture : par `Closes #123` à la fusion quand la branche
  par défaut le permet, sinon à la main après vérification
  des critères — jamais avant. Une issue fermée comme
  « not planned » dit pourquoi en commentaire.

## 4. Limites WIP

- `In progress` : une issue par personne à la fois par
  défaut (deux maximum, dont une en attente de revue).
- `In review` : si la file de revue grossit, on arrête de
  démarrer et on relit. La revue est le goulot, pas le code.
- Un agent IA compte comme une personne pour le WIP : pas de
  dix branches ouvertes en parallèle sans relecteur.

## 5. Definition of Ready (DoR)

Une issue passe en `Ready` quand :

- le problème ou le besoin est énoncé en une ou deux phrases ;
- les critères d'acceptation sont observables et testables ;
- la spec ou la décision de référence est liée, ou l'absence
  de spec est assumée et dite ;
- les dépendances sont connues et liées ;
- le périmètre tient dans une PR relisible, ou le découpage
  est fait ;
- aucun arbitrage ouvert ne conditionne le travail.

## 6. Definition of Done (DoD)

Une issue passe en `Done` quand :

- le code est fusionné dans `dev` via une PR relue, CI verte ;
- les tests couvrent les critères d'acceptation (et le test
  de régression pour un bug) ;
- la documentation touchée est à jour ;
- la ligne de changelog est ajoutée si le changement est
  visible des utilisateurs (voir `versioning.md`) ;
- accessibilité, i18n, performance et sécurité ont été
  considérées quand le changement les touche ;
- rien n'est laissé en plan sans issue de suivi créée.

## 7. Labels

Jeu de labels minimal, constant d'un projet à l'autre :

- Type (aligné Conventional Commits) : `type: feat`,
  `type: fix`, `type: docs`, `type: refactor`,
  `type: chore`, `type: test`, `type: ci`.
- Priorité : `priority: high`, `priority: medium`,
  `priority: low`.
- État spécial : `blocked`, `needs-decision`,
  `good-first-issue` si pertinent.
- Zone : `area: <module>` selon les modules du projet.
- Sévérité des bugs : `severity: critical|high|medium|low`
  (voir `workflows/development/bugfix.md`).

Pas de label qui duplique le statut du board. Les milestones
regroupent les issues d'une version ou d'une échéance ; elles
ne remplacent pas le board.

## 8. Visibilité dans VS Code

- Extension **GitHub Pull Requests and Issues** (officielle) :
  issues et PR du dépôt consultables, créables et commentables
  depuis l'éditeur ; démarrage de travail sur une issue =
  branche créée au bon nom.
- **GitHub Projects** : board web lié au dépôt ; depuis VS
  Code, l'extension ci-dessus couvre les issues, le board se
  consulte dans le navigateur ou via les vues du projet.
  Le projet recommande l'extension dans
  `.vscode/extensions.json`.
- Un agent qui travaille dans le dépôt lit les issues via
  l'API/`gh` quand il y a accès, sinon demande le numéro et
  le contenu plutôt que d'inventer l'état du board.

## 9. Formulaires d'issue

Deux formulaires YAML dans `.github/ISSUE_TEMPLATE/`
(gabarits : `templates/github/issue-form-bug.yml`,
`templates/github/issue-form-feature.yml`) :

- **Bug** : comportement attendu, comportement observé,
  étapes de reproduction, environnement, sévérité proposée.
- **Feature** : problème, proposition, critères d'acceptation,
  spec liée, hors périmètre.

Les issues vides sont désactivées (`config.yml` avec
`blank_issues_enabled: false`) sauf choix contraire écrit du
projet.

## 10. Traçabilité spec → issue → PR → release

- Spec : exigences numérotées, stables.
- Issue : référence les exigences qu'elle couvre.
- Branche : `feat/123-<slug>` ; commits : `Refs #123`,
  PR : `Closes #123` (voir `git-workflow.md` §8 sur la
  branche par défaut).
- Changelog : la version qui publie l'issue.
- À tout moment, on peut répondre à « pourquoi ce code
  existe » en remontant PR → issue → spec/décision, et à
  « où en est cette exigence » en descendant spec → issues.

## 11. Hygiène du board

- Triage régulier : nouvelles issues étiquetées, doublons
  fermés avec lien, `Backlog` relu, issues périmées fermées
  en le disant.
- Une issue `In progress` sans activité ni commentaire depuis
  longtemps retourne en `Ready` ou est fermée : le board dit
  la vérité ou il ne sert à rien.
- Les commentaires d'issue portent les décisions de périmètre
  prises en cours de route ; une décision d'architecture
  durable va en ADR (MADR) et est liée depuis l'issue.
