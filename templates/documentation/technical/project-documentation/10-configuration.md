# 10 — Configuration applicative

## Objet

Ce chapitre décrit comment l'application se configure : principes, emplacement, variables d'environnement et surcharges par environnement. Il documente les noms et les rôles, jamais les valeurs sensibles.

## Principes généraux

- [Configuration par variables d'environnement, fichiers, ou les deux]
- [Ce qui est versionné, ce qui ne l'est jamais]
- [Valeurs par défaut : sûres par défaut ou échec explicite]

## Emplacement de la configuration

| Emplacement | Contenu | Versionné |
|---|---|---|
| [fichier ou dossier générique] | [paramètres applicatifs] | [oui / non] |
| [gestionnaire de secrets] | [valeurs sensibles] | [non] |

## Variables d'environnement

| Variable | Rôle | Obligatoire | Sensible |
|---|---|---|---|
| [NOM_DE_VARIABLE] | [à quoi elle sert] | [oui / non] | [oui / non] |
Question guide : une variable ajoutée au code est-elle ajoutée à ce tableau dans la même livraison ?

## Surcharges par environnement

- [Ce qui diffère entre développement, recette et production]
- [Fichier d'exemple fourni aux développeurs et son emplacement]

## Gestion des secrets

- [Où les secrets sont stockés et qui peut les lire]
- [Rotation : quand et comment, en principe]
- Renvoi : policy `secrets-hygiene-policy`. Aucune valeur dans ce chapitre.

## Fichiers sensibles

- [Fichiers exclus du versionnement et règle d'exclusion appliquée]
- [Que faire si un fichier sensible a été commité : renvoi à la policy]

## Bonnes pratiques

- Le tableau des variables est la référence : nom, rôle, caractère obligatoire et sensible.
- Fournir un fichier d'exemple sans valeur réelle, tenu à jour avec le tableau.
- Toute nouvelle variable sensible passe par le gestionnaire de secrets, jamais par un fichier versionné.

## Références

- Chapitre 07 — Environnements
- Chapitre 12 — Sécurité
- Policy `secrets-hygiene-policy`
