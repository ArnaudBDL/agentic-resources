---
name: project-analysis-workflow
description: Workflow d'analyse de projet en lecture seule, de la question au rapport d'options. / Read-only project analysis workflow.
status: draft
maturity: experimental
---

# Project Analysis Workflow

## Objectif

Comprendre un projet existant ou un besoin avant d'agir :
état des lieux sourcé, risques, options chiffrées en effort.
Analyse strictement en lecture seule ; les décisions et la
construction viennent après, dans d'autres workflows.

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

- La question posée et le périmètre explicite de l'analyse.
- Un accès en lecture au dépôt, à la doc et aux tickets.
- Les conventions de référence comme grille de lecture.

Les versions de stack sont celles choisies à l'interview du
projet ; à défaut, écrire `<version>` et poser la question,
ne jamais figer une version devinée.

## Étapes

1. **Cadrer** : question, périmètre, hors-périmètre, format
   du rapport attendu, délai.
2. **Collecter** avec `analyst-agent` : structure, manifestes,
   historique, documentation, tickets ouverts ; dater les relevés.
3. **Cartographier** : applications dans `app/`, services
   dans `docker/`, données, flux, dépendances externes.
4. **Constater** : écarts aux conventions, dettes, absences
   (tests, doc, CI), en distinguant fait et hypothèse.
5. **Risques** : sécurité, données, dépendances, exploitation ;
   un secret aperçu est signalé sans être recopié.
6. **Options** : pour chaque suite possible, effort en
   fourchette, conséquences, réversibilité ; recommandation
   argumentée, décision laissée à l'humain.
7. **Restituer** : rapport daté, questions bloquantes listées,
   tickets GitHub proposés mais non créés sans feu vert.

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

- Rapport d'analyse daté : constats sourcés, risques,
  options, questions.
- Aucune modification du projet analysé.

Le suivi des tâches se fait dans GitHub ; la documentation
légère du quotidien (aide-mémoire de commandes) vit dans
`docs/`, les notes de travail de l'agent dans `.ai/`.

## Vérification

- Chaque étape annoncée terminée a une preuve : commande
  exécutée, fichier relu, test passé, capture ou journal.
- Les écarts par rapport au plan sont listés, pas masqués.
- Ce qui n'a pas pu être vérifié est dit explicitement.

## Limites

- **Lecture seule stricte** : aucune écriture, aucune
  commande qui installe, génère ou migre.
- Ne pas extrapoler un fait absent des sources ; écrire
  « non vérifié » plutôt qu'une affirmation plausible.
- Aucune donnée personnelle ou secrète dans le rapport.
- L'analyse ne vaut pas feu vert pour construire : la suite
  repasse par le cadrage et l'arbitrage humain.

- Génération non destructive : on propose, on ne remplace pas
  en silence ; un fichier à retirer est vidé en n'y laissant
  que le repère unique de suppression (`TODO` + `: supprimer le fichier`),
  seul contenu, rien d'autre, pas supprimé d'office.
- Aucun secret manipulé ni recopié ; `.env.dist` clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Si une étape échoue deux fois pour la même cause, s'arrêter,
  diagnostiquer et rendre compte plutôt que réessayer à l'aveugle.
