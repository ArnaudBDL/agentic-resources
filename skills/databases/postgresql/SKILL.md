---
name: postgresql
description: Concevoir, migrer et exploiter une base PostgreSQL dans un projet créé (schéma, migrations, index, rôles, sauvegarde, diagnostic de requêtes lentes). À utiliser pour toute tâche base de données PostgreSQL. / Design, migrate and operate a PostgreSQL database in a created project.
---

# Skill PostgreSQL

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Mettre en œuvre la convention PostgreSQL du projet : schéma contraint,
migrations versionnées et réversibles dans leur démarche, index justifiés
par des plans d'exécution, rôles au moindre privilège, sauvegarde dont la
restauration est prouvée. La version de PostgreSQL (`<version>`) est
choisie à l'interview de cadrage, jamais figée ici.

## Entrées

- Le besoin : entités, relations, requêtes chaudes, volumes attendus.
- Le contexte : outil de migration du projet, hébergement (conteneur
  `docker/` ou service managé), environnements existants.
- Les contraintes : données personnelles, rétention, fenêtre de maintenance.

## Instructions

### Concevoir le schéma

1. Partir des requêtes et des invariants, pas seulement des écrans :
   lister les lectures chaudes, les unicités métier, les suppressions.
2. Appliquer le nommage de la convention : tables au pluriel en
   `snake_case`, `id` en clé primaire (identité par défaut, `uuid` si
   justifié), clés étrangères `<singulier>_id` avec `on delete` explicite.
3. Contraintes en base : `not null` par défaut, `unique` sur l'e-mail de
   login et les identifiants métier, `check` sur les statuts et bornes,
   types précis (`timestamptz`, `numeric` pour l'argent, `text`).
4. `created_at` / `updated_at` en `timestamptz` sur les tables métier ;
   `jsonb` seulement pour le semi-structuré assumé, avec index GIN si
   interrogé.
5. Documenter le schéma dans `docs/` : diagramme ou liste des tables,
   décisions non évidentes et leur raison (ADR si structurant).

### Écrire les migrations

1. Une migration par changement cohérent, nommée par son intention
   (`add_unique_index_on_users_email`), jamais éditée après merge dans `dev`.
2. Ordre sûr pour le déploiement : ajouter (colonne nullable, nouvelle
   table) → déployer le code qui l'utilise → retirer l'ancien dans une
   migration ultérieure. Le schéma reste compatible avec le code en cours
   de déploiement.
3. Remplissage de données (backfill) par lots bornés pour les grosses
   tables ; jamais un `update` géant qui verrouille la production sans
   estimation ni fenêtre choisie.
4. `create index concurrently` pour les index sur tables volumineuses en
   production, en tenant compte des limites de l'outil de migration
   (hors transaction) ; le noter dans la PR.
5. Retour arrière : migration inverse quand l'outil le permet, sinon
   procédure écrite ; sauvegarde fraîche vérifiée avant toute migration
   risquée en production, feu vert humain.
6. Seed de données de référence séparé, idempotent (`on conflict do nothing`
   ou équivalent), rejouable sans doublon.

### Indexer et diagnostiquer

1. Index sur les clés étrangères jointes, index composés alignés sur les
   requêtes réelles (égalité, puis tri), index partiels pour les
   sous-ensembles chauds, index uniques pour les règles métier.
2. Diagnostiquer une requête lente dans l'ordre : reproduire avec des
   volumes réalistes, `explain analyze` (hors production ou avec prudence),
   lire le plan (balayage séquentiel, tri, estimation fausse, jointure
   coûteuse), corriger requête ou index, re-mesurer. Joindre avant/après
   à la PR.
3. Surveiller `pg_stat_statements` si activé : requêtes les plus coûteuses
   en temps total, pas seulement les plus lentes à l'unité.
4. Index inutilisés et doublons repérés périodiquement (`pg_stat_user_indexes`)
   et retirés par migration, pas à la main.
5. Statistiques à jour : `analyze` après un gros chargement ; autovacuum
   laissé actif, réglé seulement avec des mesures.

### Rôles et accès

1. Rôles séparés : propriétaire du schéma pour les migrations, rôle
   applicatif limité au DML de ses tables, lecture seule si un besoin
   d'analyse existe. L'application ne se connecte jamais en superutilisateur.
2. Secrets hors dépôt : variables d'environnement, `.env.example` avec
   clés vides seulement ; TLS dès que la base sort du réseau privé.
3. Pool de connexions dimensionné (application ou pooler) et surveillé :
   connexions actives, requêtes en attente, transactions longues.
4. Requêtes paramétrées toujours ; aucun SQL construit par concaténation.

### Sauvegarde et restauration

1. Sauvegarde automatisée dès la production : outil et fréquence selon
   l'hébergement (dump logique, sauvegarde physique, service managé),
   rétention écrite dans `docs/`, copies chiffrées hors machine.
2. Restauration testée sur environnement jetable à intervalles réguliers :
   restaurer, démarrer l'application dessus, vérifier un parcours clé,
   dater le test dans l'aide-mémoire du projet.
3. Procédure de restauration écrite pas à pas (commandes, accès, durée
   observée) pour être exécutable sous stress par quelqu'un d'autre.
4. Avant migration risquée : sauvegarde fraîche + restauration vérifiée
   ou point de retour équivalent, plan de retour écrit, feu vert humain.

### Exploitation courante

1. Supervision minimale : disque, connexions, requêtes longues
   (`pg_stat_activity`), échec de sauvegarde, avec destinataire d'alerte.
2. Tuer une requête bloquante est un geste d'exploitation tracé
   (`pg_cancel_backend` avant `pg_terminate_backend`), jamais un réflexe
   sans diagnostic.
3. Montée de version majeure planifiée : copie de test, migration répétée,
   fenêtre annoncée ; la cible reste un placeholder d'interview.
4. Nettoyage des données (rétention, anonymisation) par tâches versionnées
   et journalisées, jamais par suppression manuelle improvisée.

## Vérification

- Migrations appliquées de zéro sur base vide, puis sur une copie
  représentative ; contraintes testées (unicité e-mail, clés étrangères).
- Plans d'exécution des requêtes chaudes relus ; index ajoutés justifiés.
- Restauration de la dernière sauvegarde testée et datée.
- Rôle applicatif vérifié : il ne peut ni créer de table, ni lire une
  autre base.

## Limites

- Skill draft : hébergement, outil de migration et politique de rétention
  exacte sont tranchés à l'interview.
- Partitionnement, réplication et haute disponibilité sortent du cadre :
  décision d'architecture dédiée si le besoin apparaît.
