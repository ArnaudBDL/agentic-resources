# 12 — Sécurité

## Objet

Ce chapitre décrit les mesures de sécurité du projet : applicative, communications, en-têtes, secrets, infrastructure et journaux. Il documente des principes et des réglages, jamais de valeur sensible ni de détail exploitable.

## Sécurité applicative

- Authentification et sessions : [mécanisme, durée, invalidation]
- Autorisations : [modèle de rôles et permissions, renvoi au chapitre 01]
- Validation des entrées et protection des formulaires : [mesures appliquées]
- Dépendances : [surveillance des vulnérabilités et rythme de mise à jour]

## Sécurité des communications

- [HTTPS partout, redirections, certificats : renvoi au chapitre 09]
- [Communications internes chiffrées ou isolées]
- [Appels vers des services tiers : authentification, sans secret écrit]

## En-têtes de sécurité

| En-tête | Valeur ou politique | Où il est posé |
|---|---|---|
| [en-tête] | [politique appliquée] | [application ou reverse proxy] |

## Gestion des secrets

- [Principes : stockage, accès, rotation — renvoi au chapitre 10]
- [Conduite en cas d'exposition suspectée : renvoi à la policy]

## Sécurité infrastructure

- [Accès aux serveurs : principes, rôles, sans compte ni adresse sensible]
- [Mises à jour système et fenêtres d'application]
- [Sauvegardes : renvoi au chapitre 06]

## Journaux sensibles

- [Ce qui ne doit jamais être journalisé : secrets, données personnelles]
- [Qui peut consulter les journaux et combien de temps ils sont conservés]

## Signalement

- [Canal de signalement d'une faille, délai de réponse visé]
- [Responsable sécurité du projet, par rôle]

## Bonnes pratiques

- Décrire les mesures en place, pas les intentions : ce chapitre peut être lu en audit.
- Ne jamais y écrire de secret, de compte réel ni d'adresse d'administration.
- Revoir ce chapitre à chaque changement d'authentification ou d'exposition réseau.

## Références

- Chapitre 01 — Accès à l'application
- Chapitre 10 — Configuration
- Policy `secrets-hygiene-policy`
