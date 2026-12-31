---
name: debugging-workflow
description: Workflow de débogage méthodique, de la reproduction au post-mortem léger ; la livraison suit le bugfix-workflow existant. / Methodical debugging workflow.
status: draft
maturity: experimental
---

# Debugging Workflow

## Objectif

Traiter un dysfonctionnement sans hasard : reproduire, réduire,
hypothèses, cause racine, correctif minimal, non-régression.
Ce workflow couvre le diagnostic ; la livraison du correctif
(branche, revue, fusion) suit le `bugfix-workflow` existant,
qu'il ne remplace pas.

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

- Le signalement : symptômes, contexte, fréquence, impact.
- L'environnement concerné et un accès en lecture aux journaux.
- Les critères du comportement attendu.

Les versions de stack sont celles choisies à l'interview du
projet ; à défaut, écrire `<version>` et poser la question,
ne jamais figer une version devinée.

## Étapes

1. **Qualifier** : impact, périmètre, depuis quand, quoi a
   changé récemment (livraison, dépendance, donnée, config).
2. **Reproduire** avec `debugger-agent` : étapes exactes,
   résultat attendu contre obtenu ; si non reproductible,
   instrumenter et attendre des faits plutôt que deviner.
3. **Réduire** au plus petit cas déclencheur.
4. **Hypothèses** classées, chacune testée par une observation
   qui tranche ; tenir un journal d'hypothèses dans `.ai/`.
5. **Cause racine** formulée et prouvée, pas seulement probable.
6. **Test de non-régression** écrit et vu échouer.
7. **Correctif minimal** sur une branche dédiée, puis bascule
   vers `bugfix-workflow` pour revue, fusion dans `dev` et
   publication via `main` selon GitFlow.
8. **Post-mortem léger** si impact notable : chronologie,
   cause, garde-fou ajouté, ticket de suivi GitHub.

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

- Cause racine écrite, correctif livré via `bugfix-workflow`,
  test de non-régression dans la suite.
- Journaux de débogage retirés, contournements supprimés.

Le suivi des tâches se fait dans GitHub ; la documentation
légère du quotidien (aide-mémoire de commandes) vit dans
`docs/`, les notes de travail de l'agent dans `.ai/`.

## Vérification

- Chaque étape annoncée terminée a une preuve : commande
  exécutée, fichier relu, test passé, capture ou journal.
- Les écarts par rapport au plan sont listés, pas masqués.
- Ce qui n'a pas pu être vérifié est dit explicitement.

## Limites

- Aucune intervention en production sans feu vert humain,
  même pour « juste regarder » si l'accès peut écrire.
- Pas de correctif sans reproduction ni test, sauf urgence
  assumée et tracée, avec le test ajouté dans la foulée.
- Ne pas mélanger refactor et correctif dans le même changement.
- Secret ou faille découverts : alerter sans recopier, proposer
  rotation et ticket séparé.

- Génération non destructive : on propose, on ne remplace pas
  en silence ; un fichier à retirer est vidé en n'y laissant
  que le repère unique de suppression (`TODO` + `: supprimer le fichier`),
  seul contenu, rien d'autre, pas supprimé d'office.
- Aucun secret manipulé ni recopié ; `.env.dist` clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Si une étape échoue deux fois pour la même cause, s'arrêter,
  diagnostiquer et rendre compte plutôt que réessayer à l'aveugle.
