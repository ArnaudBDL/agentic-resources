# Workflows

## Présentation

Le répertoire `workflows/` contient les définitions des processus
de travail utilisés par les agents IA.

Un workflow décrit l'enchaînement des opérations nécessaires
à la réalisation d'un objectif.

Il définit notamment :

- Les étapes du processus.
- Les responsabilités mobilisées.
- Les conditions d'entrée.
- Les résultats attendus.
- Les dépendances entre étapes.
- Les points de validation.
- Les conditions de réussite et d'échec.

Les workflows sont conçus pour être réutilisables
dans différents projets et environnements technologiques.

## Organisation

Les workflows sont classés par domaine fonctionnel.

```text
workflows/
├── analysis/
├── architecture/
├── debugging/
├── development/
├── devops/
├── documentation/
├── maintenance/
├── release/
├── review/
└── testing/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `analysis/` | Découverte des projets, recueil et analyse des besoins |
| `architecture/` | Conception fonctionnelle, technique et des données |
| `debugging/` | Diagnostic et résolution des anomalies |
| `development/` | Initialisation, développement et évolution des fonctionnalités |
| `devops/` | Préparation des environnements, automatisation et déploiement |
| `documentation/` | Création et mise à jour de la documentation |
| `maintenance/` | Refactoring, migrations et mises à jour |
| `release/` | Préparation, validation et livraison des versions |
| `review/` | Revue de code, contrôle qualité et sécurité |
| `testing/` | Organisation et exécution des campagnes de tests |

## Ressources disponibles

Trois workflows sont définis :

| Workflow | Objet |
|---|---|
| `development/project-lifecycle.md` | Coordonner les travaux d'un projet, de l'expression du besoin jusqu'à la livraison et la maintenance, en orchestrant les workflows spécialisés |
| `devops/github-actions-initialization.md` | Initialiser ou étendre la configuration GitHub Actions d'un projet, en s'appuyant sur le skill de mise en place des workflows GitHub Actions |
| `maintenance/project-resume.md` | Reprendre un projet interrompu à partir des informations disponibles et du dernier état vérifiable, selon la convention de reprise de session |

Les catégories `analysis/`, `architecture/`, `debugging/`,
`documentation/`, `release/`, `review/` et `testing/` sont vides :
c'est un plan à remplir au fil des besoins, pas un périmètre
abandonné. Elles accueilleront les workflows de leur domaine
lorsqu'un processus récurrent le justifiera.

## Définition d'un workflow

Chaque workflow doit représenter un processus clairement identifié.

Il doit préciser :

1. **Identifiant** : nom unique du workflow.
2. **Objectif** : résultat recherché.
3. **Déclencheur** : événement ou demande initiant le processus.
4. **Entrées** : informations nécessaires.
5. **Étapes** : opérations à réaliser.
6. **Responsabilités** : agents ou rôles mobilisés.
7. **Dépendances** : conditions nécessaires à certaines étapes.
8. **Validations** : contrôles et critères de réussite.
9. **Gestion des erreurs** : comportement en cas d'échec.
10. **Sorties** : résultats et livrables attendus.

## Autonomie des agents

Les workflows définissent le cadre d'exécution,
mais ne doivent pas transformer les agents en simples exécutants.

Les agents doivent conserver leur capacité à :

- Analyser le contexte.
- Sélectionner les ressources adaptées.
- Prendre les décisions techniques courantes.
- Adapter les opérations aux contraintes du projet.
- Identifier et résoudre les problèmes.
- Proposer des améliorations.

Un workflow peut imposer des étapes ou validations obligatoires,
sans définir chaque détail de leur implémentation.

## Relations avec les autres ressources

Les workflows peuvent mobiliser :

| Ressource | Rôle |
|---|---|
| `agents/` | Agents responsables des opérations |
| `skills/` | Compétences nécessaires aux tâches |
| `templates/` | Modèles et structures réutilisables |
| `conventions/` | Règles de conception et de développement |
| `policies/` | Obligations et restrictions |
| `tools/` | Opérations techniques exécutables |
| `schemas/` | Validation des données et contrats |
| `examples/` | Implémentations de référence |
| `registry/` | Découverte des ressources disponibles |

Les workflows doivent référencer les ressources existantes
plutôt que dupliquer leurs instructions.

## Indépendance technologique

Les workflows doivent être indépendants des technologies
lorsque leur objectif le permet.

Par exemple, un workflow d'initialisation de projet
peut être utilisé pour :

- Node.js
- Symfony
- Angular
- Go
- Python

Les particularités techniques sont prises en charge
par les agents, skills, templates et conventions sélectionnés.

Des workflows spécialisés peuvent être créés lorsque
les différences techniques le justifient.

## Gestion des erreurs

Un workflow doit prévoir le comportement à adopter
lorsqu'une étape échoue.

Il doit notamment permettre :

- L'identification de l'étape concernée.
- La qualification de l'erreur.
- La recherche d'une correction.
- La reprise lorsque cela est possible.
- L'interruption des opérations dangereuses.
- Le signalement des blocages persistants.

Les agents ne doivent pas masquer les erreurs
pour permettre artificiellement la fin d'un workflow.

## Validation

Chaque workflow doit définir des critères permettant
de déterminer si son objectif est atteint.

Les validations peuvent porter sur :

- La conformité aux spécifications.
- Le respect des conventions.
- La réussite des tests.
- La qualité des livrables.
- La sécurité des opérations.
- La cohérence des résultats.

Un workflow ne doit pas être considéré comme terminé
si ses critères obligatoires ne sont pas satisfaits.

## Découverte des workflows

Les workflows peuvent être référencés dans :

`registry/workflows.yaml`

Le registre permet de déclarer :

- Leur identifiant.
- Leur description.
- Leur emplacement.
- Leurs capacités.
- Leurs dépendances.
- Leur statut.

La découverte et l'exécution automatiques nécessitent
un environnement agentique capable d'exploiter ces informations.

## Création et évolution

Lors de la création d'un workflow :

1. Identifier un processus réutilisable.
2. Vérifier qu'aucun workflow existant ne couvre déjà ce besoin.
3. Définir ses entrées et sorties.
4. Identifier les étapes et responsabilités.
5. Définir les validations obligatoires.
6. Prévoir la gestion des erreurs.
7. Créer le fichier dans le domaine approprié.
8. Ajouter son référencement au registre.
9. Vérifier sa cohérence avec les autres ressources.

Les workflows doivent évoluer progressivement
à partir des besoins réels et des retours d'utilisation.

## Principe fondamental

Un workflow définit comment organiser et contrôler
un processus de travail.

Il coordonne les responsabilités et les étapes
sans dupliquer les compétences techniques des skills
ni supprimer l'autonomie des agents.

Son objectif est de garantir une exécution cohérente,
reproductible et vérifiable des processus agentiques.
