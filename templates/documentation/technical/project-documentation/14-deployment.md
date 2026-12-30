# 14 — Déploiement

## Objet

Ce chapitre décrit comment une version arrive en production : mode de déploiement, étapes par environnement, migrations, vérifications et rollback. Il doit permettre de déployer sans la personne qui a construit le système.

## Mode de déploiement

- [Automatisé par CI/CD, manuel guidé, ou mixte — et pourquoi]
- [Cible : serveur, conteneurs, plateforme gérée…]
- [Qui peut déployer en production, par rôle]

## Déploiement par environnement

| Environnement | Déclencheur | Validation |
|---|---|---|
| [recette] | [fusion, tag, action manuelle] | [automatique ou par rôle] |
| [production] | [tag, approbation] | [par rôle] |

## Étapes de déploiement

1. [Préparation : version identifiée, journal des changements à jour]
2. [Sauvegarde ou point de retour]
3. [Livraison du code et des assets]
4. [Migrations et tâches post-déploiement]
5. [Bascule et vérifications] — commandes génériques avec placeholders, aucun hôte ni utilisateur réel.

## Continuité de service

- [Déploiement sans interruption ou fenêtre de maintenance assumée]
- [Comportement pendant la bascule pour les utilisateurs]

## Migrations de base de données

- [Quand elles s'exécutent et dans quel ordre par rapport au code]
- [Migrations irréversibles : procédure et précautions] — renvoi au chapitre 06.

## Vérifications post-déploiement

- [Contrôles automatiques : santé, pages clés, journaux]
- [Contrôles manuels : parcours critiques à tester]
- [Délai d'observation avant de déclarer le déploiement terminé]

## Rollback

- [Conditions de déclenchement d'un retour arrière]
- [Procédure générique et durée estimée]
- [Ce que le rollback ne défait pas : données, migrations]

## Bonnes pratiques

- Un déploiement réussi se vérifie ; la liste de vérifications fait partie de la procédure.
- Garder la version précédente déployable jusqu'à validation complète.
- Renvoyer au skill `ssh-deployment-skill` pour la méthode de déploiement SSH le cas échéant.

## Références

- Chapitre 13 — CI/CD
- Chapitre 15 — Monitoring
- Skill `ssh-deployment-skill`
