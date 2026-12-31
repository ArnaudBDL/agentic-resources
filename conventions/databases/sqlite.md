---
name: sqlite
description: SQLite Conventions
status: draft
maturity: experimental
---

# SQLite Conventions

## 1. Objectif

Ce document définit les conventions de conception, de rédaction
et d'organisation des fichiers SQL utilisant SQLite.

Ces conventions s'appliquent à tous les projets qui les adoptent.

Les agents IA doivent respecter ces règles lors de la création,
de la modification ou de la révision des fichiers SQL.

Les conventions spécifiques à un projet peuvent compléter ou
remplacer certaines règles lorsqu'elles sont explicitement définies.

Skills associés, gouvernés par la présente convention (qui fait
foi en cas de conflit) : `skills/databases/sqlite/sqlite-schema-design/SKILL.md`
(conception des schémas) et `skills/databases/sqlite/sqlite-migrations/SKILL.md`
(évolution des schémas).

## 2. Principes généraux

- Produire du SQL compatible avec SQLite.
- Privilégier la lisibilité et la maintenabilité.
- Conserver une syntaxe homogène entre les projets.
- Utiliser des noms explicites.
- Définir les contraintes d'intégrité directement dans le schéma.
- Éviter les structures inutilement complexes.
- Respecter les conventions existantes lors d'une modification.
- Ne jamais modifier une structure existante sans analyser ses dépendances.
- Privilégier les tables `STRICT` lorsque la version SQLite le permet.
- Séparer clairement les tables, les index et les triggers.

## 3. Nommage

### 3.1 Règles générales

Utiliser exclusivement le format `snake_case`.

Les identifiants doivent :

- Être écrits en minuscules.
- Utiliser des noms explicites.
- Ne pas contenir d'espaces.
- Ne pas utiliser d'abréviations ambiguës.
- Éviter les mots réservés SQL.
- Être systématiquement entourés de guillemets doubles dans les instructions SQL.

### 3.2 Tables

Utiliser des noms au singulier.

Chaque table représente une entité ou un concept métier.

Exemples :

```sql
"user"
"product"
"category"
"media_item"
"broadcast_output"
```

Les tables d'association utilisent les noms des entités concernées,
selon une convention cohérente avec le projet.

Exemples :

```sql
"user_role"
"product_category"
"playlist_item"
```

### 3.3 Colonnes

Utiliser des noms explicites en `snake_case`.

Exemples :

```sql
"id"
"name"
"description"
"created_at"
"updated_at"
"is_active"
```

### 3.4 Clés étrangères

Utiliser le nom de l'entité référencée suivi de `_id`.

Exemples :

```sql
"user_id"
"category_id"
"playlist_id"
```

### 3.5 Index

Utiliser les préfixes suivants :

- `idx_` : index classique.
- `uq_` : index unique.

Format :

`prefix_table_columns`

Exemples :

```sql
"idx_product_category_id"
"idx_product_is_active"
"uq_product_reference"
```

### 3.6 Triggers

Utiliser le préfixe `trg_`.

Format :

`trg_table_action`

Exemples :

```sql
"trg_product_updated_at"
"trg_product_prevent_delete"
"trg_product_validate_status"
```

Les noms doivent décrire explicitement le comportement du trigger.

## 4. Formatage SQL

### 4.1 Règles générales

- Utiliser les mots-clés SQL en majuscules.
- Utiliser les identifiants en minuscules.
- Entourer les identifiants de guillemets doubles.
- Indenter avec quatre espaces.
- Terminer chaque instruction par un point-virgule.
- Séparer les instructions par une ligne vide.
- Éviter les lignes inutilement longues.
- Conserver un formatage homogène dans chaque fichier.

### 4.2 Création des tables

Utiliser la structure suivante :

```sql
-- ============================================================
-- PRODUCT
-- ============================================================

-- Stores products available in the application.

CREATE TABLE "product" (
    "id" TEXT NOT NULL,
    "category_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "reference" TEXT NOT NULL,
    "price" REAL NOT NULL DEFAULT 0,
    "is_active" INTEGER NOT NULL DEFAULT 1,
    "created_at" TEXT NOT NULL DEFAULT (datetime('now')),
    "updated_at" TEXT NOT NULL DEFAULT (datetime('now')),

    PRIMARY KEY ("id"),

    FOREIGN KEY ("category_id")
        REFERENCES "category" ("id")
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    -- Ensure the product name is not empty
    CHECK (length(trim("name")) > 0),

    -- Ensure the price is not negative
    CHECK ("price" >= 0),

    -- Ensure the active flag is either 0 or 1
    CHECK ("is_active" IN (0, 1))
) STRICT;
```

