# 02 — Dépôt de code

## Objet

Ce chapitre décrit l'organisation du code source : dépôts, branches, stratégie de branching, convention de commits et politique de versions. Il permet à un nouvel arrivant de cloner, brancher et livrer sans deviner.

## Dépôts

| Dépôt | Contenu | Accès |
|---|---|---|
| [nom du dépôt] | [application, infrastructure, documentation…] | [qui peut y accéder, par quel canal] |
Question guide : y a-t-il des dépôts satellites (infrastructure, assets, documentation) à connaître ?

## Branches principales

- Branche de production : [nom et rôle]
- Branche d'intégration : [nom et rôle, si elle existe]
- Branches protégées : [règles de protection en résumé]

## Stratégie de branching

- Création d'une branche de travail : [nommage attendu]
- Durée de vie et fusion : [revue requise, conditions de fusion]
- Correctifs urgents : [procédure de branche et de report]

## Convention de commits

- Format des messages : [structure attendue, exemple générique]
- Granularité : [un changement logique par commit, ajouts sélectifs]
- Référence aux tâches : [format de référence]

## Versions et tags

- Schéma de version : [règle de numérotation]
- Tags : [quand et par qui ils sont posés]
- Journal des changements : [emplacement et format]

## Notes

- [Particularités : sous-modules, gros fichiers, fichiers générés non versionnés…]

## Bonnes pratiques

- Documenter la stratégie réellement pratiquée, pas celle qu'on aimerait pratiquer.
- Ne jamais écrire d'identifiant d'accès au dépôt : décrire le canal d'obtention.
- Renvoyer au chapitre 18 pour les conventions détaillées plutôt que les dupliquer.

## Références

- Chapitre 13 — CI/CD
- Chapitre 17 — Contribution
- Chapitre 18 — Conventions
