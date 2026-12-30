# Model Context Protocol

Le répertoire `mcp/` contient les ressources liées au Model
Context Protocol (MCP), le protocole permettant aux applications IA
d'accéder à des outils, ressources et fonctionnalités exposés par des
serveurs compatibles. Il regroupe les configurations et définitions
propres à MCP ; les intégrations non-MCP vivent dans
`integrations/`, les outils eux-mêmes dans `tools/`.

## État actuel

2 ressources au catalogue [registry/mcp.yaml](../registry/mcp.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `configurations/` — configurations partagées et exemples de
  branchement, sans secret : rempli (1).
- `servers/` — définitions de serveurs MCP utilisables : rempli (1).
- `clients/` — configurations côté client : encore vide.

## Format d'une ressource

Chaque ressource MCP précisera :

1. **Objet** : serveur, client ou configuration, et le besoin couvert.
2. **Capacités exposées** : outils, ressources et fonctionnalités
   accessibles via le protocole.
3. **Configuration** : paramètres nécessaires et où les secrets se
   configurent (jamais leur valeur).
4. **Permissions** : périmètre d'accès accordé et limites.
5. **Compatibilité** : versions du protocole et des clients visées.
6. **Validation** : comment vérifier que le branchement fonctionne.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/mcp.yaml](../registry/mcp.yaml).

## Principe fondamental

MCP constitue une couche d'interopérabilité entre les applications
IA et les capacités externes ; il ne remplace ni les agents, ni les
skills, ni les workflows.
