---
name: architecture-decision-workflow
description: Workflow de décision d'architecture au format MADR, de la question à l'ADR accepté. / Architecture decision workflow using MADR.
status: draft
maturity: experimental
---

# Architecture Decision Workflow

## Objectif

Trancher une décision structurante de façon traçable : contexte,
options, conséquences, choix. Le format est MADR (Markdown
Architectural Decision Records), un fichier par décision,
jamais réécrit après acceptation.

Statut : draft / experimental, non testé de bout en bout.
Ce workflow sert la création et l'évolution de projets ; il
décrit une démarche, il ne s'exécute pas tout seul.

## Quand l'utiliser

- Quand la situation décrite dans l'objectif se présente.
- Quand plusieurs étapes ordonnées et des points de contrôle
  humain sont nécessaires, plutôt qu'un geste unique.
- Pas pour un correctif trivial déjà couvert par un skill ou
  une convention existante : appliquer alors la ressource
  la plus spécifique.

## Entrées

- La question à trancher et ses contraintes (délai, stack,
  versions choisies à l'interview, niveau ASVS/NIST visé).
- Les options envisagées, y compris « ne rien changer ».
- Le template `adr-template` et `decision-recording-convention`.

Les versions de stack sont celles choisies à l'interview du
projet ; à défaut, écrire `<version>` et poser la question,
ne jamais figer une version devinée.

## Étapes

1. **Formuler** la décision en une phrase interrogative et
   le contexte factuel : forces en présence, contraintes.
2. **Options** : au moins deux, chacune avec avantages,
   inconvénients, coût et réversibilité ; écarter explicitement
   celles qui violent une architecture imposée du projet.
3. **Critères** : pondérer ce qui compte ici (simplicité,
   sécurité, coût d'exploitation, compétences disponibles).
4. **Rédiger l'ADR** au format MADR : titre, statut proposé,
   contexte, options, décision, conséquences positives et
   négatives, liens vers tickets et code concerné.
5. **Revue humaine** : l'humain tranche ; l'agent recommande
   sans décider à sa place.
6. **Acceptation** : statut passé à accepté, date, décideurs ;
   l'ADR devient immuable, une décision inverse fera l'objet
   d'un nouvel ADR qui remplace l'ancien.
7. **Suivi** : tickets GitHub pour la mise en œuvre, renvoi
   depuis la documentation du projet.

## Points de contrôle humain

- Génération : plan présenté brièvement, puis exécution
  enchaînée pour ce qui crée sans écraser ; feu vert seulement
  pour écraser, supprimer ou trancher un conflit, ou si
  l'utilisateur demande explicitement une validation du plan
  (`policies/non-destructive-generation.md`).
- Avant tout push, publication ou déploiement : feu vert
  explicite, jamais déduit d'un silence.
- À chaque arbitrage métier ou architectural : proposer des
  options avec conséquences, laisser l'humain trancher.

## Sorties

- Un ADR MADR numéroté dans `docs/`, statut explicite.
- Les tickets de mise en œuvre créés et liés.

Le suivi des tâches se fait dans GitHub ; la documentation
légère du quotidien (aide-mémoire de commandes) vit dans
`docs/`, les notes de travail de l'agent dans `.ai/`.

## Vérification

- Chaque étape annoncée terminée a une preuve : commande
  exécutée, fichier relu, test passé, capture ou journal.
- Les écarts par rapport au plan sont listés, pas masqués.
- Ce qui n'a pas pu être vérifié est dit explicitement.

## Limites

- Ne pas réécrire un ADR accepté pour l'embellir ; corriger
  une coquille oui, changer la décision non.
- Ne pas décider seul d'un choix irréversible ou coûteux :
  proposer, attendre le feu vert.
- Une décision de sécurité cite le niveau ASVS/NIST retenu
  et ce qu'elle laisse volontairement de côté.
- Pas d'ADR pour un choix trivial et réversible : le code et
  un commentaire suffisent.

- Génération non destructive : on propose, on ne remplace pas
  en silence ; un fichier à retirer est vidé en n'y laissant
  que le repère unique de suppression (`TODO` + `: supprimer le fichier`),
  seul contenu, rien d'autre, pas supprimé d'office.
- Aucun secret manipulé ni recopié ; `.env.dist` clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Si une étape échoue deux fois pour la même cause, s'arrêter,
  diagnostiquer et rendre compte plutôt que réessayer à l'aveugle.
