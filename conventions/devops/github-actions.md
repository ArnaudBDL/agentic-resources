---
name: github-actions
description: Convention GitHub Actions
status: draft
maturity: experimental
---

# Convention GitHub Actions

## Objectif

Définir comment les workflows GitHub Actions sont organisés,
déclenchés et sécurisés, pour que chaque environnement ait
un déclencheur clair et qu'aucun déploiement ne parte par accident.

## Statut et renvois (défaut maison adaptable)

Le flux décrit ici (`feature/*` -> `dev` -> `stage` -> `main`,
`stage` = environnement de test, `main` = publication /
production) est le défaut maison
adaptable pour un nouveau projet sans modèle de branches établi.
Si un projet a déjà un modèle réel différent, le modèle du projet
prime et on adapte : la méthode d'adaptation est le skill
`skills/infrastructure/github-actions/github-actions-workflow-setup/SKILL.md`, coordonnée par le
workflow `workflows/devops/github-actions-initialization.md`.

## Présent dès la génération

Un projet généré depuis la bibliothèque est livré avec son workflow
**CI/CD GitHub Actions présent** (au minimum l'intégration : install,
lint, tests sur push/pull request), pas « à ajouter plus tard ». Son
absence n'est acceptable que comme **écart explicite signalé** dans
le plan et le README du projet, avec la raison. Gabarit de départ :
`templates/github/ci.yml`.

## Organisation

- Un workflow par environnement et par responsabilité, dans
  `.github/workflows/`, nommé d'après sa cible
  (`stage.yml`, `main.yml`) ou son rôle (`ci.yml`).
- Le nom affiché du workflow dit ce qu'il fait et où
  (« Deploy to Staging », « Deploy to Production »).
- Déclarer l'environnement GitHub (`environment:`) pour les
  déploiements, afin de bénéficier des protections et des secrets
  propres à chaque environnement.

## Déclencheurs

Le déclencheur fait partie du contrat de déploiement :

| Cible | Déclencheur | Sens |
|---|---|---|
| Intégration | push / pull request | vérifier, ne rien déployer |
| Développement | push sur la branche `dev` | mettre à jour l'environnement dev |
| Test | push sur la branche `stage` | déployer la copie de la finale à tester |
| Production | push sur la branche `main` | publier l'application finale |

- La production se déploie au push sur `main` : `main` est la
  publication, et le merge sur `main` n'a lieu qu'après
  validation sur `stage` et feu vert du porteur (voir
  `BOOTSTRAP.md`, section « Branches, déploiement, commit
  initial »). Le feu vert est en amont, dans le merge, pas dans
  un geste supplémentaire après.
- Le tag versionné `vX.Y.Z` est réservé aux releases
  versionnées (SemVer, changelog) ; il identifie une version,
  il n'est pas une condition de déploiement.
- Le flux de branches associé : `feature/<nom>` → merge dans
  `dev` → merge dans `stage` → validation → merge dans `main`
  par le porteur → push `main` en production.
- Aucun déclencheur implicite ou trop large (`on: [push]` sans filtre)
  pour un workflow qui déploie.

## Sécurité

- Tous les secrets (SSH, tokens, mots de passe) vivent dans les
  secrets GitHub, de préférence au niveau de l'environnement.
  Jamais en clair dans le workflow, jamais affichés dans les journaux.
- Permissions minimales : déclarer `permissions:` au plus juste
  pour chaque workflow ou job.
- Épingler les actions tierces au minimum par version, et
  préférer une référence immuable (SHA) quand elle est
  disponible, en particulier pour les actions sensibles
  (SSH, déploiement) ; jamais de référence flottante.
- La clé SSH de déploiement est dédiée au projet et à
  l'environnement, révocable sans toucher aux autres accès.

## Contenu des jobs

- Étapes nommées et lisibles : checkout, vérifications, déploiement,
  validation. Le journal doit raconter le déploiement.
- Scripts distants en échec rapide : `set -euo pipefail` dès la
  première ligne.
- Vérifications avant action irréversible : présence des fichiers
  attendus, validité de la configuration, version identifiée.
- Le mécanisme de déploiement suit le skill dédié
  (clone propre, bascule atomique, ancienne version conservée
  jusqu'à validation).
- Journaliser la version déployée (commit, et tag de release quand il existe) dans la sortie.

## Échecs et reprise

- Un workflow en échec laisse l'environnement dans l'état précédent :
  pas de déploiement à moitié appliqué.
- Ne pas relancer en boucle un déploiement en échec sans avoir
  compris la cause ; corriger par un nouveau commit.
- Toute correction passe par Git : jamais de modification directe
  sur le serveur pour « débloquer » un déploiement.

## Documentation

- Le flux complet (branches, merges, déclencheurs, tags de release) est documenté
  dans la documentation du projet, pas seulement dans les workflows.
- Chaque nouveau workflow est ajouté à cette documentation
  dans le même commit.

## Présence obligatoire dès la génération (complément bloquant)

`.github/workflows/` CI/CD est **obligatoire dès la génération du
projet, jamais absent** : au minimum intégration continue
(installation, lint, tests découpés par domaine, build assets
SCSS) sur les branches du GitFlow maison, et déploiement ou
publication selon le cadrage. Un projet généré sans workflow est
un défaut bloquant à la vérification, sans exception autre qu'une
décision contraire explicite tracée au profil. Les agents et
skills Copilot copiés en local (`.github/agents/`,
`.github/skills/`) font partie de la même exigence de complétude.

## CI sécurité (socle imposé)

Dans le workflow d'intégration, dès la génération, sans question
d'initialisation :

- **Audit des dépendances** à chaque exécution (outil natif de
  la stack ou équivalent) : rapport visible dans le journal,
  **blocage du merge/déploiement sur vulnérabilité critique**
  (et haute selon le cadrage) ; une vulnérabilité tolérée
  temporairement est tracée avec échéance, jamais ignorée en
  silence.
- **Scan de secrets** sur le dépôt et l'historique : un secret
  détecté **bloque** le workflow ; le secret exposé est révoqué
  et tourné, pas seulement retiré du fichier.
- Mises à jour de dépendances proposées automatiquement
  (propositions relues, jamais fusionnées sans contrôle) pour
  que l'audit ne devienne pas un mur d'alertes ignorées.
- Échec de ces contrôles = échec de CI comme un test rouge :
  pas de déploiement par-dessus sans décision tracée.