Règles :

- Une colonne par ligne.
- Ne pas aligner artificiellement les types avec des espaces.
- Placer les contraintes de colonne après le type.
- Regrouper les contraintes de table après les colonnes.
- Déclarer les clés primaires avant les clés étrangères.
- Déclarer les contraintes `CHECK` après les relations.
- Séparer les groupes de contraintes par une ligne vide.
- Utiliser `STRICT` lorsque cela est compatible avec le projet.

Les tables référencées doivent exister au moment où les contraintes
d'intégrité sont vérifiées.

### 4.3 Ordre des contraintes

Respecter l'ordre suivant :

1. Définition des colonnes.
2. Clé primaire.
3. Clés étrangères.
4. Contraintes `UNIQUE` déclarées dans la table, si nécessaires.
5. Contraintes `CHECK`.

Les contraintes d'unicité pouvant être définies par des index
uniques indépendants doivent être placées dans la section dédiée.

### 4.4 Contraintes multilignes

Pour les contraintes complexes, utiliser une présentation lisible.

```sql
-- Ensure the status is one of the allowed values
CHECK ("status" IN (
    'active',
    'disabled',
    'pending'
))
```

Pour les expressions complexes :

```sql
-- Ensure the end date is greater than the start date
CHECK (
    "end_at" IS NULL
    OR "end_at" > "start_at"
)
```

Ne pas condenser les expressions complexes sur une seule ligne
lorsque cela nuit à leur lisibilité.

## 5. Types de données

Utiliser les types SQLite adaptés aux données.

| Type | Utilisation |
|---|---|
| `INTEGER` | Entiers, identifiants, booléens |
| `REAL` | Nombres à virgule flottante |
| `TEXT` | Chaînes de caractères, dates textuelles |
| `BLOB` | Données binaires |
| `ANY` | Valeurs nécessitant la conservation de leur type natif |

Dans les tables `STRICT`, utiliser uniquement les types autorisés
par SQLite.

Le type `NUMERIC` ne doit pas être utilisé dans une table `STRICT`.

Ne pas supposer que SQLite impose strictement les types déclarés
dans les tables ordinaires.

### 5.1 Tables STRICT

Privilégier :

```sql
CREATE TABLE "example" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    PRIMARY KEY ("id")
) STRICT;
```

Les tables `STRICT` nécessitent SQLite 3.37.0 ou une version ultérieure.

Vérifier la compatibilité avec l'environnement cible.

### 5.2 Booléens

Utiliser `INTEGER` avec une contrainte `CHECK`.

```sql
"is_active" INTEGER NOT NULL DEFAULT 1
```

Puis, dans les contraintes de table :

```sql
-- Ensure the active flag is either 0 or 1
CHECK ("is_active" IN (0, 1))
```

### 5.3 Dates

Privilégier une représentation cohérente dans l'ensemble du projet.

Pour les dates stockées en `TEXT`, utiliser une représentation
normalisée et documenter la convention de fuseau horaire.

Exemple :

```sql
"created_at" TEXT NOT NULL DEFAULT (datetime('now'))
```

Ne pas mélanger arbitrairement timestamps Unix et dates textuelles.

Pour les systèmes nécessitant une précision supérieure à la seconde,
définir une convention adaptée.

### 5.4 Valeurs énumérées

Utiliser une contrainte `CHECK` lorsque les valeurs possibles
sont limitées et relativement stables.

```sql
"status" TEXT NOT NULL DEFAULT 'pending'
```

Puis :

```sql
-- Ensure the status is one of the allowed values
CHECK ("status" IN (
    'active',
    'disabled',
    'pending'
))
```

Ne pas définir une valeur par défaut sans justification métier.

### 5.5 Données JSON

Utiliser `TEXT` pour stocker les documents JSON lorsque pertinent.

Exemple :

```sql
"configuration_json" TEXT NOT NULL DEFAULT '{}'
```

Puis :

```sql
-- Ensure the configuration contains a valid JSON object
CHECK (
    json_valid("configuration_json")
    AND json_type("configuration_json") = 'object'
)
```

Vérifier la disponibilité des fonctions JSON nécessaires
dans la version SQLite utilisée.

## 6. Contraintes

### 6.1 Clés primaires

