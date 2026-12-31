---
name: git-workflow
description: Flux de travail Git
status: draft
maturity: experimental
---

# Flux de travail Git

## 1. Objectif et périmètre

Convention Git commune à tous les projets qui adoptent cette
bibliothèque, indépendamment de la stack : modèle de branches
GitFlow, messages de commit au format Conventional Commits
intégral, ajout sélectif, contrôle des secrets, revue et
protection des branches.

Ressources liées : `conventions/general/versioning.md` (SemVer,
changelog, tags), `conventions/general/task-tracking.md`
(issues), `workflows/development/code-review.md`,
`workflows/development/feature-delivery.md`,
`workflows/development/bugfix.md`,
`workflows/development/release.md`, gabarits
`templates/github/`.

## 2. Principes

- L'historique est une documentation : chaque commit est
  focalisé, autonome et explique le pourquoi.
- Une branche par feature ; la validation se fait avant
  l'intégration, pas après.
- `main` ne sert qu'à la publication : ce qui y entre est
  livrable et étiqueté.
- Aucun secret dans le dépôt, jamais, même temporairement.
- Génération non destructive : un agent ne réécrit pas
  l'historique partagé et ne force aucun push sans demande
  explicite du porteur.

## 3. Modèle de branches (GitFlow)

| Branche | Rôle | Part de | Fusionne dans |
| --- | --- | --- | --- |
| `main` | publication uniquement, état livré | — | — |
| `dev` | intégration des features validées | `main` | `main` (release) |
| `feat/<slug>` | une feature | `dev` | `dev` |
| `fix/<slug>` | correction non urgente | `dev` | `dev` |
| `hotfix/<slug>` | correction urgente en production | `main` | `main` **et** `dev` |
| `release/<version>` | stabilisation d'une version (optionnel) | `dev` | `main` **et** `dev` |
| `docs/<slug>`, `refactor/<slug>`, `chore/<slug>`, `test/<slug>`, `ci/<slug>`, `build/<slug>`, `perf/<slug>`, `style/<slug>` | travaux sans feature | `dev` | `dev` |

Règles :

- Le préfixe de branche reprend le type Conventional Commits
  du changement principal (`feat/`, `fix/`, …), pas `feature/`.
- `<slug>` en kebab-case court, éventuellement préfixé du
  numéro d'issue : `feat/123-export-csv`.
- Une branche = une issue = une pull request. Durée cible :
  quelques jours au maximum ; au-delà, découper l'issue ou
  livrer derrière un feature flag (voir `feature-delivery`).
- Une feature validée (revue approuvée, CI verte) est fusionnée
  dans `dev`. `dev` n'est fusionnée dans `main` qu'au moment
  d'une publication, via le workflow `release`.
- Un hotfix part de `main`, retourne dans `main` (nouvelle
  version patch) et est reporté dans `dev` sans attendre,
  sinon la correction disparaît à la release suivante.
- Après fusion, la branche est supprimée (locale et distante).
- Pas de commit direct sur `main` ni sur `dev`, y compris
  pour un correctif d'une ligne : branche + PR, même courte.

## 4. Conventional Commits (spécification intégrale)

La spécification Conventional Commits 1.0.0 est adoptée telle
quelle, sans variante maison, pour que l'outillage (bump
SemVer, changelog, lint de messages) fonctionne sans
adaptation.

Format :

```text
<type>[scope optionnel][!]: <description>

[corps optionnel]

[pieds optionnels]
```

Types admis :

| Type | Usage | Effet SemVer |
| --- | --- | --- |
| `feat` | nouvelle fonctionnalité | mineur |
| `fix` | correction de bug | patch |
| `docs` | documentation seule | — |
| `style` | formatage, sans changement de comportement | — |
| `refactor` | restructuration sans changement de comportement | — |
| `perf` | amélioration de performance | patch |
| `test` | ajout ou correction de tests | — |
| `build` | système de build, dépendances de build | — |
| `ci` | configuration d'intégration continue | — |
| `chore` | maintenance diverse | — |
| `revert` | annulation d'un commit précédent | selon le commit annulé |

Règles :

- Description à l'impératif, en minuscule initiale, sans point
  final, 72 caractères au maximum. Langue : celle choisie par
  le projet, constante dans tout l'historique.
- Scope optionnel entre parenthèses, nom du module touché :
  `feat(auth): …`, `fix(api): …`.
- Changement cassant : `!` avant les deux-points **et/ou**
  pied `BREAKING-CHANGE: <description de la rupture et de la
  migration>`. Les deux formes sont reconnues par la
  spécification ; le pied est obligatoire dès que la rupture
  demande une action du consommateur.
- Pieds au format `Clé: valeur` (ou `Clé #valeur` pour les
  références). Références d'issues : `Closes #123`,
  `Fixes #123`, `Refs #123`. `Closes`/`Fixes` ferment l'issue
  à la fusion dans la branche par défaut du dépôt ; vérifier
  ce comportement quand la PR vise `dev` (voir §8).
- Co-auteurs et trailers standards admis :
  `Co-authored-by: Nom <email>`.
- `revert` : `revert: feat(auth): …` avec un pied
  `This reverts commit <sha>.`
- Un commit = un changement logique. Ne pas mélanger
  refactor et feature, ni formatage massif et logique.

Exemples :

```text
feat(export): ajouter l'export CSV des factures

L'export respecte les filtres actifs de la liste.
Closes #123
```

```text
fix(api)!: renommer le champ total en total_ttc

BREAKING-CHANGE: les clients doivent lire total_ttc ;
total n'est plus émis depuis cette version.
Refs #124
```

