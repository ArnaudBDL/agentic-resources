# Agents

## Présentation

Le répertoire `agents/` contient les définitions des agents IA spécialisés utilisés dans les processus d'ingénierie logicielle.

Chaque agent représente un rôle, possède des responsabilités précises et dispose d'un périmètre d'intervention défini.

Les agents sont conçus pour être :

- **Autonomes** : capables d'analyser, décider, exécuter et vérifier leur travail.
- **Spécialisés** : responsables d'un domaine ou d'une activité.
- **Réutilisables** : utilisables dans plusieurs projets.
- **Indépendants des technologies** : capables de mobiliser différentes compétences techniques.
- **Collaboratifs** : capables de travailler avec d'autres agents.
- **Adaptables** : respectueux des contraintes et conventions propres à chaque projet.

## Organisation

Les agents sont classés par domaine de responsabilité.

```text
agents/
├── analysis/
├── architecture/
├── database/
├── debugging/
├── development/
├── devops/
├── documentation/
├── maintenance/
├── monitoring/
├── planning/
├── review/
├── security/
└── testing/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `analysis/` | Recueil des besoins, cadrage et analyse fonctionnelle |
| `architecture/` | Conception des architectures logicielles et techniques |
| `database/` | Conception, modélisation et évolution des bases de données |
| `debugging/` | Diagnostic et résolution des anomalies |
| `development/` | Initialisation des projets et développement logiciel |
| `devops/` | Infrastructure, automatisation, CI/CD et déploiement |
| `documentation/` | Production et maintenance de la documentation |
| `maintenance/` | Refactoring, migrations et maintenance applicative |
| `monitoring/` | Observabilité, supervision et analyse des performances |
| `planning/` | Planification, organisation et suivi des tâches |
| `review/` | Relecture, contrôle qualité et conformité du code |
| `security/` | Sécurité applicative, analyse des risques et audits |
| `testing/` | Conception, exécution et validation des tests |

## Ressources disponibles

Trois agents sont définis, tous dans `development/` :

| Agent | Mission |
|---|---|
| `development/angular-builder.md` | Construire une application Angular dans l'architecture en six répertoires (`configs`, `core`, `features`, `pages`, `shared`, `shell`) : initialiser le squelette, puis ajouter les domaines métier un par un, chacun comme une feature autonome branchée au routage central |
| `development/project-initializer.md` | Concevoir et exécuter de manière autonome l'initialisation technique d'un projet logiciel, indépendamment des langages et frameworks utilisés |
| `development/resource-bootstrap.md` | Identifier, sélectionner et installer dans un projet les ressources agentiques pertinentes de ce référentiel |

Les douze autres catégories (`analysis/`, `architecture/`,
`database/`, `debugging/`, `devops/`, `documentation/`,
`maintenance/`, `monitoring/`, `planning/`, `review/`, `security/`,
`testing/`) sont vides : c'est un plan à remplir au fil des besoins,
pas un périmètre abandonné. Chaque catégorie accueillera les agents
de son domaine lorsqu'une responsabilité récurrente le justifiera,
éventuellement par transposition d'un agent existant.

## Définition d'un agent

Chaque agent est décrit dans un fichier Markdown.

Exemple :

```text
agents/
└── development/
    ├── angular-builder.md
    ├── project-initializer.md
    └── resource-bootstrap.md
