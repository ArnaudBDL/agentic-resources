---
name: documentation-workflow
description: Workflow de documentation d'un projet, de l'inventaire à la relecture vérifiée. / Project documentation workflow.
status: draft
maturity: experimental
---

# Documentation Workflow

## Objectif

Amener la documentation d'un projet à un état juste, léger et
maintenable : README, aide-mémoire de commandes, décisions,
guides ciblés. La doc suit le code, elle ne le précède pas
avec des promesses.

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

- Le projet et son état : code, manifestes, commandes réelles.
- La convention `documentation-convention` et le niveau visé.
- Le public : repreneur technique, utilisateur, ou les deux.

Les versions de stack sont celles choisies à l'interview du
projet ; à défaut, écrire `<version>` et poser la question,
ne jamais figer une version devinée.

## Étapes

1. **Inventaire** : lister la doc existante, dater chaque
   relevé, marquer ce qui est faux, manquant ou en double.
2. **Plan** : proposer l'arborescence cible dans `docs/` et
   le README racine ; feu vert humain avant de déplacer quoi
   que ce soit ; un fichier retiré est vidé en n'y laissant que
   le repère unique de suppression (`TODO` + `: supprimer le fichier`),
   seul contenu, rien d'autre.
3. **Rédaction** : `documenter-agent` écrit à partir du code,
   commandes vérifiées dans les manifestes, versions en
   `<version>` si non tranchées.
4. **Aide-mémoire** : commandes du quotidien séparées, une
   par ligne, effet en quelques mots.
5. **Décisions** : renvoi aux ADR existants ; une décision
   non écrite découverte au passage est signalée, pas inventée.
6. **Vérification** : exécuter ou relire chaque commande,
   contrôler chemins et liens internes.
7. **Relecture humaine** : l'humain valide le ton et les
   promesses ; corriger, puis seulement fusionner.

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

- README à jour, aide-mémoire de commandes, arborescence
  `docs/` rangée, liste des écarts restants.
- Un ticket GitHub par trou documentaire reporté.

Le suivi des tâches se fait dans GitHub ; la documentation
légère du quotidien (aide-mémoire de commandes) vit dans
`docs/`, les notes de travail de l'agent dans `.ai/`.

## Vérification

- Chaque étape annoncée terminée a une preuve : commande
  exécutée, fichier relu, test passé, capture ou journal.
- Les écarts par rapport au plan sont listés, pas masqués.
- Ce qui n'a pas pu être vérifié est dit explicitement.

## Limites

- Ne pas documenter une fonctionnalité non livrée comme
  disponible ; distinguer disponible, en cours, envisagé.
- Aucun secret ni donnée personnelle dans la doc, même en
  exemple ; `.env.dist` clés vides.
- Pas de volume pour le volume : la doc légère d'abord,
  la passation numérotée seulement si le projet l'exige.

- Génération non destructive : on propose, on ne remplace pas
  en silence ; un fichier à retirer est vidé en n'y laissant
  que le repère unique de suppression (`TODO` + `: supprimer le fichier`),
  seul contenu, rien d'autre, pas supprimé d'office.
- Aucun secret manipulé ni recopié ; `.env.dist` clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Si une étape échoue deux fois pour la même cause, s'arrêter,
  diagnostiquer et rendre compte plutôt que réessayer à l'aveugle.
