# Project Lifecycle Workflow

## Objectif

Coordonner les travaux nécessaires pour faire évoluer un projet logiciel,
depuis l'expression du besoin jusqu'à la livraison et la maintenance.

Ce workflow orchestre les workflows spécialisés. Il ne remplace ni leurs
procédures, ni les responsabilités des agents, skills, conventions ou policies.

## Déclencheurs

- Démarrage d'un nouveau projet.
- Demande de faire évoluer un projet existant.
- Demande de poursuivre ou livrer un projet.
- Reprise d'un projet interrompu, à traiter avec le workflow de reprise.

## Entrées

Selon la demande et le contexte disponibles :

- expression du besoin ou tâche demandée ;
- projet existant et ses instructions ;
- contexte projet, s'il existe ;
- décisions déjà acceptées ;
- tâches et état d'avancement ;
- conventions et policies applicables ;
- critères de réussite ou de livraison.

Une entrée absente ne doit pas être inventée. L'agent identifie si elle est
bloquante ou si le travail peut avancer sans risque.

## Phases

Les phases sont un cadre adaptable, pas une séquence obligatoire.
Le workflow détermine les phases pertinentes selon la demande et l'état du projet.

| Phase | Capacité spécialisée à rechercher | Résultat attendu |
|---|---|---|
| Découverte | `project-discovery` | Contexte du projet compris |
| Cadrage | `requirements-analysis` | Besoins et périmètre clarifiés |
| Conception fonctionnelle | `functional-design` | Fonctionnalités et critères d'acceptation définis |
| Conception technique | `architecture-design` | Architecture de base et décisions techniques documentées |
| Planification | `project-planning` | Travaux, priorités et dépendances établis |
| Initialisation | `project-initialization` | Structure et environnement préparés |
| Développement | `feature-development` | Fonctionnalités implémentées |
| Validation | `quality-validation` | Résultats des contrôles disponibles |
| Documentation | `project-documentation` | Documentation requise actualisée |
| Livraison | `release-preparation` | Livrable préparé selon les critères du projet |
| Maintenance | `project-maintenance` | Évolutions ou correctifs pris en charge |

Les noms de capacités servent à découvrir les workflows spécialisés dans le
registre. Ils ne garantissent pas qu'un workflow offrant cette capacité existe.

## Orchestration

Pour chaque phase pertinente :

1. Identifier la capacité spécialisée requise.
2. Rechercher un workflow compatible avec le projet et ses technologies.
3. Vérifier que le workflow est disponible et sélectionnable.
4. Lui transmettre le contexte utile, les décisions acceptées, les contraintes,
   les dépendances et le résultat attendu.
5. Laisser le workflow spécialisé exécuter sa procédure et ses validations.
6. Vérifier que son résultat permet de satisfaire les conditions de sortie
   de la phase.
7. Actualiser l'état du projet selon les mécanismes disponibles.
8. Déterminer la prochaine phase pertinente, qui peut être une phase antérieure
   si le travail est itératif.

Le workflow principal ne doit pas recopier les étapes internes des workflows
spécialisés. Il assure la coordination et le passage de contexte entre eux.

## Architecture de base

Lorsqu'un projet nécessite une conception technique, la phase
`Conception technique` doit mobiliser un workflow spécialisé offrant
la capacité `architecture-design`.

Le workflow spécialisé est responsable de produire une architecture adaptée
au besoin et au contexte. Selon le projet, ses livrables peuvent inclure :

- les composants ou couches principaux et leurs responsabilités ;
- les frontières et dépendances entre composants ;
- les flux de données et intégrations structurantes ;
- les choix technologiques nécessaires ;
- les décisions d'architecture, leurs options et leurs conséquences.

Les décisions structurantes suivent la policy human-in-the-loop et le contrat
des décisions. Le présent workflow ne choisit pas lui-même l'architecture.

## Ressource spécialisée indisponible

Si aucun workflow spécialisé compatible et sélectionnable n'est trouvé :

1. Ne pas prétendre que la phase a été exécutée.
2. Ne pas recopier sa procédure dans le workflow principal.
3. Identifier la capacité et la ressource manquantes.
4. Signaler si cela bloque le résultat demandé.
5. Poursuivre uniquement les phases indépendantes qui restent utiles et sûres.

## Décisions et validations humaines

Les décisions autonomes, confirmations, arbitrages et opérations interdites
sont régis par la policy human-in-the-loop et les policies applicables.

Le workflow principal transmet les validations nécessaires au workflow
spécialisé et attend le résultat requis avant de poursuivre les phases
qui en dépendent.

## Erreurs et blocages

Lorsqu'une phase échoue ou est bloquée :

- identifier la phase et le résultat manquant ;
- préserver les résultats déjà acceptés ;
- suspendre les phases qui dépendent du blocage ;
- poursuivre les travaux indépendants s'ils restent sûrs ;
- rendre le blocage visible et identifier l'action requise pour le résoudre ;
- reprendre à partir de la prochaine opération non accomplie.

Une opération terminée ne doit pas être rejouée sans raison vérifiée.

## Conditions de réussite

Le workflow est terminé lorsque :

- les phases nécessaires à la demande ont des résultats vérifiables ;
- les critères de réussite applicables sont satisfaits ;
- les validations obligatoires sont obtenues ;
- les blocages restants sont signalés ;
- l'état final et la suite éventuelle du travail sont communiqués.

Une livraison ou un déploiement n'est effectué que si les permissions
et validations applicables le permettent.