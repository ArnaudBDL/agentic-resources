# Schemas

## Présentation

Le répertoire `schemas/` contient les schémas
définissant les structures et contrats de données
utilisés par les ressources agentiques.

Les schémas permettent de valider les informations
échangées, stockées ou produites par les composants
de `agentic-resources`.

Ils contribuent à garantir la cohérence,
l'interopérabilité et la fiabilité du système.

## Organisation

```text
schemas/
├── README.md
├── agents/
├── checkpoints/
├── decisions/
├── projects/
├── registry/
├── skills/
├── tasks/
└── workflows/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `agents/` | Validation des métadonnées et définitions structurées des agents |
| `checkpoints/` | État d'exécution d'un projet : étape courante d'un workflow, étapes terminées et informations nécessaires à la reprise |
| `decisions/` | Contrats des décisions de projet et d'architecture |
| `projects/` | Contexte minimal d'un projet : identification, technologies, gouvernance, ressources et avancement |
| `registry/` | Validation des catalogues du registre |
| `skills/` | Validation des métadonnées des skills |
| `tasks/` | Structure des tâches et résultats |
| `workflows/` | Validation des définitions de workflows |

## Ressources disponibles

Trois schémas sont définis :

| Schéma | Objet |
|---|---|
| `checkpoints/checkpoint.schema.json` | Checkpoint d'exécution d'un projet : projet, workflow, statut, étape courante et étapes terminées, pour reprendre le travail sans le rejouer |
| `decisions/decision.schema.json` | Enregistrement d'une décision de projet ou d'architecture : contexte, décision, justification, mode de décision et statut |
| `projects/context.schema.json` | Contexte d'un projet : informations minimales pour comprendre et reprendre le projet (voir aussi `projects/README.md`) |

Les catégories `agents/`, `registry/`, `skills/`, `tasks/` et
`workflows/` sont vides : c'est un plan à remplir au fil des
besoins, pas un périmètre abandonné. Elles accueilleront les
schémas de validation de leur domaine lorsqu'ils seront formalisés.

## Formats

Privilégier JSON Schema pour les structures
de données JSON et les documents YAML compatibles.

Les schémas doivent utiliser une version
explicitement déclarée du standard.

D'autres formats peuvent être utilisés
lorsqu'ils sont adaptés à un protocole particulier.

## Définition d'un schéma

Chaque schéma doit préciser :

1. Son identifiant.
2. Sa version.
3. Son objectif.
4. Les propriétés disponibles.
5. Les types de données.
6. Les champs obligatoires.
7. Les contraintes de validation.
8. Les éventuelles références vers d'autres schémas.

## Principes

Les schémas doivent être :

- Explicites.
- Cohérents.
- Réutilisables.
- Versionnés.
- Validables automatiquement.
- Compatibles avec les formats concernés.

Éviter de dupliquer inutilement les définitions.

## Validation

Les contrôles doivent notamment vérifier :

- Les champs obligatoires.
- Les types de données.
- Les valeurs autorisées.
- Les formats.
- Les contraintes.
- Les références.
- La compatibilité des versions.

Un schéma invalide ne doit pas être utilisé
comme référence de validation.

## Relations avec les autres ressources

- `registry/` : contient les données à indexer et valider ; `registry/schemas.yaml` référence les schémas disponibles pour la découverte.
- `agents/` : utilise les contrats de données.
- `decisions/` : définit la structure des décisions enregistrées et utilisées par les agents.
- `skills/` : respecte les formats applicables.
- `workflows/` : organise les échanges structurés.
- `tools/` : peut valider les entrées et sorties.
- `evaluations/` : vérifie la conformité des résultats.

## Évolution

Les modifications incompatibles doivent être identifiées
et documentées.

Les ressources dépendantes doivent être vérifiées
lorsqu'un schéma évolue.

Les versions précédentes peuvent être conservées
lorsqu'elles restent nécessaires à la compatibilité.

## Principe fondamental

Un schéma définit la structure et les contraintes
des données utilisées par le système agentique.

Il ne définit ni les décisions des agents,
ni les procédures des skills,
ni l'enchaînement des workflows.
