# 15 — Monitoring et journaux

## Objet

Ce chapitre décrit comment on sait que le projet va bien — ou mal : outils, métriques, journaux, alertes et accès aux tableaux de bord. Sans lui, un incident se découvre par les utilisateurs.

## Outils utilisés

| Outil | Rôle | Environnements |
|---|---|---|
| [outil de supervision] | [disponibilité, erreurs, performance] | [production…] |
| [centralisation des journaux] | [recherche et rétention] | [tous] |

## Métriques suivies

- Disponibilité : [sondes et seuils]
- Erreurs applicatives : [taux, types surveillés]
- Performance : [temps de réponse, files d'attente, saturation]
- Métier : [indicateurs fonctionnels surveillés, s'il y en a]

## Journaux

- Sources : [application, reverse proxy, conteneurs, tâches planifiées]
- Format et niveau par environnement : [règle]
- Rétention : [durée et raison]
- Ce qui ne doit jamais y figurer : renvoi au chapitre 12.

## Alertes

| Alerte | Seuil | Destinataires (rôles) | Réaction attendue |
|---|---|---|---|
| [alerte] | [condition] | [rôle d'astreinte] | [première action, renvoi au chapitre 16] |

## Accès aux tableaux de bord

- [Qui y accède et par quel canal, sans compte nominatif]
- [Tableaux de bord de référence et ce qu'ils montrent]

## Bonnes pratiques

- Chaque alerte doit appeler une action connue ; sinon, la supprimer ou la transformer en métrique.
- Documenter les seuils et leur raison, pour pouvoir les ajuster sans tout réinventer.
- Tester les alertes critiques : une alerte jamais reçue n'existe pas.

## Références

- Chapitre 14 — Déploiement
- Chapitre 16 — Dépannage
- Chapitre 12 — Sécurité (journaux sensibles)
