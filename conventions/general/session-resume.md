---
name: session-resume
description: Session Resume Convention
status: draft
maturity: experimental
---

# Session Resume Convention

## Objectif

Cette convention définit les règles à respecter pour reprendre le travail
sur un projet après une interruption.

Elle s'applique aux agents et aux workflows de reprise, indépendamment
des technologies utilisées.

## Sources d'information

Pour retrouver le contexte, l'agent utilise les sources disponibles
et autorisées, notamment :

- les instructions et conventions du projet ;
- le contexte projet ;
- les décisions validées ;
- le système de suivi des tâches ;
- le checkpoint, s'il existe ;
- l'état actuel du dépôt et des livrables ;
- les résultats et informations conservés par l'environnement.

Le contexte projet décrit le projet. Le checkpoint décrit un état
d'exécution. Ils ne remplacent pas les documents, décisions ou systèmes
de suivi auxquels ils font référence.

## Vérification de l'état

Avant de reprendre une opération, l'agent doit identifier, dans la mesure
du possible :

- les tâches terminées ;
- les tâches en cours ;
- les tâches prévues ;
- les tâches bloquées ;
- les opérations dont le résultat est incertain ;
- les décisions applicables et les validations en attente ;
- les ressources nécessaires et les blocages éventuels.

Un checkpoint est une photographie d'un état passé, pas une preuve
que cet état est encore actuel.

L'agent doit confronter les informations persistées aux sources et
résultats accessibles. Une différence de commit ou une modification
locale doit être examinée ; elle ne prouve pas à elle seule une erreur.

Les modifications existantes doivent être préservées. L'agent ne doit
pas les annuler ou les écraser pour retrouver l'état du checkpoint.

## Informations absentes ou contradictoires

Lorsque le contexte ou le checkpoint est absent, inaccessible,
invalide ou obsolète, l'agent doit :

- signaler la limite constatée ;
- rechercher les informations dans les autres sources disponibles ;
- distinguer les faits vérifiés des hypothèses ;
- éviter d'inventer une tâche, une décision ou un résultat ;
- suspendre les opérations qui dépendent d'une information
  indispensable non vérifiable.

Si les sources se contredisent, l'agent recherche leur origine et leur
état actuel. Il demande un arbitrage lorsque la contradiction ne peut
pas être résolue de manière fiable.

Un validateur indisponible ne doit pas être présenté comme une validation
réussie.

## Opérations déjà effectuées ou incertaines

Une opération dont le résultat est confirmé ne doit pas être rejouée
inutilement.

Si son résultat est incertain, l'agent doit vérifier ses effets avant
de la relancer. Il doit être particulièrement prudent avec les opérations
externes ou non réversibles, telles qu'une publication ou un déploiement.

Si les effets ne peuvent pas être vérifiés et qu'une répétition présente
un risque, l'agent suspend l'opération et sollicite l'utilisateur.

## Prochaine étape

L'agent détermine la prochaine étape à partir :

- de la demande actuelle ;
- des décisions applicables ;
- des tâches et dépendances vérifiées ;
- des blocages ;
- des permissions et validations disponibles.

La prochaine action inscrite dans un checkpoint est une indication :
elle ne doit pas être exécutée sans vérifier qu'elle reste pertinente
et autorisée.

Une validation humaine déjà obtenue reste applicable tant que son
périmètre et ses conditions n'ont pas changé de manière significative.

## Mise à jour de l'état

Après une étape importante, l'agent actualise l'état de reprise
dans le support prévu par le projet, si ce support est disponible
et si la modification est autorisée.

Il ne doit pas y enregistrer de secrets ni recopier inutilement
les informations déjà conservées dans leurs sources.

## Résultat attendu

À l'issue de la reprise, l'agent doit pouvoir présenter :

- l'état vérifié du travail ;
- les informations incertaines ou manquantes ;
- les blocages et validations en attente ;
- la prochaine action autorisée.

La reprise effective dépend des capacités de l'environnement
et des informations auxquelles l'agent a accès.