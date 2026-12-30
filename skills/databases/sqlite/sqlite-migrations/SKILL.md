---
name: sqlite-migrations
description: conçoit et exécute des migrations de schémas sqlite. utiliser pour ajouter, modifier ou supprimer des tables, colonnes, contraintes et index tout en préservant les données existantes.
---

# SQLite Migrations

## Objectif

Faire évoluer les schémas SQLite de manière contrôlée,
reproductible et sécurisée.

## Convention applicable

Ce skill est gouverné par la convention
`conventions/databases/sqlite.md` : la lire avant d'agir.
En cas de conflit, la convention fait foi ; ce skill décrit
la méthode de migration, pas les règles de schéma.

## Instructions

### 1. Analyser l'existant

- Lire les schémas SQL actuels.
- Identifier la version du schéma.
- Examiner les migrations précédentes.
- Identifier les tables et données concernées.
- Vérifier les dépendances entre objets.
- Identifier les applications utilisant la base.

### 2. Définir la migration

- Décrire précisément les modifications nécessaires.
- Identifier les impacts sur les données.
- Vérifier la compatibilité avec la version SQLite.
- Déterminer si ALTER TABLE suffit.
- Prévoir une reconstruction de table si nécessaire.
- Définir les conditions de réussite et d'échec.

### 3. Préserver les données

- Prévoir une sauvegarde avant toute opération destructive.
- Ne jamais supprimer de données sans autorisation.
- Définir les transformations nécessaires.
- Préserver les clés primaires et relations.
- Vérifier les contraintes d'intégrité.
- Prévoir une stratégie de restauration.

### 4. Implémenter la migration

- Respecter le système de migrations du projet.
- Utiliser des transactions lorsque possible.
- Gérer les dépendances entre modifications.
- Recréer les index et triggers concernés.
- Préserver les vues et autres objets dépendants.
- Mettre à jour la version du schéma après réussite.

### 5. Tester la migration

- Utiliser une copie de la base existante.
- Vérifier l'application sur un schéma représentatif.
- Tester les transformations de données.
- Vérifier les contraintes et relations.
- Exécuter PRAGMA foreign_key_check.
- Exécuter PRAGMA integrity_check.
- Vérifier le comportement de l'application.

### 6. Vérifier la reproductibilité

- Tester la migration depuis la version attendue.
- Vérifier qu'une migration déjà appliquée n'est pas rejouée.
- Vérifier le comportement en cas d'échec.
- Tester la restauration si nécessaire.
- Documenter les changements incompatibles.

## Contraintes

- Ne jamais tester directement sur une base de production.
- Ne pas modifier une migration déjà appliquée.
- Ne pas désactiver les contraintes sans procédure contrôlée.
- Ne pas supposer que toutes les opérations DDL sont réversibles.
- Ne pas utiliser DROP TABLE ou DROP COLUMN sans validation.
- Respecter les transactions et les limitations de SQLite.
- Ne pas inventer de mécanisme de versionnement si le projet en possède déjà un.

## Résultat attendu

- Migration SQL complète.
- Préservation des données existantes.
- Compatibilité avec le système de migrations du projet.
- Vérification de l'intégrité de la base.
- Documentation des changements et des risques.
