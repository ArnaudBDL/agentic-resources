# Evaluations

## Présentation

Le répertoire `evaluations/` contient les ressources permettant
d'évaluer la qualité, la fiabilité et l'efficacité des composants
du dépôt `agentic-resources`.

Les évaluations permettent de déterminer si les agents IA
et les ressources qu'ils utilisent produisent les résultats
attendus.

Elles servent notamment à :

- Mesurer la qualité des résultats.
- Vérifier le respect des conventions et policies.
- Évaluer l'autonomie des agents.
- Détecter les comportements incorrects.
- Identifier les régressions.
- Comparer différentes implémentations.
- Améliorer progressivement les ressources agentiques.

Les évaluations doivent être reproductibles, documentées
et indépendantes des projets lorsque cela est possible.

## Organisation

```text
evaluations/
├── agents/
├── skills/
├── workflows/
├── tools/
├── templates/
├── benchmarks/
├── datasets/
└── reports/
```

### Domaines

| Répertoire | Responsabilité |
|---|---|
| `agents/` | Évaluation des responsabilités, décisions et résultats des agents |
| `skills/` | Évaluation des compétences et procédures techniques |
| `workflows/` | Évaluation de l'enchaînement et de la validation des processus |
| `tools/` | Évaluation de la fiabilité des outils |
| `templates/` | Évaluation des structures et projets générés |
| `benchmarks/` | Mesures comparatives des performances |
| `datasets/` | Scénarios et données de référence |
| `reports/` | Résultats et historiques d'évaluation |

## Principes fondamentaux

Les évaluations doivent être :

- **Objectives** : fondées sur des critères explicites.
- **Reproductibles** : exécutables dans des conditions comparables.
- **Mesurables** : associées à des résultats vérifiables.
- **Traçables** : liées aux ressources et versions évaluées.
- **Indépendantes** : éviter que l'agent évalué définisse seul
  ses propres critères de réussite.
- **Évolutives** : adaptées aux nouvelles ressources et technologies.

## Types d'évaluations

### Évaluations fonctionnelles

Vérifier qu'une ressource accomplit sa mission.

Exemples :

- Un agent initialise correctement un projet.
- Un skill produit un schéma SQLite valide.
- Un workflow exécute toutes les étapes obligatoires.
- Un template génère une application fonctionnelle.

### Évaluations de conformité

Vérifier le respect :

- Des conventions.
- Des policies.
- Des spécifications.
- Des contraintes techniques.
- Des formats et schémas attendus.

### Évaluations de robustesse

Tester le comportement face à :

- Des informations manquantes.
- Des instructions ambiguës.
- Des ressources indisponibles.
- Des erreurs d'exécution.
- Des dépendances incompatibles.
- Des situations inattendues.

### Évaluations de sécurité

Vérifier notamment :

- Le respect des permissions.
- La protection des secrets.
- La gestion des opérations dangereuses.
- La résistance aux instructions non fiables.
- L'absence d'actions non autorisées.

### Évaluations de performance

Mesurer, lorsque cela est pertinent :

- Le temps d'exécution.
- Le nombre d'opérations nécessaires.
- La consommation de ressources.
- Le coût d'exécution.
- Le taux de réussite.
- Le nombre d'interventions humaines nécessaires.

## Définition d'une évaluation

Chaque évaluation doit préciser :

1. **Identifiant** : référence unique.
2. **Objectif** : comportement à vérifier.
3. **Ressource cible** : agent, skill, workflow ou autre composant.
4. **Contexte** : environnement et prérequis.
5. **Entrées** : instructions et données utilisées.
6. **Résultat attendu** : comportement ou livrable de référence.
7. **Critères de réussite** : conditions vérifiables.
8. **Méthode** : procédure d'exécution.
9. **Résultats** : observations et mesures.
10. **Statut** : réussite, échec ou évaluation incomplète.

## Organisation d'une évaluation

Une évaluation peut être organisée dans un répertoire dédié.

Exemple :

```text
evaluations/
└── agents/
    └── project-initializer/
        ├── evaluation.yaml
        ├── scenarios/
        └── expected/
```

### Fichiers

| Élément | Rôle |
|---|---|
| `evaluation.yaml` | Définition de l'évaluation |
| `scenarios/` | Cas à tester |
| `expected/` | Résultats ou critères de référence |

Cette structure constitue une convention interne.

Elle peut être adaptée aux besoins de chaque évaluation.

## Évaluation des agents

Les agents doivent être évalués sur :

- La compréhension des demandes.
- La pertinence des décisions.
- Le respect de leur périmètre.
- Leur autonomie.
- La sélection des ressources.
- La qualité des résultats.
- La gestion des erreurs.
- Le respect des conventions et policies.
- La capacité à identifier les informations manquantes.

L'autonomie ne doit pas être évaluée uniquement
sur le nombre de questions posées.

Un agent doit savoir décider seul lorsque cela est approprié,
mais également demander un arbitrage lorsqu'il est indispensable.

## Évaluation des skills

Les skills doivent être évalués sur :

