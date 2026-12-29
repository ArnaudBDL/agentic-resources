# Integrations

## Présentation

Le répertoire `integrations/` contient les ressources permettant
aux systèmes agentiques d'interagir avec des services,
plateformes et applications externes.

Une intégration définit comment accéder à un service,
utiliser ses fonctionnalités et gérer les échanges de données.

Les intégrations doivent être réutilisables et indépendantes
des projets qui les exploitent.

## Organisation

```text
integrations/
├── README.md
├── docker/
├── github/
├── gitlab/
├── jira/
├── mongodb/
├── postgresql/
└── slack/
```

## Définition d'une intégration

Chaque intégration doit préciser :

1. Le service concerné.
2. Les fonctionnalités disponibles.
3. Les méthodes de connexion.
4. Les mécanismes d'authentification.
5. Les permissions nécessaires.
6. Les paramètres de configuration.
7. Les limitations connues.
8. Les mécanismes de gestion des erreurs.
9. Les procédures de validation.

## Principes

Les intégrations doivent :

- Respecter les API et protocoles des services.
- Utiliser les mécanismes d'authentification appropriés.
- Appliquer le principe du moindre privilège.
- Ne jamais stocker de secrets dans le dépôt.
- Gérer les erreurs et indisponibilités.
- Respecter les limites d'utilisation des services.
- Documenter les dépendances et versions compatibles.

## Relations avec les autres ressources

- `tools/` : fournit les opérations techniques.
- `mcp/` : permet d'exposer ou de consommer des intégrations via MCP.
- `skills/` : explique comment utiliser les services.
- `agents/` : sélectionne les intégrations nécessaires.
- `policies/` : encadre les accès et permissions.
- `registry/` : référence les intégrations disponibles.

Une intégration ne doit pas contenir les responsabilités
des agents ni les processus complets des workflows.

## Validation

Avant utilisation :

1. Vérifier la configuration.
2. Vérifier les permissions.
3. Tester la connexion.
4. Vérifier les fonctionnalités nécessaires.
5. Contrôler la gestion des erreurs.

## Principe fondamental

Une intégration fournit un accès contrôlé
à un système externe.

Elle ne définit ni les décisions des agents
ni l'organisation de leurs missions.
