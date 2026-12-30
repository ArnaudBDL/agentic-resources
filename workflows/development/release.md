# Workflow Release

## Objectif

Publier une version depuis `main` de façon vérifiable :
périmètre connu, numéro calculé, changelog relu, tag posé,
artefacts produits, vérification après publication. Chaîne
complète : Conventional Commits → bump SemVer (ou CalVer) →
`CHANGELOG.md` Keep a Changelog → fusion `dev` → `main` →
tag `vX.Y.Z` → GitHub Release.

Conventions : `conventions/general/versioning.md`,
`conventions/general/git-workflow.md`.

## Déclencheurs

- Jalon livrable atteint, version annoncée, livraison client.
- Hotfix à publier depuis `main`.
- Demande explicite de préparer une version.

## Entrées

- État de `dev` : issues fusionnées depuis le dernier tag.
- `CHANGELOG.md`, section `Unreleased` alimentée au fil des PR.
- Schéma de versionnement écrit du projet (SemVer strict,
  SemVer interne ou CalVer).
- Niveau d'exigence du projet (artefacts, signatures, SBOM).
- Arbitrages ouverts affectant la version.

## États d'une release

Quatre états distincts, jamais confondus dans les comptes
rendus :

1. **Préparée** : périmètre figé, changelog rédigé, numéro
   proposé. Rien n'est publié.
2. **Validée** : le porteur a relu et approuvé le périmètre
   et le numéro.
3. **Publiée** : fusionnée dans `main`, taguée, GitHub
   Release créée, déployée le cas échéant.
4. **Vérifiée** : contrôles post-publication passés (§6).

Dire « c'est publié » pour une release seulement préparée est
une faute de compte rendu.

## Phases

### 1. Figer le périmètre

- Lister les issues et PR fusionnées dans `dev` depuis le
  dernier tag ; décider ce qui entre, ce qui attend.
- Vérifier qu'aucune issue `blocked` ou arbitrage ouvert ne
  conditionne la version sans être dit.
- Branche `release/<version>` seulement si une stabilisation
  est nécessaire ; sinon, release directe depuis `dev`.

### 2. Calculer le numéro et rédiger le changelog

- Bump déduit des Conventional Commits (règles dans
  `versioning.md` §3) ; l'outil propose, l'humain valide.
- Transformer `Unreleased` en section datée de la version,
  relire chaque ligne côté consommateur : ruptures,
  dépréciations et migrations explicites.
- Vérifier la cohérence : chaque `feat`/`fix` visible a sa
  ligne, chaque ligne correspond à un changement réel.

### 3. Vérifier l'état livrable

- CI verte sur le commit candidat : tests, lint, typecheck,
  scan de secrets, audit de dépendances.
- Migrations de données testées (aller, et retour ou
  procédure de rollback écrite).
- Documentation et aide à jour pour ce qui change.
- Niveau de sécurité du projet respecté (ASVS/NIST selon le
  projet, pas un bloc imposé) : vulnérabilités connues
  traitées ou assumées par écrit avec échéance.

### 4. Valider

- Présenter au porteur : numéro, périmètre, changelog,
  risques, plan de rollback. Attendre son feu vert explicite.
- Un agent prépare et propose ; il ne publie pas de sa propre
  initiative.

### 5. Publier

- Fusionner `dev` (ou `release/<version>`) dans `main` par PR.
- Tag annoté `vX.Y.Z` sur le commit de publication, poussé.
- GitHub Release depuis le tag : notes = section changelog.
- Artefacts selon le niveau du projet :
  - base : aucun artefact ou binaire/paquet du projet ;
  - renforcé : checksums (SHA-256) publiés avec les artefacts ;
  - élevé : SBOM (SPDX ou CycloneDX), signatures, provenance
    de build quand la chaîne le permet.
- Reporter dans `dev` tout correctif fait sur la branche de
  release ou en hotfix.
- Déployer si le projet déploie depuis `main`, selon sa
  procédure propre.

### 6. Vérifier

- Le tag pointe sur le bon commit, la Release est visible,
  les artefacts se téléchargent et leurs checksums
  correspondent.
- Smoke tests sur l'environnement publié : démarrage,
  parcours critiques, version affichée = version publiée.
- Issues de la version passées en `Released` / fermées,
  milestone close.

## Rollback

- Le plan est écrit **avant** la publication : redéployer la
  version précédente, désactiver le feature flag, ou publier
  un patch correctif — dans cet ordre de préférence selon la
  gravité.
- Données : une migration non réversible impose une sauvegarde
  vérifiée avant publication et une procédure de restauration
  testée, sinon la release attend.
- Un tag publié ne bouge pas : le rollback publie une
  nouvelle version ou redéploie l'ancienne, il ne réécrit pas
  l'histoire.
- Après un rollback : issue de suivi, cause consignée,
  changelog corrigé par une entrée dans la version suivante.

## Erreurs et blocages

- CI rouge sur le candidat : pas de release, corriger sur
  `dev` d'abord.
- Changelog incohérent avec les commits : trancher avant de
  taguer, jamais après.
- Découverte d'un secret ou d'une vulnérabilité critique :
  arrêter, traiter, revalider le périmètre.

## Sorties

- Version publiée et vérifiée, ou release préparée en attente
  de validation — état dit explicitement.
- Tag, GitHub Release, changelog à jour, board à jour.
