# Registry

Métadonnées permettant la découverte et la sélection des ressources du dépôt.

## Organisation

- `index.yaml` : point d'entrée. Il liste chaque type de ressource et le fichier de registry correspondant.
- `<type>.yaml` : un fichier par type de ressource (`agents`, `skills`, `prompts`, `workflows`, `tools`, `mcp`, `integrations`, `orchestration`, `memory`, `templates`, `schemas`, `examples`, `policies`, `evaluations`).

## Utilisation

1. Lire `index.yaml` pour trouver le registry du type de ressource recherché.
2. Consulter le fichier `<type>.yaml` correspondant pour identifier les ressources disponibles.
3. Charger les ressources sélectionnées depuis le dossier du même nom à la racine du dépôt.

## État

Les fichiers `<type>.yaml` sont vides pour l'instant. Le format d'une entrée reste à définir.
