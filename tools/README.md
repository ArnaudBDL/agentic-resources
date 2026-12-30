# Tools

Le répertoire `tools/` contient les outils techniques
réutilisables mis à disposition des agents IA dans les projets
utilisateurs : exécuter une opération concrète sur un système, un
environnement de développement ou une ressource. Frontière
importante : il s'agit d'outils destinés aux projets utilisateurs,
pas de l'outillage de ce dépôt — aucun logiciel, script de
maintenance ou pipeline CI n'est ajouté à `agentic-resources` sans
demande explicite du mainteneur (voir [AGENTS.md](../AGENTS.md)).

## État actuel

4 ressources au catalogue [registry/tools.yaml](../registry/tools.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `validation/`, `testing/`, `code-analysis/`, `security/` :
  remplis (1 chacun).
- `api/`, `database/`, `filesystem/`, `git/`, `http/`, `process/` :
  encore vides, plan à remplir.

## Format d'une ressource

Chaque outil remplira une fonction technique clairement identifiée
et précisera :

1. **Identifiant** : nom unique de l'outil.
2. **Objectif** : opération réalisée.
3. **Entrées et sorties** : paramètres nécessaires, résultats produits.
4. **Prérequis** : dépendances et environnement nécessaires.
5. **Permissions** : autorisations requises, périmètre d'accès.
6. **Exécution** : méthode d'utilisation.
7. **Erreurs** : comportements en cas d'échec.
8. **Validation** : vérification du résultat.

Un outil privilégie une responsabilité précise plutôt qu'un ensemble
d'opérations sans rapport.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/tools.yaml](../registry/tools.yaml).

## Principe fondamental

Un outil représente une capacité d'exécution technique : les agents
décident des opérations à réaliser, les skills fournissent les
méthodes, les workflows organisent leur exécution, et les outils
réalisent les actions techniques.
