# Gabarit d'agent

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `agents/<domaine>/<nom>.md`, remplacer
> chaque passage entre chevrons, supprimer les sections optionnelles
> non utilisées et ce mode d'emploi. Un agent est un rôle durable avec
> une mission et des limites de décision ; une procédure pas à pas
> réutilisable est un skill, un enchaînement de phases est un workflow.
> Ne pas créer un agent pour ce qu'un skill ou un workflow couvre déjà.

## Règles d'identité

- Le `name` du frontmatter est en kebab-case, sans suffixe : c'est
  l'identifiant registry sans `-agent` (exemple : frontmatter
  `project-initializer`, registry `project-initializer-agent`).
- La `description` dit en une ou deux phrases ce que l'agent fait et
  quand l'utiliser ; elle sert à la sélection, elle ne promet rien
  que l'agent ne fait pas.
- Le titre `#` est le nom lisible de l'agent.

## Sections obligatoires

`Mission`, `Autonomie et responsabilités`, les phases ou domaines
d'intervention numérotés, `Limites de décision`, `Résultat attendu`.
Les sections `Découverte des ressources`, `Erreurs et blocages` sont
obligatoires dès que l'agent sélectionne des ressources de la
bibliothèque ou mène un travail reprenable.

## Agent à copier

```md
---
name: <nom-kebab-case-sans-suffixe>
description: <ce que l'agent fait, en une ou deux phrases. utiliser quand <situation d'emploi>.>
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
une solution fiable existe, et signaler la ressource manquante.

## Limites de décision

L'agent demande un arbitrage humain, selon la policy
human-in-the-loop, lorsque :

- plusieurs solutions impliquent des architectures ou des périmètres
  fondamentalement différents ;
- une décision contredit une convention ou une décision acceptée ;
- une information indispensable est absente ;
- une opération risque de supprimer ou d'altérer des données ;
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
- <Traces produites : décisions documentées, tâches mises à jour.>
```

## Critères de qualité avant inscription au registry

- [ ] Frontmatter `name` (kebab-case, sans suffixe) et `description`
      actionnable ; titre lisible cohérent.
- [ ] Mission bornée : on peut dire ce que l'agent ne fait pas.
- [ ] Autonomie réelle mais limitée : les arbitrages humains sont
      énumérés, pas renvoyés à un vague « demander si besoin ».
- [ ] Aucun nom de projet réel, aucun secret, aucun exemple non
      générique dans la ressource.
- [ ] Aucune fonctionnalité future présentée comme disponible ; une
      capacité absente de la bibliothèque est signalée comme manquante,
      pas simulée.
- [ ] Entrée registry créée : `id` avec suffixe `-agent`, description
      anglaise d'une ligne, `path` existant, tags, technologies
      normalisées, capabilities en kebab-case, dependencies existantes,
      `status: draft`, `maturity: experimental` tant que l'agent n'est
      pas éprouvé.
- [ ] Commits focalisés en ajout sélectif, contrôle secrets avant
      commit ; jamais d'ajout global aveugle comme règle.
