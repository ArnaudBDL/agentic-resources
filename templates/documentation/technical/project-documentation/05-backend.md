# 05 — Backend

## Objet

Ce chapitre décrit le côté serveur : stack, services et API, gestion des journaux et des erreurs, tests. Le détail des endpoints vit dans la spécification d'API, à laquelle ce chapitre renvoie.

## Stack technique

- Langage et framework : [nom et version majeure]
- Runtime et mode d'exécution : [serveur d'application, conteneur, fonction…]
- Bibliothèques structurantes : [ORM, file de tâches, cache…]

## Services et API

- Surfaces exposées : [API publique, API interne, tâches planifiées, consommateurs de messages…]
- Spécification d'API : [emplacement et format]
- Versioning de l'API : [règle appliquée]
- Authentification des appels : [renvoi au chapitre 12]

## Traitements asynchrones

- [Files, jobs, planifications : rôle, fréquence, supervision]
- [Comportement en cas d'échec : reprises, alertes]

## Journaux et erreurs

- Format et destination des journaux : [renvoi au chapitre 15]
- Gestion des erreurs : [codes, messages, ce qui est exposé au client]
- Ce qui ne doit jamais être journalisé : [renvoi au chapitre 12]

## Tests backend

- Types de tests : [unitaires, intégration, contrat d'API…]
- Commande d'exécution : [commande générique]
- Données de test : [renvoi au chapitre 06]

## Bonnes pratiques

- Décrire les frontières du backend (ce qu'il expose, à qui) avant son organisation interne.
- Tenir la spécification d'API comme source de vérité des endpoints ; ce chapitre y renvoie.
- Documenter les traitements planifiés : invisibles, ils sont les premiers oubliés en reprise.

## Références

- Chapitre 03 — Architecture
- Chapitre 06 — Base de données
- Chapitre 12 — Sécurité
