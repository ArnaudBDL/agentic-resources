# Gabarits GitHub

Fichiers de plateforme à installer dans chaque projet, à
l'initialisation. Génération non destructive : si un fichier
existe déjà dans le projet, le comparer et fusionner, ne
jamais l'écraser en silence.

## Où installer chaque fichier

| Gabarit | Destination dans le projet | Rôle |
| --- | --- | --- |
| `pull-request-template.md` | `.github/pull_request_template.md` | gabarit de PR (issue liée, tests, changelog) |
| `issue-form-bug.yml` | `.github/ISSUE_TEMPLATE/bug.yml` | formulaire de signalement de bug |
| `issue-form-feature.yml` | `.github/ISSUE_TEMPLATE/feature.yml` | formulaire de feature |
| `CODEOWNERS` | `.github/CODEOWNERS` | revue exigée des propriétaires par zone |
| `SECURITY.md` | `SECURITY.md` (racine) ou `.github/SECURITY.md` | politique de signalement de vulnérabilités |
| `CONTRIBUTING.md` | `CONTRIBUTING.md` (racine) ou `.github/CONTRIBUTING.md` | guide de contribution (GitFlow, commits, PR) |
| `CHANGELOG.md` | `CHANGELOG.md` (racine) | changelog Keep a Changelog |
| `ci.yml` | `.github/workflows/ci.yml` | intégration continue, présente dès la génération |

Ce `README.md` reste dans la bibliothèque : il ne s'installe
pas dans le projet.

## À adapter à l'installation

- `CODEOWNERS` : comptes ou équipes réels, chemins réels du
  projet ; décommenter les règles utiles.
- `SECURITY.md` : adresse de contact, versions supportées,
  délais de réponse et de correction.
- `CONTRIBUTING.md` : commandes réelles de la stack
  (installation, lancement, tests, lint).
- `CHANGELOG.md` : organisation et dépôt dans les liens de
  comparaison, première version réelle.
- `ci.yml` : commandes réelles de la stack (installation, lint,
  tests) à la place des TODO ; un projet généré est livré avec ce
  workflow présent, ou l'écart est explicite et signalé.
- Formulaires d'issue : labels existants dans le dépôt
  (`type: feat`, `type: fix`, …) ; créer les labels manquants.
- Optionnel : `.github/ISSUE_TEMPLATE/config.yml` avec
  `blank_issues_enabled: false` pour imposer les formulaires.

## Réglages plateforme associés

À configurer une fois le dépôt créé (voir
`conventions/general/git-workflow.md` §7 et
`conventions/general/task-tracking.md`) :

- branches `main` (publication) et `dev` (intégration) ;
- rulesets sur `main` et `dev` : PR obligatoire, CI verte,
  revue CODEOWNERS, pas de force-push ;
- fusion squash activée comme méthode par défaut ;
- secret scanning et push protection si l'offre le permet ;
- board GitHub Projects lié au dépôt, champ statut
  (Backlog, Ready, In progress, In review, Done, Released)
  et drapeau `blocked` ;
- extension VS Code GitHub Pull Requests and Issues
  recommandée dans `.vscode/extensions.json` pour suivre
  issues et PR depuis l'éditeur.
