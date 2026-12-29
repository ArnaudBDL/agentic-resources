# Tools

## Présentation

Le répertoire `tools/` contient les outils techniques réutilisables
mis à disposition des agents IA.

Un outil permet d'exécuter une opération concrète sur un système,
un environnement de développement ou une ressource.

Les outils peuvent notamment permettre de :

- Lire, créer et modifier des fichiers.
- Exécuter des commandes système.
- Manipuler des dépôts Git.
- Interroger des bases de données.
- Effectuer des requêtes HTTP.
- Analyser du code source.
- Exécuter des tests.
- Vérifier des configurations.
- Effectuer des contrôles de sécurité.

Les outils doivent être conçus pour être réutilisables,
indépendants des projets et utilisables par différents agents.

## Organisation

Les outils sont classés par type d'opération technique.

```text
tools/
├── api/
├── code-analysis/
├── database/
├── filesystem/
├── git/
├── http/
├── process/
├── security/
├── testing/
└── validation/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `api/` | Interactions avec des API externes |
| `code-analysis/` | Inspection et analyse statique du code |
| `database/` | Inspection et opérations sur les bases de données |
| `filesystem/` | Lecture, écriture et manipulation de fichiers |
| `git/` | Gestion des dépôts, branches, commits et historiques Git |
| `http/` | Requêtes HTTP et vérification des endpoints |
| `process/` | Exécution de commandes et gestion des processus |
| `security/` | Contrôles de sécurité et détection de vulnérabilités |
| `testing/` | Exécution des tests automatisés |
| `validation/` | Validation des formats, schémas et configurations |

## Définition d'un outil

Chaque outil doit remplir une fonction technique clairement identifiée.

Il doit préciser :

1. **Identifiant** : nom unique de l'outil.
2. **Objectif** : opération réalisée.
3. **Entrées** : paramètres nécessaires.
4. **Sorties** : résultats produits.
5. **Prérequis** : dépendances et environnement nécessaires.
6. **Permissions** : autorisations requises.
7. **Exécution** : méthode d'utilisation.
8. **Erreurs** : comportements en cas d'échec.
9. **Validation** : vérification du résultat.

Un outil doit privilégier une responsabilité précise
plutôt qu'un ensemble d'opérations sans rapport.

## Structure d'un outil

Chaque outil peut être organisé dans un répertoire dédié.

Exemple :

```text
tools/
└── git/
    └── repository-status/
        ├── README.md
        ├── tool.yaml
        ├── scripts/
        └── tests/