Déclarer les clés primaires dans la section des contraintes.

Exemple :

```sql
PRIMARY KEY ("id")
```

Pour les clés composites :

```sql
PRIMARY KEY ("user_id", "role_id")
```

Pour les identifiants numériques nécessitant le comportement
spécifique de `INTEGER PRIMARY KEY`, conserver cette déclaration
directement sur la colonne si nécessaire.

Utiliser `AUTOINCREMENT` uniquement lorsqu'une garantie
particulière de non-réutilisation des identifiants est nécessaire.

### 6.2 Clés étrangères

Déclarer explicitement les relations.

```sql
FOREIGN KEY ("category_id")
    REFERENCES "category" ("id")
    ON UPDATE CASCADE
    ON DELETE RESTRICT
```

Les comportements `ON UPDATE` et `ON DELETE` doivent être
déterminés selon les règles métier.

Ne pas appliquer systématiquement `CASCADE`.

### 6.3 Contraintes uniques

Deux mécanismes sont autorisés.

#### Contrainte UNIQUE dans la table

Utiliser une contrainte de table lorsque l'unicité fait partie
de la définition structurelle de l'entité.

```sql
UNIQUE ("category_id", "name")
```

#### Index unique indépendant

Privilégier un index unique explicite lorsque l'unicité doit
être nommée, documentée ou conditionnelle.

```sql
CREATE UNIQUE INDEX "uq_product_reference"
    ON "product" ("reference");
```

Éviter de déclarer simultanément une contrainte `UNIQUE`
et un index unique équivalent.

### 6.4 Contraintes CHECK

Utiliser `CHECK` pour les règles d'intégrité simples.

```sql
-- Ensure the quantity is not negative
CHECK ("quantity" >= 0)
```

Pour interdire également les valeurs nulles, déclarer
explicitement `NOT NULL`.

### 6.5 Contraintes nommées

Les contraintes peuvent être nommées lorsqu'une identification
explicite est utile.

Exemple :

```sql
CONSTRAINT "ck_product_price"
    CHECK ("price" >= 0)
```

Ne pas imposer systématiquement un nom aux contraintes.

Conserver une convention homogène au sein du projet.

## 7. Index

Les index doivent être déclarés séparément des tables,
dans des sections dédiées.

### 7.1 Index uniques

Utiliser une section spécifique :

```sql
-- ============================================================
-- UNIQUE INDEXES
-- ============================================================

-- Ensure product references are unique
CREATE UNIQUE INDEX "uq_product_reference"
    ON "product" ("reference");
```

Les index uniques conditionnels sont autorisés lorsque
leur comportement correspond aux règles métier.

Exemple :

```sql
-- Ensure active product references are unique
CREATE UNIQUE INDEX "uq_product_active_reference"
    ON "product" ("reference")
    WHERE "is_active" = 1;
```

Cet exemple constitue une alternative à une unicité globale,
pas un index supplémentaire à créer si l'unicité globale existe déjà.

### 7.2 Index classiques

Utiliser une section distincte :

```sql
-- ============================================================
-- INDEXES
-- ============================================================

-- Optimize product searches by category
CREATE INDEX "idx_product_category_id"
    ON "product" ("category_id");

-- Optimize product searches by status
CREATE INDEX "idx_product_is_active"
    ON "product" ("is_active");
```

Règles :

- Utiliser des noms explicites.
- Éviter les index redondants.
- Examiner les colonnes utilisées dans les filtres et jointures.
- Évaluer les index composites lorsque nécessaire.
- Vérifier les plans d'exécution avec `EXPLAIN QUERY PLAN`.

Ne pas créer systématiquement un index sur chaque colonne.

### 7.3 Index composites

Exemple :

```sql
CREATE INDEX "idx_product_category_status"
    ON "product" ("category_id", "is_active");
```

L'ordre des colonnes doit correspondre aux besoins des requêtes.

### 7.4 Index conditionnels

Utiliser les index partiels lorsque cela améliore
la pertinence ou les performances.

```sql
CREATE INDEX "idx_product_active"
    ON "product" ("category_id")
    WHERE "is_active" = 1;
```

## 8. Triggers

Les triggers doivent être déclarés dans une section dédiée,
après les tables et les index.

### 8.1 Structure

```sql
-- ============================================================
-- TRIGGERS
-- ============================================================

-- Prevent deletion of protected products
CREATE TRIGGER "trg_product_prevent_delete"
BEFORE DELETE ON "product"
FOR EACH ROW
WHEN OLD."is_active" = 1
BEGIN
    SELECT RAISE(ABORT, 'Cannot delete an active product');
END;
```

