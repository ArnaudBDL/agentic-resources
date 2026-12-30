# 06 — Base de données

## Objet

Ce chapitre décrit les données persistantes : type de base, structure, données de test, sauvegarde et restauration, accès. Il ne contient ni identifiant de connexion ni donnée réelle.

## Type de base

- Moteur et version majeure : [nom, version]
- Hébergement : [service géré, conteneur, serveur dédié…]
- Autres stockages : [cache, recherche, fichiers, files… et leur rôle]

## Schéma et structure

- Entités principales : [liste et rôle en une ligne]
- Schéma de référence : [emplacement du schéma ou des migrations]
- Migrations : [outil, commande générique, règles d'écriture]
Question guide : le schéma est-il lisible sans ouvrir la base ?

## Données de test

- Jeux de données : [emplacement, mode de génération]
- Données de référence indispensables au démarrage : [liste]
- Règle : aucune donnée réelle copiée en développement sans anonymisation.

## Sauvegarde et restauration

- Fréquence et rétention des sauvegardes : [règle]
- Procédure de restauration : [étapes génériques, dernier test daté]
- Objectifs : [perte de données maximale acceptée, délai de reprise visé]

## Sécurité et accès

- Qui accède à la base et par quel canal : [rôles, pas de comptes nominatifs]
- Chiffrement : [au repos, en transit]
- Secrets de connexion : [gérés selon le chapitre 10, jamais écrits ici]

## Bonnes pratiques

- Tester la restauration, pas seulement la sauvegarde, et dater le dernier test.
- Documenter les entités par leur rôle métier ; le détail des colonnes vit dans les migrations.
- Ne jamais illustrer avec des données réelles, même « anonymisées » à la main.

## Références

- Chapitre 10 — Configuration
- Chapitre 12 — Sécurité
- Chapitre 14 — Déploiement (migrations)
