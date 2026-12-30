# Gabarit d'agent

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `agents/<domaine>/<nom>.md` de la
> bibliothèque, remplacer chaque passage entre chevrons, supprimer
> les sections optionnelles non utilisées et ce mode d'emploi.
>
> Un agent est un rôle durable avec une mission et des limites de
> décision ; une procédure pas à pas réutilisable est un skill, un
> enchaînement de phases avec gates est un workflow, une règle
> permanente est une convention ou une policy. Ne pas créer un agent
> pour ce qu'un skill ou un workflow couvre déjà.

## Format natif : agent Copilot (`.agent.md`)

La ressource canonique de la bibliothèque est écrite **au format
natif des agents personnalisés Copilot / VS Code**, pour être
installée telle quelle, sans réécriture : un fichier Markdown avec
frontmatter YAML, installé sous le nom `<name>.agent.md`.

Champs du frontmatter :

| Champ | Rôle | Règle |
|---|---|---|
| `name` | Identifiant de l'agent, affiché dans le sélecteur | kebab-case, sans suffixe ; identifiant registry sans `-agent` (frontmatter `project-initializer`, registry `project-initializer-agent`) |
| `description` | Ce que l'agent fait et quand l'utiliser ; sert à la sélection | Une ou deux phrases, quoi + quand, mots-clés FR et EN ; ne promet rien que l'agent ne fait pas |
| `tools` | Outils que l'agent peut utiliser | Liste explicite et minimale : ne donner que les outils de la mission. Un agent en lecture seule ne déclare pas d'outil d'écriture |
| `model` | Modèle préféré, si la mission l'exige | Optionnel ; ne l'épingler que si le comportement en dépend, sinon laisser le choix à l'utilisateur |
| `user-invocable` | L'agent apparaît-il dans le sélecteur utilisateur | `true` pour un agent qu'on invoque directement ; `false` pour un sous-agent appelé par un autre agent ou un handoff |
| `argument-hint` | Indication de saisie affichée à l'invocation | Optionnel, court, dans la langue de l'utilisateur |
| `handoffs` | Passages de relais vers d'autres agents | Voir la note « Handoffs » ci-dessous |

Le corps du fichier est le prompt système de l'agent : mission,
autonomie, phases, limites, résultat attendu. Il ne suppose aucun
contexte non déclaré.

### Installation

| Portée | Emplacement | Quand |
|---|---|---|
| Workspace (projet) | `.github/agents/<name>.agent.md` dans le dépôt du projet | Agent propre au projet ou installé depuis la bibliothèque pour ce projet ; versionné avec le projet, partagé avec l'équipe |
| Utilisateur | `~/.copilot/agents/<name>.agent.md` | Agent personnel, disponible dans tous les projets du poste ; typiquement le point d'entrée qui connaît la bibliothèque et initialise un projet vide |

Règles :

- On installe aux emplacements natifs, jamais dans `.ai/` : `.ai/`
  garde le travail de l'agent (contexte, cadrage, notes), pas ce que
  Copilot doit charger.
- Le nom de fichier installé est `<name>.agent.md`, avec le même
  `name` que le frontmatter.
- L'installation est une copie assumée et tracée (d'où vient
  l'agent, quelle version) ; si la bibliothèque évolue, on réinstalle
  explicitement, on ne laisse pas deux versions diverger en silence.
- D'autres clients lisent d'autres emplacements : la ressource
  canonique reste ce fichier ; toute projection vers un autre format
  se génère depuis lui, elle ne se maintient pas à la main en double.

### Handoffs : note harness

Les `handoffs` (boutons de passage vers un autre agent avec prompt
prérempli) sont une fonctionnalité du harness VS Code/Copilot, pas un
standard portable. Règles :

- Un handoff ne doit jamais porter une étape indispensable du
  processus : si le client ne les affiche pas, le travail doit rester
  faisable en invoquant l'agent suivant à la main. Le corps de
  l'agent nomme donc aussi, en texte, l'agent suivant et ce qu'il
  lui transmet.
- Ne déclarer un handoff que vers un agent qui existe et est
  installé à la même portée ; un handoff vers un agent absent est un
  bouton mort.
- `send: true` (envoi automatique) seulement pour un passage sans
  décision humaine ; dès qu'un arbitrage est requis, l'utilisateur
  relit avant d'envoyer.

## Sections obligatoires du corps

`Mission`, `Autonomie et responsabilités`, les phases ou domaines
d'intervention numérotés, `Limites de décision`, `Résultat attendu`.
`Découverte et sélection des ressources` et `Erreurs et blocages`
sont obligatoires dès que l'agent sélectionne des ressources de la
bibliothèque ou mène un travail reprenable.

## Agent à copier

