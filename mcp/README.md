# Model Context Protocol

## Présentation

Le répertoire `mcp/` contient les ressources liées
au Model Context Protocol (MCP).

MCP est un protocole permettant aux applications IA
d'accéder à des outils, ressources et fonctionnalités
exposés par des serveurs compatibles.

Ce répertoire regroupe les implémentations et configurations
nécessaires à l'utilisation de MCP.

## Organisation

```text
mcp/
├── README.md
├── clients/
├── configurations/
└── servers/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `clients/` | Implémentations et adaptateurs clients MCP |
| `configurations/` | Paramètres et déclarations de connexions MCP |
| `servers/` | Implémentations de serveurs MCP |

## Serveurs MCP

Les serveurs MCP peuvent exposer :

- Des outils exécutables.
- Des ressources consultables.
- Des prompts réutilisables.

Chaque serveur doit documenter :

1. Ses fonctionnalités.
2. Les transports compatibles.
3. Les méthodes d'authentification.
4. Les permissions nécessaires.
5. Les paramètres de configuration.
6. Les dépendances.
7. Les procédures de démarrage et de validation.

## Clients MCP

Les clients MCP permettent à un environnement compatible
de communiquer avec les serveurs.

Ils doivent gérer :

- L'établissement des connexions.
- La découverte des capacités.
- L'invocation des opérations disponibles.
- Les erreurs de communication.
- Les restrictions d'accès.

## Configurations

Les configurations doivent être réutilisables
et ne doivent contenir aucun secret réel.

Les informations sensibles doivent être fournies
par un mécanisme sécurisé propre à l'environnement.

## Relations avec les autres ressources

- `tools/` : contient les opérations techniques réutilisables.
- `integrations/` : définit les connexions aux services externes.
- `agents/` : utilise les capacités exposées.
- `skills/` : documente les procédures d'utilisation.
- `policies/` : définit les permissions et restrictions.
- `registry/` : référence les ressources MCP disponibles.

## Compatibilité

Les implémentations doivent respecter les spécifications MCP
correspondant aux versions prises en charge.

Ne pas supposer que tous les clients MCP prennent en charge
les mêmes fonctionnalités.

## Principe fondamental

MCP constitue une couche d'interopérabilité
entre les applications IA et les capacités externes.

Il ne remplace ni les agents, ni les skills,
ni les workflows.