```

### Fichiers

| Élément | Rôle |
|---|---|
| `README.md` | Documentation et exemples d'utilisation |
| `tool.yaml` | Métadonnées et contrat d'exécution |
| `scripts/` | Implémentation technique |
| `tests/` | Tests automatisés |

Cette structure constitue une convention interne.

Elle peut être adaptée selon la nature de l'outil.

## Principes de conception

Les outils doivent respecter les principes suivants :

### Responsabilité unique

Un outil doit réaliser une opération clairement définie.

Éviter de regrouper des fonctionnalités sans rapport
dans une même implémentation.

### Réutilisabilité

Un outil ne doit pas dépendre inutilement d'un projet particulier.

Les paramètres propres à un projet doivent être fournis
au moment de son exécution.

### Indépendance technologique

Privilégier les outils utilisables dans plusieurs environnements
lorsque cela est pertinent.

Un outil peut néanmoins dépendre d'une technologie spécifique
lorsque sa fonction le nécessite.

### Prévisibilité

Les entrées, sorties et effets de bord doivent être documentés.

Une même opération exécutée dans les mêmes conditions
doit produire un comportement prévisible.

### Observabilité

Les outils doivent fournir des informations suffisantes
pour comprendre leur résultat ou diagnostiquer un échec.

### Sécurité

Les outils doivent appliquer le principe du moindre privilège.

Ils ne doivent pas disposer de permissions supérieures
à celles nécessaires à leur fonction.

## Entrées et sorties

Les outils doivent exposer des interfaces clairement définies.

Les entrées peuvent comprendre :

- Des chemins de fichiers.
- Des paramètres de configuration.
- Des identifiants de ressources.
- Des commandes.
- Des données structurées.
- Des options d'exécution.

Les sorties doivent permettre d'identifier :

- Le statut de l'opération.
- Le résultat produit.
- Les éventuelles erreurs.
- Les informations utiles à la validation.

Lorsque pertinent, privilégier des formats structurés
comme JSON.

## Gestion des erreurs

Chaque outil doit prévoir les situations d'échec.

Il doit notamment :

1. Vérifier les paramètres reçus.
2. Contrôler les prérequis.
3. Identifier les erreurs d'exécution.
4. Retourner un résultat exploitable.
5. Éviter les effets de bord non maîtrisés.
6. Ne pas masquer les erreurs.

Les erreurs doivent être suffisamment explicites
pour permettre à un agent de déterminer une correction.

Un outil ne doit pas déclarer une opération réussie
si son exécution a échoué.

## Sécurité et permissions

Les outils doivent respecter les permissions
de leur environnement d'exécution.

Ils doivent notamment :

- Vérifier les autorisations nécessaires.
- Limiter les opérations aux ressources autorisées.
- Protéger les secrets et informations sensibles.
- Éviter l'exécution de commandes non contrôlées.
- Prévenir les opérations destructrices accidentelles.
- Ne pas contourner les restrictions de sécurité.

Les opérations présentant un risque important
doivent nécessiter une autorisation appropriée.

Exemples :

- Suppression massive de fichiers.
- Réinitialisation destructive d'une base de données.
- Réécriture de l'historique Git.
- Modification d'un environnement de production.

## Relations avec les autres ressources

Les outils constituent la couche d'exécution technique
du système agentique.

| Ressource | Relation |
|---|---|
| `agents/` | Sélectionnent et utilisent les outils |
| `skills/` | Décrivent les méthodes et procédures utilisant les outils |
| `workflows/` | Organisent les opérations et leur enchaînement |
| `conventions/` | Définissent les règles à respecter |
| `policies/` | Encadrent les permissions et restrictions |
| `integrations/` | Connectent les outils à des services externes |
| `mcp/` | Permet d'exposer ou d'utiliser des outils via MCP |
| `schemas/` | Définissent les contrats et formats de données |
| `registry/` | Référence les outils disponibles |

Les outils ne doivent pas contenir les responsabilités
des agents ni l'organisation complète des workflows.

Ils exécutent les opérations demandées dans le cadre
des règles et permissions applicables.

## Découverte des outils

Les outils peuvent être référencés dans :

`registry/tools.yaml`

Le registre permet de déclarer :

- Leur identifiant.
- Leur description.
- Leur emplacement.
- Leurs capacités.
- Leurs dépendances.
- Leur statut.

La présence d'un outil dans le registre ne garantit pas
qu'il soit exécutable par tous les environnements IA.

Son utilisation nécessite un mécanisme d'exécution compatible.

## Création d'un outil

Avant de créer un outil :

1. Identifier l'opération technique à réaliser.
2. Vérifier si un outil existant répond déjà au besoin.
3. Définir ses entrées et sorties.
4. Identifier les dépendances.
5. Déterminer les permissions nécessaires.
6. Choisir une implémentation adaptée.
7. Prévoir la gestion des erreurs.
8. Développer les tests.
9. Documenter son utilisation.
10. Ajouter son référencement au registre.

Les outils doivent être testés avant d'être déclarés
disponibles pour une utilisation courante.

## Validation des outils

Avant de publier ou modifier un outil :

- Vérifier son fonctionnement.
- Vérifier ses paramètres.
- Vérifier ses sorties.
- Tester les erreurs courantes.
- Vérifier les permissions nécessaires.
- Contrôler les effets de bord.
- Vérifier la compatibilité avec les environnements ciblés.
- Vérifier la cohérence avec les autres ressources.

Les anomalies doivent être signalées conformément
à la politique :

`policies/resource-validation.md`

## Maintenance et évolution

Les outils doivent évoluer selon les besoins réels.

Toute modification doit :

- Préserver autant que possible la compatibilité.
- Être documentée.
- Être testée.
- Tenir compte des dépendances.
- Éviter les changements de comportement non annoncés.

Une modification incompatible doit être explicitement signalée.

Les outils obsolètes doivent être identifiés et remplacés
progressivement lorsque cela est nécessaire.

## Principe fondamental

Un outil représente une capacité d'exécution technique.

Il ne décide pas de la stratégie globale d'un projet
et ne définit pas les méthodes de développement.

Les agents décident des opérations à réaliser,
les skills fournissent les méthodes,
les workflows organisent leur exécution,
et les outils réalisent les actions techniques.

L'objectif est de disposer d'une bibliothèque d'outils
fiables, sécurisés, réutilisables et exploitables
par différents agents IA.
