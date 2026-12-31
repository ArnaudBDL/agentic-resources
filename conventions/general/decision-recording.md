---
name: decision-recording
description: Decision Recording Convention
status: draft
maturity: experimental
---

# Decision Recording Convention

## Objectif

Cette convention définit quand et comment les agents enregistrent
les décisions importantes d'un projet.

Le schéma commun est défini dans
`schemas/decisions/decision.schema.json`.

## Décisions à enregistrer

Les agents doivent enregistrer les décisions qui affectent durablement :

- les objectifs, exigences ou limites du projet ;
- l'architecture, ses composants ou leurs responsabilités ;
- les frontières entre les composants et leurs échanges ;
- les technologies structurantes ;
- le modèle de données ;
- la sécurité ou la confidentialité ;
- les intégrations ;
- la livraison ou l'exploitation.

Les détails techniques courants, réversibles et sans conséquence
durable ne nécessitent pas nécessairement un enregistrement de décision.

## Mode de décision

Chaque décision doit indiquer son mode :

- `imposed` : décision issue d'une instruction ou d'une règle applicable ;
- `autonomous` : décision courante prise par l'agent dans les limites
  de son autonomie ;
- `confirmation_required` : décision qui doit être confirmée ;
- `arbitration_required` : décision qui nécessite un arbitrage humain.

Une décision imposée doit référencer son origine lorsque celle-ci est
identifiable.

## État de la décision

Chaque décision doit indiquer son état :

- `proposed` : proposée, mais pas encore applicable ;
- `accepted` : validée et applicable ;
- `rejected` : refusée et non applicable ;
- `superseded` : remplacée par une autre décision.

Les agents ne doivent pas traiter une décision `proposed`, `rejected`
ou `superseded` comme une décision applicable.

## Décisions d'architecture

Lorsqu'ils construisent une architecture de base, les agents doivent
enregistrer les choix structurants, notamment :

- les composants ou couches retenus ;
- la responsabilité de chaque composant ;
- les dépendances et échanges entre composants ;
- les options importantes considérées ;
- les conséquences et compromis du choix.

La décision doit être assez précise pour guider l'implémentation,
sans recopier la documentation architecturale complète.

## Traçabilité

Une décision importante doit contenir :

- un identifiant stable ;
- un titre et un contexte ;
- les options considérées, lorsqu'il existe plusieurs choix pertinents ;
- la décision retenue ou proposée ;
- sa justification ;
- ses conséquences ;
- les composants concernés, si applicable ;
- son mode et son état ;
- son origine ou son approbation, lorsque nécessaire.

Une décision acceptée ne doit pas être remplacée silencieusement.
Lorsqu'elle change, une nouvelle décision doit référencer l'ancienne
avec `supersedes`. L'ancienne décision passe à l'état `superseded`
et référence la nouvelle avec `superseded_by`.

## Absence ou contradiction de décisions

Si une décision structurante nécessaire n'existe pas, l'agent doit :

1. vérifier les instructions, conventions et décisions existantes ;
2. proposer les options et leurs conséquences ;
3. déterminer si la décision est autonome, soumise à confirmation
   ou soumise à arbitrage ;
4. enregistrer une proposition si elle n'est pas encore validée ;
5. ne pas présenter une proposition comme une décision acceptée.

Si des décisions applicables se contredisent, l'agent suspend le travail
qui en dépend et demande l'arbitrage requis.