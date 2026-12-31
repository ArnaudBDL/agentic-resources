---
name: versioning
description: Versionnement et changelog
status: draft
maturity: experimental
---

# Versionnement et changelog

## 1. Objectif et périmètre

Comment un projet numérote ses versions, tient son changelog
et étiquette ses publications. Standards adoptés : SemVer
2.0.0, Keep a Changelog 1.1.0, tags Git `vX.Y.Z`, GitHub
Releases. Le déroulé opérationnel est dans
`workflows/development/release.md` ; les commits qui
alimentent le calcul de version suivent
`conventions/general/git-workflow.md`.

## 2. Choisir le schéma, et l'écrire

Le schéma est choisi à l'initialisation du projet et écrit
dans son README (ou sa documentation de release). Deux cas :

### 2.1 Bibliothèque, API publique, outil installé chez autrui

**SemVer strict**, sans exception : `MAJEUR.MINEUR.PATCH`.

- MAJEUR : changement cassant pour les consommateurs
  (`BREAKING-CHANGE:` ou `!` dans un commit).
- MINEUR : fonctionnalité rétrocompatible (`feat:`).
- PATCH : correction rétrocompatible (`fix:`, `perf:`).
- Pré-versions : `1.0.0-alpha.1`, `1.0.0-rc.2` ; métadonnées
  de build après `+` si besoin, ignorées dans la précédence.
- Avant la 1.0.0, l'API est instable par convention SemVer ;
  le projet dit explicitement s'il applique quand même la
  règle « cassant = majeur » dès la 0.x (recommandé dès
  qu'il y a des consommateurs réels).
- La surface publique concernée est définie : API, CLI,
  format de fichier, schéma de données exposé. Un changement
  interne invisible des consommateurs n'est pas cassant.

### 2.2 SaaS et application déployée en continu

Les utilisateurs ne choisissent pas leur version ; deux
options, **l'une des deux choisie et écrite** :

- **SemVer interne** : même calcul que ci-dessus, la version
  sert au suivi, au support et au rollback, même si elle
  n'est pas exposée aux utilisateurs.
- **CalVer** : version datée, par exemple `2026.12.30` ou
  `2026.12.1` (année.mois.patch du mois), quand le rythme de
  publication est calendaire et qu'aucun consommateur ne
  dépend d'une compatibilité.

Dans les deux cas, le changelog et les tags restent
obligatoires : « déployé en continu » ne veut pas dire
« sans version ».

## 3. Calcul du bump depuis les commits

Depuis le dernier tag, en lisant les Conventional Commits
fusionnés dans `dev` puis `main` :

1. Au moins un `BREAKING-CHANGE:` ou un `!` → majeur.
2. Sinon, au moins un `feat:` → mineur.
3. Sinon, au moins un `fix:`/`perf:` → patch.
4. Sinon (docs, chore, ci, test seuls) : pas de release, ou
   patch si le projet publie quand même — choix écrit.

L'outil de release du projet (script, action CI) peut
proposer le bump ; un humain le valide. Un bump proposé par
un outil n'est jamais publié sans relecture du changelog.

## 4. Changelog : Keep a Changelog

- Fichier `CHANGELOG.md` à la racine (gabarit :
  `templates/github/CHANGELOG.md`), format Keep a Changelog.
- Section `## [Unreleased]` en tête, alimentée **au fil des
  PR**, pas reconstituée de mémoire le jour de la release.
  Chaque PR visible des utilisateurs ajoute sa ligne dans la
  bonne catégorie, ou dit pourquoi elle n'en ajoute pas.
- Catégories, dans cet ordre, seules celles qui ont du
  contenu : `Added`, `Changed`, `Deprecated`, `Removed`,
  `Fixed`, `Security`.
- À la release : `Unreleased` devient
  `## [X.Y.Z] - AAAA-MM-JJ`, une nouvelle section
  `Unreleased` vide est créée, les liens de comparaison en
  bas de fichier sont mis à jour.
- Écrit pour les consommateurs, pas pour les développeurs :
  ce qui change pour eux, en phrases complètes. Pas de copie
  des messages de commit, pas de noms de fichiers internes.
- Les ruptures et dépréciations y sont explicites, avec la
  migration à faire.

## 5. Tags et GitHub Releases

- Tag annoté `vX.Y.Z` sur le commit de `main` qui publie la
  version : `git tag -a v1.4.0 -m "v1.4.0"`. Préfixe `v`
  constant ; pas de tag sans préfixe dans le même dépôt.
- Un tag publié ne bouge jamais. Erreur dans une version :
  publier une nouvelle version patch, ne pas retagger.
- GitHub Release créée depuis le tag, notes = section du
  changelog de la version (copiée ou générée puis relue),
  artefacts joints selon le niveau du projet (voir
  `release.md` : checksums, SBOM, signatures).
- Pré-versions marquées comme telles sur la plateforme
  (pre-release), jamais présentées comme stables.

## 6. Dépréciation

- Annoncer avant de retirer : entrée `Deprecated` au
  changelog, avertissement dans le code ou l'API quand c'est
  possible, version cible de retrait indiquée.
- Retrait uniquement dans une version majeure (SemVer
  strict) ; en SaaS continu, après le délai annoncé, écrit
  dans le changelog.
- La dépréciation dit le remplacement : « utiliser X à la
  place de Y », pas seulement « Y est déprécié ».

## 7. Ce qui n'est pas une version

- Un déploiement sans tag ni changelog.
- Un numéro inventé dans une conversation ou un document
  sans tag correspondant.
- L'état de `dev` : intégré ne veut pas dire publié.
  Préparée ≠ validée ≠ publiée ≠ vérifiée (voir
  `release.md`).
