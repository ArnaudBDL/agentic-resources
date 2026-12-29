# Prompts

## Présentation

Le répertoire `prompts/` contient les instructions
et modèles de prompts réutilisables par les agents IA.

Les prompts permettent de formuler des demandes,
de structurer des interactions et de guider
certaines opérations spécifiques.

Ils doivent rester indépendants des projets
lorsque cela est possible.

## Organisation

```text
prompts/
├── README.md
├── system/
├── tasks/
└── templates/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `system/` | Instructions générales destinées aux environnements compatibles |
| `tasks/` | Prompts spécialisés pour des tâches précises |
| `templates/` | Modèles de prompts paramétrables |

## Définition d'un prompt

Chaque prompt doit préciser :

1. Son objectif.
2. Son contexte d'utilisation.
3. Les informations nécessaires.
4. Les variables éventuelles.
5. Les instructions.
6. Le format de réponse attendu.
7. Les contraintes applicables.

## Prompts système

Les prompts système définissent des instructions générales
pour les environnements qui permettent leur configuration.

Ils peuvent notamment préciser :

- Le comportement attendu.
- Les principes de communication.
- Les exigences de fiabilité.
- Les règles de sélection des ressources.

Leur niveau de priorité dépend de l'environnement
dans lequel ils sont effectivement chargés.

## Prompts de tâches

Les prompts de tâches servent à formuler
des opérations réutilisables.

Exemples :

- Analyser un projet existant.
- Examiner une modification.
- Identifier des anomalies.
- Préparer une documentation.

Ils ne doivent pas remplacer les procédures détaillées
des skills ou des workflows.

## Templates de prompts

Les templates permettent de construire des instructions
à partir de paramètres.

Les variables doivent être :

- Explicitement identifiées.
- Documentées.
- Validées avant utilisation.
- Remplacées par des données adaptées au contexte.

## Relations avec les autres ressources

- `agents/` : utilise les prompts selon ses responsabilités.
- `skills/` : définit les procédures techniques.
- `workflows/` : organise les étapes.
- `templates/` : fournit les modèles de livrables.
- `schemas/` : valide les formats structurés.
- `policies/` : encadre les instructions autorisées.

## Validation

Avant utilisation :

1. Vérifier la clarté des instructions.
2. Vérifier les variables nécessaires.
3. Vérifier les contradictions éventuelles.
4. Contrôler le format de sortie.
5. Vérifier le respect des policies.

## Principe fondamental

Un prompt constitue une instruction réutilisable.

Il ne remplace ni la responsabilité d'un agent,
ni les compétences d'un skill,
ni l'organisation d'un workflow.
