# Integrations

Le répertoire `integrations/` contient les ressources permettant
aux systèmes agentiques d'interagir avec des services, plateformes et
applications externes : comment accéder à un service, utiliser ses
fonctionnalités et gérer les échanges de données. Frontière à tenir
dans cette famille : les accès via le Model Context
Protocol vivent dans `mcp/`, les procédures d'usage dans `skills/`,
les capacités d'exécution dans `tools/`.

## État actuel

4 ressources au catalogue [registry/integrations.yaml](../registry/integrations.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `github/`, `docker/`, `postgresql/`, `mongodb/` : remplis
  (1 chacun).
- `gitlab/`, `jira/`, `slack/` : encore vides, plan à remplir.

## Format d'une ressource

Chaque intégration précisera :

1. Le service concerné.
2. Les fonctionnalités disponibles.
3. Les méthodes de connexion.
4. Les mécanismes d'authentification (sans jamais contenir de secret :
   où le secret se configure, pas sa valeur).
5. Les permissions nécessaires.
6. Les paramètres de configuration.
7. Les limitations connues.
8. Les mécanismes de gestion des erreurs.
9. Les procédures de validation.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/integrations.yaml](../registry/integrations.yaml).

## Principe fondamental

Une intégration fournit un accès contrôlé à un système externe ;
elle ne définit ni les décisions des agents ni l'organisation de
leurs missions.