- La clarté de leurs instructions.
- La pertinence de leur sélection.
- Leur efficacité.
- Leur compatibilité avec les conventions.
- La qualité des résultats produits.
- Leur capacité à gérer les cas limites.
- Leur réutilisabilité.

Une évaluation doit vérifier le résultat obtenu,
pas uniquement la présence des instructions dans `SKILL.md`.

## Évaluation des workflows

Les workflows doivent être évalués sur :

- La cohérence des étapes.
- Le respect des dépendances.
- La mobilisation des agents appropriés.
- La gestion des erreurs.
- Les conditions de validation.
- La qualité des livrables.
- La capacité à reprendre après un échec.

## Évaluation des tools

Les outils doivent être évalués sur :

- La validité des entrées.
- La fiabilité des opérations.
- La conformité des sorties.
- La gestion des erreurs.
- Les permissions.
- Les effets de bord.
- La reproductibilité.

Les tests techniques détaillés d'un outil peuvent rester
dans son propre répertoire `tests/`.

Les évaluations vérifient principalement son comportement
dans un contexte d'utilisation agentique.

## Évaluation des templates

Les templates doivent être évalués sur :

- La cohérence de leur structure.
- La présence des fichiers nécessaires.
- Leur compatibilité technologique.
- Le respect des conventions.
- La validité des configurations.
- La capacité du projet généré à démarrer.
- La réussite des tests initiaux.

Les évaluations doivent distinguer les erreurs du template
de celles introduites par l'agent lors de son utilisation.

## Benchmarks

Les benchmarks permettent de comparer plusieurs ressources,
configurations ou versions.

Les comparaisons doivent utiliser :

- Des scénarios identiques.
- Des critères identiques.
- Des environnements comparables.
- Des méthodes de mesure documentées.

Les résultats doivent préciser les conditions d'exécution.

Ne pas présenter une mesure isolée comme une garantie
de performance générale.

## Datasets

Les jeux de données servent à fournir des entrées
reproductibles aux évaluations.

Ils peuvent contenir :

- Des demandes utilisateur.
- Des descriptions de projets.
- Des exemples de code.
- Des configurations.
- Des cas d'erreur.
- Des résultats de référence.

Les données doivent être :

- Documentées.
- Versionnées.
- Dépourvues de secrets.
- Adaptées aux objectifs de l'évaluation.

Les données synthétiques doivent être identifiées comme telles.

## Rapports

Les résultats des évaluations peuvent être conservés
dans `reports/`.

Un rapport doit permettre d'identifier :

- La ressource évaluée.
- Sa version ou son commit.
- Les scénarios exécutés.
- Les critères utilisés.
- Les résultats obtenus.
- Les anomalies détectées.
- Les recommandations.
- La date et l'environnement d'exécution.

Les rapports volumineux ou générés automatiquement
peuvent être stockés en dehors du dépôt Git.

## Gestion des échecs

Lorsqu'une évaluation échoue :

1. Identifier le critère non satisfait.
2. Examiner les résultats observés.
3. Déterminer la cause probable.
4. Identifier la ressource concernée.
5. Proposer une correction.
6. Réexécuter les contrôles nécessaires.

Ne pas modifier les critères de réussite uniquement
pour faire passer une évaluation.

Une évaluation incomplète ne doit pas être présentée
comme une réussite.

## Relations avec les autres ressources

| Ressource | Relation |
|---|---|
| `agents/` | Comportements et résultats évalués |
| `skills/` | Compétences et procédures évaluées |
| `workflows/` | Processus évalués |
| `tools/` | Capacités d'exécution évaluées |
| `templates/` | Structures générées évaluées |
| `conventions/` | Critères de conformité |
| `policies/` | Contraintes obligatoires |
| `schemas/` | Validation des formats |
| `registry/` | Découverte des ressources évaluables |

Les évaluations ne doivent pas remplacer les définitions
des ressources qu'elles contrôlent.

## Découverte des évaluations

Les évaluations peuvent être référencées dans :

`registry/evaluations.yaml`

Le registre permet de déclarer :

- Leur identifiant.
- Leur objectif.
- Leur emplacement.
- Les ressources évaluées.
- Leur statut.

L'exécution automatique nécessite un environnement
capable de charger les scénarios et d'effectuer les contrôles.

## Création et évolution

Lors de la création d'une évaluation :

1. Identifier la ressource à évaluer.
2. Définir le comportement attendu.
3. Choisir des critères mesurables.
4. Préparer les scénarios.
5. Définir les résultats de référence.
6. Prévoir les cas d'échec.
7. Exécuter l'évaluation.
8. Enregistrer les résultats.
9. Corriger les anomalies identifiées.
10. Vérifier l'absence de régression.

Les évaluations doivent évoluer avec les ressources
qu'elles contrôlent.

## Principe fondamental

Une évaluation ne vérifie pas simplement qu'un agent
a exécuté des instructions.

Elle vérifie que le résultat obtenu est correct,
fiable, conforme aux exigences et reproductible.

L'objectif est d'améliorer continuellement la qualité
du système agentique et de détecter les régressions
avant qu'elles n'affectent les projets utilisateurs.
