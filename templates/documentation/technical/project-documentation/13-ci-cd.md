# 13 — Intégration et déploiement continus (CI/CD)

## Objet

Ce chapitre décrit l'automatisation d'intégration et de livraison : outil, déclencheurs, pipelines, versioning et rollback. La méthode GitHub Actions relève de la convention de la bibliothèque ; ici, le pipeline du projet.

## Outil CI/CD

- Outil : [nom]
- Emplacement des définitions de pipeline : [dossier du dépôt]
- Secrets du pipeline : [gérés dans l'outil, jamais dans le dépôt]

## Déclencheurs

| Événement | Pipeline déclenché |
|---|---|
| [ouverture ou mise à jour de demande de fusion] | [contrôles d'intégration] |
| [fusion sur la branche principale] | [build et déploiement recette] |
| [tag de version] | [livraison production] |

## Pipeline d'intégration continue

- Étapes : [installation, analyse statique, tests, build]
- Conditions d'échec : [ce qui bloque la fusion]
- Durée cible : [ordre de grandeur]

## Pipeline de déploiement continu

- [Environnements déployés automatiquement et environnements à validation manuelle]
- [Approbation requise avant production : par quel rôle]
- Renvoi au chapitre 14 pour le déploiement lui-même.

## Versioning et releases

- [Lien entre tag, version déployée et journal des changements]
- [Artefacts produits et leur conservation]

## Rollback

- [Comment revenir à la version précédente depuis le pipeline]
- [Limites : migrations irréversibles, renvoi au chapitre 14]

## Bonnes pratiques

- Le pipeline doit échouer franchement plutôt que livrer un état douteux.
- Documenter ce qui est automatique et ce qui exige une validation humaine, et par qui.
- Renvoyer à la convention `github-actions-convention` si l'outil est GitHub Actions.

## Références

- Chapitre 02 — Dépôt de code
- Chapitre 14 — Déploiement
- Convention `github-actions-convention`
