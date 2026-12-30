# Model Context Protocol

Le répertoire `mcp/` contiendra les ressources liées au Model
Context Protocol (MCP), le protocole permettant aux applications IA
d'accéder à des outils, ressources et fonctionnalités exposés par des
serveurs compatibles. Il regroupe les configurations et définitions
propres à MCP ; les intégrations non-MCP vivent dans
`integrations/`, les outils eux-mêmes dans `tools/`.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/mcp.yaml](../registry/mcp.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir :

- `servers/` — définitions de serveurs MCP utilisables.
- `clients/` — configurations côté client.
- `configurations/` — configurations partagées et exemples de
  branchement, sans secret.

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