```text
build(deps): mettre à jour le compilateur vers la 5.4
ci: lancer les tests d'intégration sur les PR vers dev
revert: feat(export): ajouter l'export CSV des factures

This reverts commit 0123abc.
```

## 5. Ajout sélectif : jamais `git add .`

- Interdits : `git add .`, `git add -A`, `git add --all`,
  `git commit -a`. Ils embarquent fichiers générés, artefacts
  locaux et secrets sans relecture.
- Ajouter fichier par fichier, ou par hunk (`git add -p`)
  quand un fichier contient plusieurs changements logiques.
- Avant chaque commit : `git status`, puis relire le diff
  indexé (`git diff --cached`). Ce qui n'est pas relu n'est
  pas commité.
- Un fichier non suivi inattendu se traite explicitement :
  l'ajouter en connaissance de cause, l'ignorer via
  `.gitignore`, ou le supprimer — jamais l'embarquer par
  défaut.

## 6. Contrôle des secrets avant commit

- Aucun secret (clé d'API, mot de passe, jeton, clé privée,
  chaîne de connexion avec identifiants) dans un fichier
  versionné. Les valeurs vivent dans l'environnement ou un
  gestionnaire de secrets ; le dépôt ne contient que des
  exemples factices (`.env.dist` sans valeurs réelles).
- Avant commit : scan des secrets sur le diff indexé
  (outil de pre-commit épinglé du projet) en plus de la
  relecture manuelle du §5.
- Côté plateforme : secret scanning et push protection
  activés sur le dépôt quand l'offre le permet.
- Secret commité = secret compromis : le révoquer et le
  régénérer d'abord, nettoyer l'historique ensuite, prévenir
  le porteur. Ne jamais se contenter d'un commit de
  suppression.

## 7. Protection des branches et rulesets

À configurer sur `main` et `dev` dès la création du dépôt
(rulesets GitHub ou protection de branche équivalente) :

- pull request obligatoire, pas de push direct ;
- checks CI requis et verts avant fusion ;
- au moins une approbation quand il y a un second relecteur ;
  en solo, l'auto-revue documentée remplace l'approbation
  (voir `code-review`), mais la PR reste obligatoire ;
- conversations de revue résolues avant fusion ;
- branche à jour avec sa cible avant fusion si le projet
  l'exige (sinon, rebase de la branche de travail) ;
- force-push et suppression interdits sur `main` et `dev` ;
- `CODEOWNERS` pour exiger la revue des propriétaires des
  zones sensibles (authentification, migrations, CI,
  infrastructure) ; gabarit dans `templates/github/`.

## 8. Pull requests et fusion

- PR de la branche de travail vers `dev` (ou vers `main`
  pour un hotfix / une release), avec le gabarit
  `templates/github/pull-request-template.md`.
- Titre de PR au format Conventional Commits : il devient le
  message du commit de fusion en squash.
- Fusion en **squash** par défaut vers `dev` : un commit par
  feature dans l'historique d'intégration, message propre,
  pieds conservés (`Closes #123`, `BREAKING-CHANGE:`).
  Vérifier que le squash ne perd pas le pied de rupture.
- Fusion `dev` → `main` lors d'une release : commit de merge
  ou squash selon le choix écrit du projet, constant.
- Fermeture d'issue : `Closes #123` ne ferme l'issue qu'à la
  fusion dans la branche par défaut. Si la branche par défaut
  est `main`, l'issue reste ouverte jusqu'à la release ;
  le board Projects reflète cet état (voir `task-tracking`)
  plutôt que de fermer à la main prématurément. Le choix de
  la branche par défaut est écrit dans le README du projet.
- Rebase de la branche de travail sur `dev` pour la mettre à
  jour ; jamais de rebase de `dev` ou `main`.

## 9. Historique et corrections

- Pas de réécriture d'historique partagé (`amend` sur un
  commit poussé, rebase interactif publié, force-push) sans
  demande explicite du porteur et coordination des personnes
  concernées.
- Corriger un commit publié par un nouveau commit (`fix:` ou
  `revert:`), pas en le réécrivant.
- Formatage massif isolé dans un commit `style:` dédié,
  référencé dans `.git-blame-ignore-revs` si le projet
  l'utilise.

## 10. Application par les agents IA

- Un agent crée une branche par issue, ajoute les fichiers
  sélectivement, relit son diff, scanne les secrets, ouvre
  une PR vers `dev` et s'arrête là : la fusion et la
  publication appartiennent au porteur, sauf délégation
  explicite.
- Un agent ne fusionne pas sa propre PR, ne pousse pas sur
  `main`/`dev`, ne force rien, ne supprime pas de branche
  non fusionnée.
- Travail non terminé : PR en brouillon (draft), état dit
  honnêtement dans la description.

## 11. Validation

- Messages de commit validés par un lint (hook ou CI) quand
  le projet en installe un ; sinon relecture en PR.
- Écart à cette convention : le signaler en revue
  (Conventional Comments, voir `code-review`), corriger
  avant fusion plutôt qu'après.

## Modèle maison (fait foi)

`main` = finale publiée, `stage` = copie de la finale sur l'environnement de test, `dev` = features en cours, `feature/<nom>` par feature. Flux **feature → dev → stage → main**. Déploiement par branche : `dev` → environnement dev, `stage` → environnement de test, merge `main` par le porteur après validation sur stage → production ; un workflow CI par environnement, déclenché par sa branche. Commit d'initialisation sur `dev` dès l'init ; brief complet : push `dev` + issues GitHub sans feu vert séparé ; `stage`/`main` sur feu vert. Ce modèle remplace les variantes `feat/`/`release/` ci-dessus quand elles le contredisent.
