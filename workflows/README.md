# Workflows

Le répertoire `workflows/` contient les définitions des processus
de travail utilisés par les agents IA : l'enchaînement des opérations
nécessaires à la réalisation d'un objectif, les responsabilités
mobilisées, les points de validation et les conditions de réussite
ou d'échec. Un workflow coordonne des étapes ; le savoir-faire de
chaque étape vit dans `skills/`, la collaboration entre agents dans
`orchestration/`.

## État actuel

16 ressources au catalogue [registry/workflows.yaml](../registry/workflows.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `development/` — processus de développement, dont le cadrage et le
  recadrage de projet au cœur de [BOOTSTRAP.md](../BOOTSTRAP.md), la
  livraison de fonctionnalité, la correction de bug, la release et
  la revue de code : rempli (8).
- `analysis/`, `architecture/`, `debugging/`, `documentation/`,
  `review/`, `testing/`, `devops/`, `maintenance/` : remplis
  (1 chacun).
- `release/` : encore vide (la release vit dans `development/`).

## Format d'une ressource

Chaque workflow est un fichier Markdown qui représente un processus
clairement identifié et précise :

1. **Objectif** : résultat recherché.
2. **Déclencheur** : événement ou demande initiant le processus.
3. **Entrées** : informations nécessaires.
4. **Étapes** : opérations à réaliser, dans l'ordre.
5. **Responsabilités** : agents ou rôles mobilisés.
6. **Dépendances** : conditions nécessaires à certaines étapes.
7. **Validations** : contrôles, points de validation humaine et
   critères de réussite.
8. **Gestion des erreurs** : comportement en cas d'échec.
9. **Sorties** : résultats et livrables attendus.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/workflows.yaml](../registry/workflows.yaml).

## Principe fondamental

Un workflow définit comment organiser et contrôler un processus de
travail, sans dupliquer les compétences techniques des skills ni
supprimer l'autonomie des agents : une exécution cohérente,
reproductible et vérifiable.
