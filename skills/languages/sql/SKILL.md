---
name: sql
description: Écrire, relire et optimiser du SQL sûr et lisible (requêtes paramétrées, jointures, agrégations, plans d'exécution) pour les bases relationnelles d'un projet créé. À utiliser dès qu'une requête, un schéma ou un problème de performance SQL se présente. / Write, review and optimize safe, readable SQL for a created project's relational databases.
---

# Skill SQL

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire des requêtes SQL correctes, sûres et performantes, lisibles par
le prochain développeur, quel que soit le moteur relationnel retenu à
l'interview (PostgreSQL par défaut dans les projets créés, SQLite pour les
petits périmètres, autre moteur si le cadrage l'impose).

## Entrées

- Le besoin : données à lire ou écrire, filtres, tris, volumes attendus.
- Le schéma concerné : tables, clés, index existants, contraintes.
- Le contexte d'exécution : requête applicative, migration, rapport,
  correction ponctuelle de données.

## Instructions

### Sécurité d'abord

1. Toute valeur externe passe par un paramètre lié du pilote (requête
   préparée) ; jamais de concaténation, d'interpolation ou de `sprintf`
   dans le SQL, même pour une valeur « sûre ».
2. Les identifiants dynamiques (nom de colonne de tri, sens de tri) passent
   par une liste blanche applicative, jamais par l'entrée brute.
3. Droits minimaux : la requête applicative tourne avec le rôle applicatif,
   pas avec le propriétaire du schéma ni un superutilisateur.
4. Aucune donnée personnelle ni secret dans les logs de requêtes ; les
   paramètres sensibles ne sont pas journalisés.

### Écriture lisible

1. Mots-clés SQL en majuscules ou minuscules — un seul style par projet,
   tenu partout ; identifiants en `snake_case`.
2. Une clause par ligne (`SELECT`, `FROM`, `JOIN`, `WHERE`, `GROUP BY`,
   `ORDER BY`, `LIMIT`) dès que la requête dépasse une ligne ; indentation
   des sous-requêtes et des CTE.
3. Colonnes nommées explicitement ; `SELECT *` interdit dans le code
   applicatif (fragile aux évolutions de schéma, coûteux en transfert).
4. Alias courts et stables (`u` pour `users`) dès qu'il y a jointure ;
   qualifier les colonnes ambiguës.
5. CTE (`WITH`) pour décomposer une requête complexe en étapes nommées,
   plutôt qu'une sous-requête imbriquée illisible.

### Correction

1. Jointures : type explicite (`INNER`, `LEFT`), condition `ON` complète ;
   se méfier du produit cartésien et des doublons créés par une jointure
   un-à-plusieurs (agréger avant de joindre si besoin).
2. `NULL` assumé : `IS NULL` / `IS NOT NULL`, attention à `NOT IN` avec
   des `NULL` (préférer `NOT EXISTS`), `COALESCE` quand une valeur par
   défaut métier existe.
3. Agrégations : `GROUP BY` sur toutes les colonnes non agrégées,
   `HAVING` pour filtrer après agrégation, `WHERE` avant.
4. Dates et fuseaux : stocker en `timestamptz` (ou équivalent), comparer
   avec des bornes explicites (`>= début AND < fin`), jamais de fonction
   sur la colonne indexée dans le `WHERE` si elle empêche l'index.
5. Pagination stable : `ORDER BY` déterministe (clé unique en dernier
   critère) ; pagination par curseur (keyset) pour les gros volumes
   plutôt que `OFFSET` profond.
6. Écritures : `INSERT` avec colonnes nommées, `UPDATE`/`DELETE` toujours
   avec `WHERE` relu deux fois, `RETURNING` quand le moteur le permet
   pour éviter un aller-retour.

### Performance

1. Penser index avant d'écrire : les colonnes de filtre, de jointure et de
   tri fréquentes doivent être couvertes ; proposer l'index manquant dans
   la même PR que la requête qui en a besoin, via une migration.
2. Vérifier par le plan d'exécution (`EXPLAIN`, `EXPLAIN ANALYZE` hors
   production ou avec prudence) sur des volumes réalistes : balayage
   séquentiel sur grosse table, tri coûteux, estimation très fausse sont
   des signaux à traiter, pas à ignorer.
3. Ne ramener que les lignes et colonnes utiles ; filtrer en base plutôt
   qu'en application ; éviter le N+1 (une requête par ligne d'une boucle)
   par jointure, `IN` groupé ou chargement anticipé de l'ORM.
4. Fonctions sur colonnes indexées, conversions de type implicites et
   `LIKE '%…%'` en tête cassent les index : les repérer et les traiter
   (index fonctionnel, type aligné, recherche plein texte si besoin).
5. Transactions courtes : ne pas tenir une transaction ouverte pendant un
   appel réseau ou une attente utilisateur ; niveau d'isolation par défaut
   sauf besoin démontré et documenté.

### Migrations et corrections de données

1. Toute évolution de schéma par migration versionnée ; jamais de DDL
   manuel en production.
2. Correction de données ponctuelle : d'abord le `SELECT` qui montre les
   lignes touchées, comptage à l'appui, puis l'`UPDATE` dans une
   transaction, vérification, feu vert humain avant production.
3. Gros volumes : traiter par lots bornés plutôt qu'une seule transaction
   géante qui verrouille la table.

### Avec un ORM

1. L'ORM est le chemin par défaut ; le SQL manuel se justifie (performance,
   requête non exprimable) et se documente dans le code.
2. Relire le SQL généré pour les requêtes chaudes (journal des requêtes en
   développement) : N+1 et colonnes superflues s'y voient.
3. Ne jamais contourner les paramètres liés de l'ORM par de la
   concaténation « parce que c'est plus simple ».

## Vérification

- Requête exécutée sur une base de développement avec des données
  représentatives, résultat contrôlé ligne à ligne sur un cas connu.
- Plan d'exécution relu pour toute requête sur table volumineuse ou
  chemin chaud ; index ajouté par migration si nécessaire.
- Cas limites testés : aucun résultat, `NULL`, doublons, bornes de dates,
  pagination de la dernière page.
- Aucune concaténation de valeur externe dans le diff.

## Limites

- Skill draft : les spécificités moteur (fonctions, types, syntaxes)
  suivent la convention de la base retenue (PostgreSQL, SQLite…).
- L'optimisation extrême (partitionnement, vues matérialisées, réplication)
  relève d'une décision d'architecture, pas d'une réécriture de requête.
