---
name: sqlite-schema-design
description: conçoit, crée et organise les schémas de bases de données sqlite. utiliser pour définir des tables, colonnes, contraintes, relations, index et fichiers sql, ou pour améliorer un schéma existant.
---

# SQLite Schema Design

## Objectif

Concevoir des schémas SQLite cohérents, maintenables,
performants et adaptés aux besoins métier du projet.

## Convention applicable

Ce skill est gouverné par la convention
`conventions/databases/sqlite.md` : la lire avant d'agir.
En cas de conflit, la convention fait foi ; ce skill décrit
la méthode de conception, pas les règles de schéma.

## Instructions

### 1. Analyser le contexte

- Lire les spécifications et les conventions du projet.
- Identifier les entités métier et leurs relations.
- Examiner les schémas SQL existants.
- Identifier les bases de données concernées.
- Respecter les décisions d'architecture déjà validées.
- Ne pas inventer de règles métier.

### 2. Concevoir les tables

- Définir les tables et leurs responsabilités.
- Choisir des noms explicites et cohérents.
- Définir les colonnes et leurs types SQLite.
- Identifier les clés primaires.
- Définir les clés étrangères.
- Définir les contraintes NOT NULL, UNIQUE et CHECK.
- Déterminer les valeurs par défaut pertinentes.
- Éviter les colonnes et tables inutiles.

### 3. Définir les relations

- Identifier les relations entre entités.
- Définir les cardinalités.
- Utiliser des tables d'association si nécessaire.
- Définir les comportements ON DELETE et ON UPDATE.
- Vérifier l'intégrité référentielle.
- Tenir compte des limites des références entre bases SQLite distinctes.

### 4. Définir les index

- Identifier les requêtes et filtres fréquents.
- Créer les index nécessaires.
- Éviter les index redondants.
- Examiner les index composites lorsque pertinent.
- Vérifier leur utilité avec EXPLAIN QUERY PLAN.

### 5. Organiser les fichiers SQL

- Respecter l'organisation existante du projet.
- Regrouper les tables selon leurs domaines fonctionnels.
- Identifier les dépendances entre fichiers.
- Définir un ordre de chargement explicite si nécessaire.
- Ne pas imposer un fichier SQL unique.
- Séparer les schémas, migrations et données initiales.

### 6. Vérifier le schéma

- Vérifier la syntaxe SQLite.
- Activer PRAGMA foreign_keys = ON sur les connexions concernées.
- Tester la création des tables dans une base temporaire.
- Vérifier les contraintes et relations.
- Vérifier les index.
- Exécuter PRAGMA foreign_key_check.
- Vérifier l'absence de conflits avec les objets existants.

## Contraintes

- Respecter la version SQLite utilisée par le projet.
- Ne pas modifier les conventions de nommage existantes.
- Ne pas supprimer de tables ou colonnes sans autorisation.
- Ne pas utiliser de fonctionnalités incompatibles avec SQLite.
- Ne pas créer de dépendances circulaires inutiles.
- Ne pas modifier les données existantes lors d'une simple conception.

## Résultat attendu

- Fichiers SQL complets et exécutables.
- Tables, contraintes et index correctement définis.
- Relations cohérentes avec les besoins métier.
- Organisation compatible avec l'architecture du projet.
- Résultat des vérifications effectuées.
