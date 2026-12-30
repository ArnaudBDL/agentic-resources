# Integrations

Le répertoire `integrations/` contiendra les ressources permettant
aux systèmes agentiques d'interagir avec des services, plateformes et
applications externes : comment accéder à un service, utiliser ses
fonctionnalités et gérer les échanges de données. Frontière à tenir
quand la famille se remplira : les accès via le Model Context
Protocol vivent dans `mcp/`, les procédures d'usage dans `skills/`,
les capacités d'exécution dans `tools/`.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/integrations.yaml](../registry/integrations.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir, un répertoire par service ou plateforme :

- `docker/`, `github/`, `gitlab/`, `jira/`, `mongodb/`,
  `postgresql/`, `slack/`.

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
