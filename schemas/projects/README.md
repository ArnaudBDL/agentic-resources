# Project Context Schema

Le schéma `context.schema.json` décrit les informations minimales nécessaires
pour qu'un agent puisse comprendre et reprendre un projet.

Il ne contient pas les données réelles du projet.

## Responsabilités

Le contexte projet doit permettre de :

- identifier le projet ;
- connaître ses technologies ;
- découvrir sa documentation ;
- charger les conventions et policies applicables ;
- connaître l'avancement ;
- retrouver le checkpoint ;
- identifier les prochaines actions.

Les informations détaillées doivent rester dans :

- `docs/` pour les spécifications ;
- `docs/adr/` pour les décisions ;
- le système de suivi pour les tâches ;
- un stockage sécurisé pour les secrets ;
- `.ai/checkpoint.yaml` pour l'état d'exécution.

## Emplacement

Dans chaque projet :

```text
project.context.yaml
```

Dans ce dépôt :

```text
schemas/projects/context.schema.json
```

## Règles

- Aucun secret ne doit être stocké dans le contexte.
- Les chemins doivent être relatifs à la racine du projet.
- Les références doivent pointer vers des ressources existantes.
- Les champs inconnus doivent être omis ou explicitement marqués comme incomplets.
- Le contexte ne doit pas dupliquer les spécifications détaillées.


Deux contrats : `project-profile.schema.json` décrit le profil
technique du projet (`.ai/stack.yml` : stacks, versions épinglées,
réponses aux questions d'initialisation) ; `context.schema.json`
décrit le contexte de reprise (avancement, checkpoint, prochaines
actions). Les décisions vivent dans `docs/adr/` (MADR).
