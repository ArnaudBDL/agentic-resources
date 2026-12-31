---
name: postgresql
description: Convention PostgreSQL
status: draft
maturity: experimental
---

# Convention PostgreSQL

> Statut : draft / experimental. Non testée sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Fixer les règles de schéma, de migration, d'indexation, de rôles et de
sauvegarde pour toute base PostgreSQL d'un projet créé, afin que la base
reste lisible, sûre et restaurable. La version de PostgreSQL (`<version>`)
est choisie à l'interview de cadrage, jamais figée ici.

## Périmètre

- S'applique dès qu'un projet créé utilise PostgreSQL, quel que soit le
  langage applicatif.
- La base tourne en conteneur via `docker/` du projet (racine imposée :
  `docs/`, `docker/`, `.database/`, `.github/`, `.ai/`, `app/` en mono ou `apps/<nom>/` en multi justifié) ou en service managé choisi à
  l'interview ; les règles ci-dessous valent dans les deux cas.
- L'outil de migration (natif du framework ou autonome) est choisi à
  l'interview ; cette convention impose la discipline, pas l'outil.

## Schéma et nommage

- Tables et colonnes en `snake_case`, tables au pluriel (`users`,
  `order_items`), colonnes au singulier.
- Clé primaire `id` sur chaque table : `bigint generated always as identity`
  par défaut, `uuid` si l'exposition publique ou la génération distribuée
  le justifie (décision tracée à l'interview).
- Clés étrangères nommées `<table_singulier>_id`, avec comportement
  `on delete` explicite (`restrict` par défaut, `cascade` seulement pour
  de vraies compositions, `set null` si l'optionnel est métier).
- Horodatages : `created_at` et `updated_at` en `timestamptz`, valeur par
  défaut `now()`, `updated_at` entretenu par l'application ou un trigger
  documenté. Jamais de `timestamp` sans fuseau.
- Types précis : `text` plutôt que `varchar(n)` arbitraire, `numeric` pour
  l'argent (jamais `float`), `boolean` plutôt que des entiers 0/1, types
  énumérés ou contraintes `check` pour les statuts métier.
- Contraintes en base, pas seulement dans l'application : `not null` par
  défaut, `unique` sur les identifiants métier (dont l'e-mail de login,
  unique), `check` sur les invariants simples. La base est la dernière
  ligne de défense.
- `jsonb` réservé aux données réellement semi-structurées ; tout ce qui est
  interrogé, joint ou contraint mérite une colonne.

## Migrations

- Toute évolution du schéma passe par une migration versionnée dans le
  dépôt ; aucun `alter table` manuel en production.
- Migrations ordonnées, immuables une fois mergées dans `dev` : corriger
  par une nouvelle migration, jamais en réécrivant l'historique.
- Une migration = un changement cohérent, avec son retour arrière quand
  l'outil le permet ; sinon, procédure de retour documentée dans la PR.
- Compatibilité ascendante pendant le déploiement : ajouter avant de
  retirer (colonne nullable, double écriture si besoin, suppression dans
  une migration ultérieure) pour que l'ancien code survive au nouveau
  schéma le temps du déploiement.
- Opérations lourdes (`create index concurrently`, gros `update`) pensées
  pour ne pas verrouiller la production : durée estimée et fenêtre choisie
  avant exécution, feu vert humain avant application en production.
- Données de référence (seed) séparées des migrations de schéma, idempotentes.

## Index

- Index sur chaque clé étrangère utilisée en jointure ou en suppression.
- Index composés dans l'ordre des requêtes réelles (égalité d'abord, tri
  ensuite) ; un index ne se crée pas « au cas où » : il coûte en écriture.
- Index uniques pour les règles métier (e-mail unique, couple unique),
  index partiels pour les sous-ensembles chauds (`where deleted_at is null`).
- Vérifier par `explain analyze` sur des volumes réalistes avant d'ajouter
  un index ; conserver la requête et le plan dans la PR ou la doc.
- Surveiller les index inutilisés et les requêtes lentes (`pg_stat_statements`
  si activé à l'interview) lors des revues périodiques.

## Rôles et accès

- Jamais l'application connectée en superutilisateur. Rôles séparés :
  propriétaire du schéma (migrations), rôle applicatif (DML seul sur ses
  tables), rôle lecture seule pour l'analyse ou le support si besoin.
- Mots de passe et chaînes de connexion hors dépôt : variables
  d'environnement, `.env.dist` avec clés vides seulement.
- Connexions chiffrées (`sslmode` adapté à l'environnement) dès que la
  base n'est pas sur le même réseau privé que l'application.
- Pool de connexions dimensionné à l'interview (côté application ou
  pooler dédié) : le nombre de connexions est une ressource finie.
- Aucune donnée personnelle dans les logs de requêtes ; paramètres liés
  toujours (requêtes préparées), jamais de concaténation SQL.

## Sauvegarde et restauration

- Sauvegarde automatisée dès la mise en production : fréquence et rétention
  choisies à l'interview selon la criticité (point de départ : quotidienne,
  rétention glissante documentée dans `docs/`).
- Une sauvegarde non restaurée n'existe pas : restauration testée sur un
  environnement jetable à intervalles réguliers, procédure écrite dans
  l'aide-mémoire du projet.
- Sauvegardes chiffrées et stockées hors de la machine de production ;
  accès restreint aux personnes et services qui en ont besoin.
- Avant toute migration risquée en production : sauvegarde fraîche vérifiée
  et plan de retour écrit, feu vert humain.

## Exploitation

- Supervision minimale : espace disque, connexions actives, requêtes
  longues, échec de sauvegarde. Une alerte qui ne réveille personne ne sert
  à rien : destinataire nommé à l'interview.
- `vacuum`/`analyze` automatiques laissés actifs ; ne les régler qu'avec
  des mesures.
- Mise à jour de version majeure : planifiée, testée sur copie, jamais
  surprise ; la version cible reste un placeholder d'interview.

## Vérification

- Migrations appliquées de zéro sur une base vide (CI du projet créé ou
  environnement local) avant merge.
- Contraintes testées : unicité de l'e-mail, clés étrangères, `check`.
- Restauration de la dernière sauvegarde testée et datée dans la doc.

## Limites

- Convention draft : hébergement, outil de migration et politique de
  rétention exacte sont tranchés à l'interview.
- Les très gros volumes (partitionnement, réplication) sortent du cadre :
  décision d'architecture dédiée si le besoin apparaît.

## Fixtures et seeds

Obligatoires dès qu'il y a une base de données : fixtures de
développement/test et seed de données initiales si besoin, séparés
des migrations et idempotents ; catalogue et données métier en base,
pas en dur dans le code ; commande de chargement documentée.
Comptes fictifs de dev par défaut : `john@doe.com` (admin),
`bob@doe.com` (user), `jane@doe.com` (contributrice), mot de passe
de dev documenté dans le README, jamais en production. Détail :
`conventions/architecture/general/backend-structure.md`.