### 8.2 Conventions

- Utiliser le préfixe `trg_`.
- Employer des noms explicites.
- Placer `CREATE TRIGGER` sur une ligne dédiée.
- Placer `BEFORE` ou `AFTER` sur la ligne suivante.
- Déclarer explicitement `FOR EACH ROW`.
- Utiliser `WHEN` lorsque cela simplifie les conditions.
- Placer `BEGIN` et `END` sur des lignes distinctes.
- Indenter les instructions internes avec quatre espaces.
- Terminer le trigger par `END;`.

### 8.3 Triggers de validation

Utiliser `RAISE(ABORT, ...)` pour rejeter une opération invalide.

Exemple :

```sql
-- Prevent negative stock quantities
CREATE TRIGGER "trg_product_validate_stock"
BEFORE UPDATE OF "stock_quantity" ON "product"
FOR EACH ROW
WHEN NEW."stock_quantity" < 0
BEGIN
    SELECT RAISE(ABORT, 'Stock quantity cannot be negative');
END;
```

Lorsque la règle peut être exprimée directement avec `CHECK`,
privilégier la contrainte plutôt qu'un trigger.

### 8.4 Triggers de mise à jour

Les triggers peuvent automatiser certaines opérations,
notamment la mise à jour des horodatages.

Exemple :

```sql
-- Automatically update the modification timestamp
CREATE TRIGGER "trg_product_updated_at"
AFTER UPDATE ON "product"
FOR EACH ROW
WHEN NEW."updated_at" IS OLD."updated_at"
BEGIN
    UPDATE "product"
    SET "updated_at" = datetime('now')
    WHERE "id" = NEW."id";
END;
```

Cet exemple suppose une clé primaire stable et une gestion
des horodatages à la seconde.

Pour les applications nécessitant une précision supérieure
ou des garanties particulières sur les mises à jour,
définir une stratégie adaptée.

### 8.5 Restrictions

- Ne pas créer de triggers inutiles.
- Éviter les effets de bord difficiles à identifier.
- Vérifier les interactions entre triggers.
- Ne pas supposer que les triggers récursifs sont toujours activés.
- Documenter les comportements métier non évidents.
- Tester les opérations `INSERT`, `UPDATE` et `DELETE` concernées.

## 9. Organisation des fichiers SQL

Privilégier une organisation par domaine fonctionnel.

Exemple :

```text
database/
├── schemas/
│   ├── catalog/
│   │   ├── product.sql
│   │   └── category.sql
│   ├── sales/
│   │   ├── order.sql
│   │   └── invoice.sql
│   └── identity/
│       └── user.sql
│
├── migrations/
└── seeds/
```

Règles :

- Séparer les schémas, migrations et données initiales.
- Utiliser des noms de fichiers explicites.
- Regrouper les fichiers selon leurs responsabilités.
- Éviter les dépendances circulaires.
- Prévoir un ordre de chargement explicite lorsque nécessaire.
- Autoriser plusieurs tables dans un même fichier lorsqu'elles
  appartiennent au même domaine fonctionnel.

L'organisation définitive reste adaptée à l'architecture du projet.

## 10. Organisation des instructions SQL

### 10.1 Ordre général

Dans chaque fichier SQL, respecter l'ordre suivant :

1. En-tête du domaine.
2. Description du domaine.
3. Création des tables.
4. Index uniques.
5. Index classiques.
6. Triggers.

Les contraintes de clés primaires, étrangères, d'unicité et
de validation sont intégrées aux définitions des tables
lorsqu'elles ne nécessitent pas d'objets indépendants.

### 10.2 Séparateurs de sections

Utiliser le format :

```sql
-- ============================================================
-- SECTION NAME
-- ============================================================
```

Les titres des sections doivent être écrits en anglais
et en majuscules.

### 10.3 Exemple d'organisation

```sql
-- ============================================================
-- PRODUCT
-- ============================================================

-- Stores products available in the application.

CREATE TABLE "product" (
    ...
) STRICT;


-- ============================================================
-- UNIQUE INDEXES
-- ============================================================

CREATE UNIQUE INDEX ...;


-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX ...;


-- ============================================================
-- TRIGGERS
-- ============================================================

CREATE TRIGGER ...;
```

### 10.4 Ordre de chargement

