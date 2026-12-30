# Exemple GitHub Actions — CI d'un projet créé, flux GitFlow maison

> **Statut : draft / experimental — non testé.**
> Workflows d'illustration pour le dépôt d'un **projet créé** avec la
> bibliothèque, jamais pour le dépôt agentic-resources lui-même.
> Aucun workflow n'a été exécuté ; vérifier avant activation.

## Ce que cet exemple illustre

La CI d'un projet créé, alignée sur le flux Git imposé : une branche
par feature, merge dans `dev`, `main` = publication. Conventional
Commits, SemVer + changelog, suivi des tâches sur GitHub.

La feature complète démontrée, de la branche au déploiement gardé :

1. **CI** (`ci.yml`) — sur push de branche feature, sur `dev`, et sur
   pull request vers `dev` ou `main` : vérification des messages de
   commit, lint, typage, tests, build. Concurrence annulée par branche
   pour ne pas gaspiller de minutes sur des commits dépassés.
2. **Release** (`release.yml`) — sur tag SemVer `v*.*.*` poussé depuis
   `main` : build de l'image, publication, puis déploiement derrière un
   environnement GitHub protégé : **feu vert humain obligatoire** avant
   la production, jamais de déploiement automatique silencieux.
3. **Secrets par nom uniquement** — les workflows référencent
   `secrets.<NOM>` ; aucune valeur, aucun jeton, aucune clé dans les
   fichiers. La liste des noms attendus est documentée ci-dessous.

## Arborescence

```text
.github/workflows/
├── ci.yml        # lint + typage + tests + build, flux GitFlow
└── release.yml   # tag SemVer -> image -> déploiement sous feu vert
```

Dans un projet créé, ces fichiers vivent à la racine du dépôt du projet
(`.github/` à côté de `.ai/`, `apps/`, `docker/`, `docs/`).

## Comment lire cet exemple

1. `ci.yml`, bloc `on:` — quelles branches déclenchent quoi, et pourquoi.
2. `ci.yml`, jobs — l'ordre des vérifications, du plus rapide au plus lent.
3. `release.yml` — la frontière entre automatique et feu vert humain.
4. La section secrets ci-dessous — ce qu'il faut créer dans GitHub,
   par nom, avant le premier run.

## Secrets attendus (noms seulement)

À créer dans les réglages du dépôt du projet créé
(Settings → Secrets and variables → Actions), valeurs jamais commitées :

| Nom                    | Usage                                  |
|------------------------|----------------------------------------|
| `REGISTRY_USERNAME`    | Publication de l'image de release      |
| `REGISTRY_PASSWORD`    | Publication de l'image de release      |
| `DEPLOY_HOST`          | Hôte cible du déploiement              |
| `DEPLOY_USER`          | Utilisateur SSH de déploiement         |
| `DEPLOY_SSH_KEY`       | Clé privée SSH de déploiement          |

`GITHUB_TOKEN` est fourni par GitHub : permissions déclarées au minimum
dans chaque workflow, jamais élargies « au cas où ».

## Réglages du dépôt à faire à la main

Ces protections ne vivent pas dans les workflows ; l'exemple les suppose :

- protection de `main` et `dev` : pull request obligatoire, CI verte
  requise, pas de push direct ;
- environnement `production` avec approbation manuelle requise ;
- actions tierces épinglées par version (`<version>`), idéalement par
  SHA complet, mises à jour relues comme du code.

## Limites

- Commandes `npm` génériques : adapter à la stack du projet créé
  (placeholders `<commande-...>` là où la stack décide).
- Pas de matrice multi-versions : à ajouter si le projet publie une
  bibliothèque, inutile pour une application déployée.
- Exemple non testé : premier run sur une branche feature, en relisant
  les logs, avant de protéger `dev` et `main` dessus.

## Renvois

- Conventions : `github-actions-convention`, `git-workflow-convention`,
  `versioning-convention`
- Skills : `github-actions-workflow-setup-skill`, `ssh-deployment-skill`,
  `github-tasks-skill`
- Workflow : `github-actions-initialization-workflow`
- Politiques : `secrets-hygiene-policy`, `human-in-the-loop-policy`