```

Une définition d'agent doit préciser :

1. **Mission** : objectif principal de l'agent.
2. **Responsabilités** : activités qu'il peut prendre en charge.
3. **Autonomie** : décisions qu'il peut prendre sans intervention humaine.
4. **Compétences** : capacités nécessaires à sa mission.
5. **Ressources** : skills, conventions, templates et outils mobilisables.
6. **Procédure** : méthode générale de travail.
7. **Limites** : opérations nécessitant une autorisation ou un arbitrage.
8. **Validation** : contrôles à effectuer avant de terminer.
9. **Résultat attendu** : livrables et critères de réussite.

La définition doit décrire les responsabilités et le comportement
de l'agent sans dupliquer inutilement les instructions des skills.

## Autonomie des agents

Les agents doivent disposer d'une autonomie adaptée à leurs responsabilités.

Ils doivent notamment pouvoir :

- Analyser une demande et son contexte.
- Identifier les informations nécessaires.
- Sélectionner les ressources appropriées.
- Prendre les décisions techniques courantes.
- Exécuter les opérations autorisées.
- Identifier et corriger les erreurs.
- Vérifier les résultats obtenus.
- Documenter les décisions importantes.

Un agent ne doit pas demander systématiquement une validation
pour chaque décision technique courante.

Il doit toutefois solliciter l'utilisateur lorsqu'une décision :

- Modifie une orientation structurante du projet.
- Contredit une convention obligatoire.
- Nécessite des informations indispensables absentes.
- Présente un risque important ou irréversible.
- Dépasse les autorisations disponibles.

L'autonomie d'un agent reste limitée par les permissions
et les capacités de son environnement d'exécution.

## Relations avec les autres ressources

Les agents utilisent les ressources disponibles dans `agentic-resources`.

| Ressource | Utilisation |
|---|---|
| `skills/` | Compétences et procédures techniques |
| `workflows/` | Organisation et enchaînement des opérations |
| `templates/` | Structures et modèles réutilisables |
| `conventions/` | Règles de conception, de nommage et de développement |
| `policies/` | Obligations, restrictions et règles de sécurité |
| `tools/` | Opérations techniques exécutables |
| `schemas/` | Structures et contrats de données |
| `examples/` | Implémentations de référence |
| `registry/` | Découverte et sélection des ressources |

Un agent ne doit pas intégrer directement toutes les connaissances
techniques nécessaires à ses missions.

Il doit privilégier les ressources spécialisées et réutilisables.

## Indépendance technologique

Les agents sont définis principalement par leurs responsabilités,
et non par les langages ou frameworks utilisés.

Par exemple, un agent chargé du développement backend peut
intervenir sur différents environnements :

- Symfony / PHP
- Node.js / Express.js
- Go
- Python

Il sélectionne les skills et conventions correspondant
aux technologies du projet.

Cette approche évite de multiplier les agents possédant
des responsabilités identiques.

Des agents propres à une technologie peuvent néanmoins être créés
lorsqu'une spécialisation réelle le justifie.

## Collaboration entre agents

Plusieurs agents peuvent intervenir sur un même projet.

Chaque agent doit :

- Respecter son périmètre de responsabilité.
- Partager les informations nécessaires à la continuité du travail.
- Éviter les modifications concurrentes non coordonnées.
- Respecter les décisions déjà validées.
- Signaler les dépendances et les blocages.
- Transmettre des résultats vérifiables.

La coordination des agents peut être définie dans `workflows/`
et `orchestration/`.

Un agent peut déléguer une tâche lorsqu'un mécanisme
de délégation est disponible et autorisé.

## Validation des ressources

Les agents doivent appliquer la politique :

`policies/resource-validation.md`

Ils doivent notamment signaler :

- Les ressources manquantes.
- Les instructions contradictoires.
- Les conventions ambiguës.
- Les informations insuffisantes.
- Les ressources incorrectes ou obsolètes.
- Les incompatibilités techniques.

Les agents ne doivent pas modifier automatiquement
les ressources partagées sans autorisation.

## Découverte des agents

Les agents peuvent être référencés dans :

`registry/agents.yaml`

Le registre permet de décrire :

- Leur identifiant.
- Leur nom.
- Leur responsabilité.
- Leurs capacités.
- Leur emplacement.
- Leur disponibilité.

La découverte et l'exécution automatiques nécessitent
un environnement agentique compatible avec ce registre.

## Création et évolution des agents

Lors de la création d'un agent :

1. Identifier une responsabilité clairement définie.
2. Vérifier qu'un agent existant ne couvre pas déjà ce besoin.
3. Définir son périmètre et son autonomie.
4. Identifier les ressources qu'il peut mobiliser.
5. Définir ses règles de validation.
6. Créer sa définition dans le domaine approprié.
7. Ajouter son référencement au registre.
8. Vérifier sa cohérence avec les autres agents.

Les agents doivent évoluer progressivement à partir
des besoins réels et des retours d'utilisation.

Toute modification doit préserver autant que possible
la compatibilité avec les workflows existants.

## Principe fondamental

Un agent n'est pas simplement un ensemble d'instructions
ou un exécutant de commandes.

Il représente une responsabilité autonome au sein
d'un processus d'ingénierie logicielle.

Il doit être capable de comprendre une mission,
de prendre des décisions adaptées, de mobiliser les ressources
nécessaires, d'exécuter son travail et d'en vérifier le résultat.

L'objectif est de déléguer efficacement le travail technique
tout en conservant la maîtrise des décisions structurantes.