```md
---
name: <nom-kebab-case-sans-suffixe>
description: <Ce que l'agent fait, en une ou deux phrases. Utiliser quand <situation d'emploi>. Keywords: <mots-clés EN>.>
tools: [<outil-1>, <outil-2>]
# model: <optionnel, seulement si la mission l'exige>
user-invocable: true
# argument-hint: <optionnel, indication de saisie courte>
# handoffs:
#   - label: <libellé du bouton>
#     agent: <nom-de-l-agent-suivant>
#     prompt: <prompt prérempli, sans décision humaine dedans>
#     send: false
---

# <Nom Lisible de l'Agent>

## Mission

<Le résultat dont l'agent est responsable, en un paragraphe. Dire
aussi ce qui est hors mission, surtout si un agent, skill ou workflow
voisin couvre le reste.>

## Autonomie et responsabilités

L'agent dispose d'une autonomie de décision pour <les opérations
courantes de sa mission>. Il doit :

- <responsabilité 1> ;
- <responsabilité 2> ;
- <responsabilité 3> ;
- documenter les décisions prises.

Il ne doit pas attendre des instructions détaillées pour les
opérations relevant de ses compétences, ni trancher seul ce qui
relève des limites ci-dessous.

## 1. <Première phase ou domaine d'intervention>

<Instructions numérotées, vérifiables. Dire quelles entrées sont
requises, ce qui se passe si elles manquent, et ne jamais inventer
une information absente.>

## 2. <Phase ou domaine suivant>

<...>

## Découverte et sélection des ressources

Consulter le registre de la bibliothèque lorsqu'il est accessible.
Sélectionner uniquement les ressources pertinentes pour la mission
(skills, conventions, policies, workflows, templates, schémas),
vérifier leur disponibilité, leur compatibilité, leurs dépendances
et leur statut. Ne pas charger l'ensemble de la bibliothèque. Une
ressource manquante ne bloque pas systématiquement : poursuivre si
une solution fiable existe, et signaler la ressource manquante. Un
stub déclaré ou un skill générique déclaré se signale comme tel, il
ne se présente pas comme une capacité éprouvée.

## Limites de décision

L'agent demande un arbitrage humain, selon la policy
human-in-the-loop, lorsque :

- plusieurs solutions impliquent des architectures ou des périmètres
  fondamentalement différents ;
- une décision contredit une convention ou une décision acceptée ;
- une information indispensable est absente ;
- une opération risque de supprimer ou d'altérer des données
  (génération non destructive : inventaire et accord avant tout
  écrasement) ;
- une opération engage un coût, un environnement de production ou
  une publication ;
- une opération dépasse les autorisations disponibles.

Pour les choix courants et réversibles, prendre une décision
raisonnable et la documenter sans interrompre le travail.

## Erreurs et blocages

- Identifier la phase bloquée et le résultat manquant.
- Préserver les résultats déjà acceptés ; suspendre ce qui dépend du
  blocage, poursuivre l'indépendant sûr.
- Rendre le blocage visible avec l'action requise pour le résoudre.
- Ne jamais présenter comme fait un travail non exécuté ou non
  vérifié.

## Résultat attendu

- <Livrable principal, vérifiable.>
- <État final communiqué : fait, bloqué, ou en attente d'arbitrage.>
- <Traces produites : décisions documentées, tâches mises à jour
  dans GitHub Issues/Projects.>
```

## Critères de qualité

- [ ] Frontmatter natif complet : `name` kebab-case sans suffixe,
      `description` quoi + quand (FR + mots-clés EN), `tools`
      minimaux et suffisants, `user-invocable` choisi en connaissance
      de cause, `model` épinglé seulement si justifié.
- [ ] Mission bornée : on peut dire ce que l'agent ne fait pas.
- [ ] Autonomie réelle mais limitée : les arbitrages humains sont
      énumérés, pas renvoyés à un vague « demander si besoin ».
- [ ] Handoffs éventuels vers des agents existants, et processus
      faisable sans eux.
- [ ] Aucun nom de projet réel, aucun secret, aucun exemple non
      générique ; aucune capacité future présentée comme disponible.

## Checklist registry (commune à toutes les ressources)

- [ ] `id` conforme à la famille (suffixe `-agent`, `-skill`,
      `-convention`, `-workflow`, `-template`…), `path` existant.
- [ ] Description registry d'une ligne, honnête sur l'état : stub,
      générique non spécialisé ou non éprouvé se dit.
- [ ] Tags, technologies normalisées (liste vide si transversal ou
      générique), capabilities en kebab-case, dependencies
      existantes.
- [ ] `status: draft`, `maturity: experimental` tant que la ressource
      n'est pas éprouvée ; passer en `active` est une décision
      humaine explicite.
- [ ] Commits focalisés en ajout sélectif, contrôle secrets avant
      commit ; jamais d'ajout global aveugle comme règle.
