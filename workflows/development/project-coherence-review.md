# Workflow Revue de cohérence de projet

## Objectif

Vérifier qu'un projet raconte la même histoire partout :
documents, spécifications, décisions, code et suivi de tâches
concordent, les arbitrages ouverts sont traités comme
ouverts, et aucun fait inventé ne s'est glissé dans la
documentation.

C'est la moitié « gouvernance » de l'ancienne revue unique.
La relecture du code d'une PR relève de
`workflows/development/code-review.md` (Conventional
Comments) ; ici, l'échelle est critique/haute/moyenne/basse.

## Déclencheurs

- Avant une baseline de specs, un jalon ou une release
  importante.
- Reprise d'un projet existant ou passation.
- Doute sur l'état réel : documents et code semblent diverger.
- Après une génération massive par un agent.

## Entrées

- Documents du projet : vision, cadrage, specs, ADR (MADR),
  registre des arbitrages ouverts et des risques.
- Code et configuration, dans leur état réel sur `dev`/`main`.
- Board GitHub Projects et issues ouvertes.
- Changelog et versions publiées.

## Méthode

### 1. Cartographier

Lister les sources de vérité et leur statut : ce qui est
décidé, ce qui est en cours, ce qui est ouvert. Une source
sans statut ni date est déjà un finding.

### 2. Cohérence documents ↔ documents

- Contradictions entre vision, périmètre, specs et ADR.
- Exigences dupliquées, orphelines ou sans critères
  d'acceptation.
- Décisions citées qui n'existent pas, ADR contredit par un
  document plus récent sans le dire.

### 3. Cohérence documents ↔ code

- Comportement documenté absent du code, et inversement :
  fonctionnalité en production non documentée.
- Configuration réelle (variables, versions, déploiement)
  contre configuration documentée.
- Schémas et contrats (API, données) contre leur
  implémentation.

### 4. Arbitrages ouverts

- Chaque arbitrage ouvert est listé comme ouvert partout où
  il apparaît : aucun document ne le présente comme tranché,
  aucune issue d'implémentation ne le suppose résolu.
- Les arbitrages anciens sans propriétaire ni échéance sont
  signalés : décider, ou assumer et dater.

### 5. Faits inventés

Traquer ce qui est affirmé sans source :

- chiffres, dates, versions, délais, noms de services ou de
  personnes sans référence vérifiable ;
- états présentés comme faits (« déployé », « validé »,
  « testé ») sans preuve dans le dépôt ou la plateforme ;
- pratiques extrapolées d'un seul élément.

Un fait non sourcé est soit sourcé, soit reformulé en
hypothèse, soit retiré. Jamais laissé tel quel « parce qu'il
a l'air plausible ».

### 6. Suivi de tâches

- Issues `In progress` sans branche ni activité, issues
  fermées sans fusion correspondante, board qui ne reflète
  pas `dev`.
- Traçabilité spec → issue → PR rompue (voir
  `task-tracking.md` §10).

## Sévérités

| Sévérité | Signification |
| --- | --- |
| `critique` | risque immédiat : fait inventé présenté comme vrai, arbitrage ouvert déjà implémenté, contradiction qui fausse une décision |
| `haute` | divergence documents/code sur un comportement important, décision contredite |
| `moyenne` | incohérence réelle mais sans impact immédiat, traçabilité rompue |
| `basse` | formulation, doublon, lien mort, statut manquant |

## Format de finding

```text
### [COH-001] Titre court du problème
- Sévérité : haute
- Sources : chemin/document.md §X ; chemin/code (branche dev)
- Constat : ce qui diverge, cité précisément.
- Impact : ce que ça fausse si on n'y touche pas.
- Recommandation : correction proposée, ou arbitrage à trancher.
```

## Règles

- La revue constate et classe ; elle ne corrige pas en
  silence et n'arbitre pas à la place du porteur.
- Corrections déterministes (lien mort, faute, statut
  évident) : proposées en PR séparée, jamais mélangées au
  rapport.
- Chaque finding critique ou haut devient une issue GitHub
  ou un arbitrage explicite avant la clôture de la revue.
- Le rapport dit ce qui n'a **pas** été vérifié (périmètre,
  accès manquants) plutôt que de laisser croire à une
  couverture totale.

## Sorties

- Rapport de findings classés, avec verdict : cohérent,
  cohérent sous réserves listées, ou incohérent.
- Issues créées pour les findings à traiter, arbitrages
  ouverts re-listés comme ouverts.
