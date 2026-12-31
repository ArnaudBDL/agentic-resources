---
name: mongodb
description: Convention MongoDB
status: draft
maturity: experimental
---

# Convention MongoDB

> Statut : draft / experimental. Non testée sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Fixer les règles de modélisation documentaire pour tout projet créé qui
utilise MongoDB : quand embarquer, quand référencer, comment valider et
indexer, pour éviter le document « fourre-tout » et les requêtes qui
s'effondrent à volume réel. La version de MongoDB (`<version>`) est choisie
à l'interview de cadrage, jamais figée ici.

## Périmètre

- S'applique dès qu'un projet créé retient MongoDB, quel que soit le
  langage applicatif. Le choix MongoDB vs relationnel se tranche à
  l'interview : données documentaires, schéma évolutif, lectures par
  agrégat ; transactions multi-documents fréquentes et jointures riches
  plaident pour le relationnel.
- La base tourne via `docker/` du projet (racine imposée : `docs/`, `docker/`, `.database/`, `.github/`, `.ai/`, `app/` en mono ou `apps/<nom>/` en multi justifié) ou en service managé choisi à l'interview.
- Le pilote ou ODM est choisi à l'interview ; cette convention impose la
  discipline de modélisation, pas la bibliothèque.

## Embed vs référence : la décision centrale

Modéliser pour les requêtes réelles, pas pour la pureté relationnelle.
Questions à se poser pour chaque relation, dans l'ordre :

1. Les données sont-elles toujours lues ensemble ? → embarquer.
2. La partie embarquée a-t-elle une vie propre (consultée seule, mise à
   jour indépendamment, partagée entre plusieurs parents) ? → référencer.
3. La liste peut-elle grandir sans borne (commentaires, événements,
   historique) ? → référencer, jamais un tableau illimité dans le parent.
4. La duplication crée-t-elle un risque d'incohérence coûteux (prix,
   identité, droits) ? → référencer, ou dupliquer un instantané assumé
   et daté (ex. libellé et prix au moment de la commande).

Règles pratiques :

- Embarquer les sous-objets de valeur : adresse, lignes d'une commande,
  préférences, méta-données d'un document.
- Référencer les entités autonomes : utilisateur, produit, organisation.
  La référence est l'`_id` typé de la collection cible, jamais une chaîne
  libre sans convention.
- Duplication contrôlée autorisée pour la lecture (nom de l'auteur à côté
  de son identifiant) si la stratégie de mise à jour est écrite : qui
  met à jour, quand, et que se passe-t-il si c'est périmé.
- Taille de document surveillée : la limite de 16 Mo est un plafond, pas
  un objectif ; un document qui grossit à chaque écriture est un défaut
  de modélisation.
- `$lookup` reste possible mais coûteux : si une jointure est sur le
  chemin chaud, repenser le modèle avant d'optimiser la requête.

## Schéma et validation

- MongoDB « sans schéma » ne veut pas dire sans contrat : chaque
  collection a un schéma documenté (champs, types, obligatoires) dans le
  code et dans `docs/`.
- Validation côté serveur par `$jsonSchema` sur les collections critiques :
  types, champs requis, énumérations de statuts, bornes simples. Niveau
  `strict` et action `error` par défaut, assouplis seulement avec raison
  écrite (migration de données en cours).
- Validation applicative en plus, jamais à la place : l'application
  produit des messages d'erreur métier, la base garantit l'invariant.
- Champs système homogènes : `_id` (ObjectId par défaut, autre type
  seulement si justifié), `createdAt`, `updatedAt` en dates BSON (UTC),
  entretenus par l'application ou l'ODM de façon uniforme.
- Nommage : collections au pluriel en `snake_case` ou `camelCase` — un
  seul choix par projet, tranché à l'interview et tenu partout ; champs
  en `camelCase` par défaut.
- Évolution de schéma : ajouter des champs optionnels librement ; renommer
  ou changer un type passe par une migration de données versionnée et
  idempotente, jamais par un script manuel non tracé.
- Version de document (`schemaVersion`) sur les collections qui évoluent
  souvent, pour migrer paresseusement à la lecture si besoin.

## Index

- Un index par motif de requête réel : filtres d'égalité d'abord, tri
  ensuite, dans l'ordre d'utilisation.
- Index uniques pour les règles métier : e-mail de login unique, couples
  uniques. Une unicité seulement applicative n'est pas une unicité.
- Index TTL pour les données éphémères (sessions, jetons, caches) plutôt
  qu'un nettoyage applicatif.
- Index texte ou géospatial seulement si la fonctionnalité existe ;
  pas d'index « au cas où », chaque index coûte en écriture et en mémoire.
- Vérifier par `explain()` (plan gagnant, documents examinés vs retournés)
  sur des volumes réalistes avant merge ; requête et plan joints à la PR.
- Les index sont créés par des migrations versionnées, pas à la main en
  production ; création en arrière-plan pensée pour la charge réelle.

## Accès, rôles et sécurité

- Jamais l'application connectée avec un compte administrateur global.
  Utilisateur dédié par application, droits limités à sa base
  (`readWrite` sur la base du projet, rien d'autre).
- Chaînes de connexion hors dépôt : variables d'environnement,
  `.env.dist` avec clés vides seulement. TLS dès que la base n'est pas
  sur le réseau privé de l'application.
- Requêtes paramétrées par le pilote ; jamais de construction de requête
  par concaténation d'entrée utilisateur (injection NoSQL : valider les
  types, refuser les objets là où un scalaire est attendu).
- Aucune donnée personnelle ni secret dans les logs de requêtes.

## Cohérence et transactions

- L'écriture atomique d'un document est le niveau de cohérence de base :
  concevoir les agrégats pour qu'une opération métier tienne dans un
  document quand c'est possible.
- Transactions multi-documents seulement quand l'invariant l'exige,
  courtes, avec reprise sur erreur transitoire ; elles supposent un
  replica set, à prévoir dès l'interview si le besoin est connu.
- Idempotence des écritures rejouables (webhooks, files) : clé
  d'idempotence unique en base plutôt que confiance dans l'appelant.

## Sauvegarde et exploitation

- Sauvegarde automatisée dès la production (fréquence et rétention à
  l'interview), restauration testée sur environnement jetable et procédure
  écrite dans l'aide-mémoire du projet.
- Supervision minimale : espace disque, connexions, requêtes lentes,
  échec de sauvegarde, avec destinataire d'alerte nommé.
- Avant migration de données risquée en production : sauvegarde fraîche
  vérifiée, plan de retour, feu vert humain.

## Vérification

- Schémas `$jsonSchema` appliqués et testés (insertion invalide rejetée).
- Index uniques vérifiés par test (doublon d'e-mail rejeté).
- `explain()` des requêtes chaudes joint à la PR qui les introduit.

## Limites

- Convention draft : hébergement, ODM et politique de rétention exacte
  sont tranchés à l'interview.
- Sharding et très gros volumes sortent du cadre : décision d'architecture
  dédiée si le besoin apparaît.

## Fixtures et seeds

Obligatoires dès qu'il y a une base de données : fixtures de
développement/test et seed de données initiales si besoin, séparés
des migrations et idempotents ; catalogue et données métier en base,
pas en dur dans le code ; commande de chargement documentée.
Comptes fictifs de dev par défaut : `john@doe.com` (admin),
`bob@doe.com` (user), `jane@doe.com` (contributrice), mot de passe
de dev documenté dans le README, jamais en production. Détail :
`conventions/architecture/general/backend-structure.md`.