L'ordre de chargement des fichiers SQL doit être explicite
lorsque des dépendances existent.

Cet ordre peut être défini par :

- Un manifeste.
- Un registre applicatif.
- Un système de migrations.
- Un mécanisme de chargement propre au projet.

Ne pas supposer que l'ordre alphabétique des fichiers
garantit systématiquement le respect des dépendances.

## 11. Commentaires

Utiliser les commentaires SQL lorsque leur présence apporte
une information utile.

Les commentaires doivent être rédigés en anglais.

Exemple :

```sql
-- Stores the products available in the catalog.
```

Pour les contraintes :

```sql
-- Ensure the product name is not empty
CHECK (length(trim("name")) > 0)
```

Pour les index :

```sql
-- Optimize searches by category and status
```

Pour les triggers :

```sql
-- Prevent deletion of protected records
```

Les commentaires doivent expliquer :

- Les décisions non évidentes.
- Les contraintes métier.
- Les particularités techniques.
- Les comportements automatiques.
- Les raisons d'une restriction.

Éviter les commentaires qui répètent simplement le code.

## 12. Intégrité référentielle

Activer les clés étrangères sur les connexions SQLite concernées.

```sql
PRAGMA foreign_keys = ON;
```

Vérifier l'intégrité référentielle après les opérations
structurelles appropriées.

```sql
PRAGMA foreign_key_check;
```

SQLite ne permet pas de créer des clés étrangères classiques
entre des tables appartenant à deux fichiers de bases distincts.

Les relations entre bases doivent être gérées par l'application
ou par un mécanisme explicitement défini.

## 13. Migrations

Toute évolution d'un schéma existant doit :

- Préserver les données.
- Respecter les migrations précédentes.
- Être compatible avec la version SQLite utilisée.
- Tenir compte des dépendances.
- Être testée sur une copie de la base.
- Prévoir une stratégie de restauration si nécessaire.

Ne pas modifier une migration déjà appliquée.

Ne pas utiliser de suppression destructive sans validation explicite.

Les migrations doivent respecter les conventions SQL du présent document
dans la mesure où elles sont compatibles avec leur objectif.

## 14. Validation

Avant de livrer un fichier SQL :

1. Vérifier la syntaxe SQLite.
2. Vérifier les noms des tables et colonnes.
3. Vérifier les types et contraintes.
4. Vérifier les clés étrangères.
5. Vérifier les contraintes d'unicité.
6. Vérifier les index.
7. Vérifier les triggers.
8. Tester le schéma dans une base temporaire.
9. Vérifier la compatibilité avec les schémas existants.
10. Contrôler le respect des conventions de formatage.

Lorsque pertinent, exécuter :

```sql
PRAGMA foreign_key_check;
PRAGMA integrity_check;
```

Ne jamais déclarer un fichier validé sans avoir effectué
les contrôles correspondants.

## 15. Application par les agents IA

Lorsqu'un agent crée ou modifie un fichier SQLite :

1. Lire les conventions du projet.
2. Charger les conventions SQLite communes.
3. Examiner les fichiers SQL existants.
4. Identifier les contraintes et dépendances.
5. Produire le SQL conformément aux conventions.
6. Respecter l'ordre des sections.
7. Vérifier la syntaxe et l'intégrité.
8. Signaler les éventuelles incompatibilités.

Les conventions spécifiques au projet prévalent lorsqu'elles
définissent explicitement une exception.

Un agent ne doit pas modifier automatiquement les anciens fichiers
uniquement pour appliquer une nouvelle convention de formatage.

## 16. Évolution des conventions

Ces conventions sont maintenues dans `agentic-resources`.

Toute modification doit :

- Être documentée.
- Préserver autant que possible la compatibilité.
- Éviter les changements purement esthétiques non demandés.
- Ne pas entraîner automatiquement le reformatage des anciens fichiers.

Les projets existants peuvent conserver leurs conventions
historiques jusqu'à une migration explicitement décidée.

## Fixtures et seeds

Obligatoires dès qu'il y a une base de données : fixtures de
développement/test et seed de données initiales si besoin, séparés
des migrations et idempotents ; catalogue et données métier en base,
pas en dur dans le code ; commande de chargement documentée.
Comptes fictifs de dev par défaut : `john@doe.com` (admin),
`bob@doe.com` (user), `jane@doe.com` (contributrice), mot de passe
de dev documenté dans le README, jamais en production. Détail :
`conventions/architecture/general/backend-structure.md`.
