# Project Resume Workflow

## Objectif

Reprendre un projet interrompu à partir des informations disponibles
et du dernier état vérifiable.

Ce workflow applique la convention
`conventions/general/session-resume.md`.

## Déclencheur

Une demande de reprise ou la poursuite d'un travail interrompu.

## Entrées

Selon leur disponibilité :

- la demande actuelle ;
- le contexte du projet ;
- le checkpoint ;
- les décisions validées ;
- les tâches et leur état ;
- les conventions et policies applicables ;
- l'état du dépôt et des livrables ;
- les informations conservées par l'environnement.

L'absence d'une entrée n'interdit pas systématiquement la reprise.
Son impact doit être évalué avant de poursuivre.

## Procédure

1. Identifier le projet et la demande actuelle.
2. Charger les instructions et le contexte disponibles.
3. Vérifier la structure du contexte si le contrat et un validateur
   compatible sont disponibles.
4. Charger le checkpoint, s'il existe et s'il est accessible.
5. Identifier les décisions applicables et les validations en attente.
6. Retrouver les tâches terminées, en cours, prévues et bloquées.
7. Comparer les informations persistées à l'état actuel du projet.
8. Vérifier les résultats des opérations terminées ou interrompues
   lorsque cela est nécessaire à la reprise.
9. Identifier les ressources manquantes et les blocages.
10. Déterminer la prochaine action pertinente et autorisée.
11. Solliciter l'utilisateur si une information, une confirmation ou
    un arbitrage indispensable manque.
12. Reprendre le travail ou suspendre les opérations concernées.
13. Actualiser le support de reprise prévu par le projet si nécessaire
    et si la modification est autorisée.

## Conditions de reprise

La reprise peut continuer lorsque :

- le projet et la demande sont identifiés ;
- les informations indispensables à l'action sont suffisamment fiables ;
- les décisions et règles applicables sont connues ;
- les permissions et validations nécessaires sont disponibles ;
- la prochaine action ne rejoue pas inutilement une opération accomplie.

Si une condition n'est pas satisfaite, les opérations concernées restent
suspendues. Les travaux indépendants peuvent continuer s'ils sont sûrs
et autorisés.

## Sorties

- État vérifié du projet et du travail en cours.
- Informations incertaines ou manquantes.
- Blocages et validations en attente.
- Prochaine action autorisée.
- État de reprise actualisé lorsque nécessaire et possible.

Le workflow ne doit pas déclarer une vérification réussie si elle n'a
pas été effectuée.