# Gabarit de workflow

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `workflows/<domaine>/<nom>.md`,
> remplacer chaque passage entre chevrons et supprimer ce mode
> d'emploi.
>
> Un workflow orchestre des phases, des gates et des ressources
> spécialisées ; il ne recopie pas leurs procédures internes. Une
> procédure unique réutilisable est un skill, un rôle durable est un
> agent, une règle permanente est une convention ou une policy.

## Règles d'identité

- **Frontmatter minimal obligatoire** : `name` et `description`,
  pour l'indexation par les outils. `name` est le nom de base du
  fichier en kebab-case, sans suffixe ; l'identifiant registry ajoute
  `-workflow` (fichier `feature-delivery.md`, frontmatter
  `feature-delivery`, registry `feature-delivery-workflow`).
- `description` : une ou deux phrases, quoi + déclencheurs, mots-clés
  FR et EN ; elle ne promet pas des phases que le workflow ne contient
  pas.
- Le titre `#` est le nom lisible suivi de « Workflow ».

## Workflow stub honnête

Un emplacement du plan peut exister avant son contenu. Dans ce cas,
le workflow se déclare en attente plutôt que de simuler des phases :

```md
---
name: <nom-kebab-case>
description: <Ce qu'il orchestrera, en une phrase.> Stub déclaré, pas encore applicable. Declared stub, not yet applicable.
---

# <Nom Lisible> Workflow

> Workflow à venir : <ce qu'il orchestrera, en une phrase>.
> Cet emplacement fait partie du plan de la bibliothèque ;
> il sera rempli lorsqu'un projet ou une transposition le demandera.
```

Un stub n'est pas un workflow applicable : au registry, il reste en
`status: draft`, `maturity: experimental`, description à l'appui.
Même honnêteté pour une phase dont la ressource spécialisée n'existe
pas encore : elle se dit manquante, elle ne se simule pas.

## Sections obligatoires

`Objectif`, `Déclencheurs`, `Entrées`, `Phases` (avec gates),
`Erreurs et blocages`, `Sorties`. La section `Décisions et
validations humaines` est obligatoire dès qu'une phase peut exiger un
arbitrage ; un tableau récapitulatif des gates est recommandé dès
qu'il y en a plus de deux.

## Workflow à copier

```md
---
name: <nom-kebab-case-sans-suffixe>
description: <Ce que le workflow orchestre et quand il démarre, en une ou deux phrases.> <Same in English, keywords.>
---

# <Nom Lisible> Workflow

## Objectif

<Le résultat coordonné par le workflow, en un paragraphe. Dire ce
qu'il orchestre et ce qu'il ne remplace pas : procédures des skills,
responsabilités des agents, conventions et policies.>

## Déclencheurs

- <Situation qui démarre le workflow.>
- <Situation voisine, et le workflow voisin qui la couvre à la place,
  pour éviter les recouvrements.>

## Entrées

Selon la demande et le contexte disponibles :

- <entrée 1> ;
- <entrée 2> ;
- les conventions et policies applicables.

Une entrée absente ne doit pas être inventée. Identifier si elle est
bloquante ou si le travail peut avancer sans risque.

## Phases

### Phase 1 — <Nom de la phase>

1. <Étape, en mobilisant la ressource spécialisée compétente plutôt
   qu'en recopiant sa procédure.>
2. <Étape.>

**Gate <nom>** : <condition vérifiable de passage à la phase
suivante>. Si le gate échoue : <action précise — signaler, arbitrer,
s'arrêter — jamais continuer en silence>.

### Phase 2 — <Nom de la phase>

1. <...>

**Gate <nom>** : <...>

## Décisions et validations humaines

Les décisions autonomes, confirmations, arbitrages et opérations
interdites sont régis par la policy human-in-the-loop et les policies
applicables. Le workflow transmet les validations nécessaires à la
phase concernée et attend le résultat requis avant de poursuivre les
phases qui en dépendent. Une livraison, une publication ou un
déploiement n'a lieu que si les permissions et validations
applicables le permettent.

## Ressource spécialisée indisponible

Si une ressource spécialisée requise par une phase est introuvable ou
non sélectionnable :

1. Ne pas prétendre que la phase a été exécutée.
2. Identifier la capacité et la ressource manquantes.
3. Signaler si cela bloque le résultat demandé.
4. Poursuivre uniquement les phases indépendantes utiles et sûres.

## Erreurs et blocages

- Identifier la phase et le résultat manquant.
- Préserver les résultats déjà acceptés ; suspendre les phases qui
  dépendent du blocage.
- Rendre le blocage visible avec l'action requise pour le résoudre.
- Reprendre à partir de la prochaine opération non accomplie ; une
  opération terminée n'est pas rejouée sans raison vérifiée.

## Sorties

- <Résultat vérifiable de chaque phase nécessaire.>
- <État final communiqué, blocages restants signalés.>
- <Traces : issues GitHub mises à jour, décisions documentées (ADR
  si structurantes), documentation mise à jour dans le même cycle.>
```

## Règles de rédaction

- **Gates vérifiables** : chaque gate énonce une condition
  constatable et la conduite en cas d'échec. « Vérifier que tout va
  bien » n'est pas un gate.
- **Orchestration, pas duplication** : le workflow transmet contexte,
  contraintes et résultat attendu aux ressources spécialisées ; il ne
  réécrit pas leurs étapes. Si une phase n'a pas de ressource
  spécialisée, décrire la phase directement, sans inventer une
  ressource.
- **États honnêtes** : distinguer préparé / validé / publié,
  codé / revu / terminé. Le workflow ne déclare jamais un résultat
  non vérifié, et un stub se déclare stub.
- **Suivi** : les tâches et blocages du workflow vivent dans GitHub
  Issues/Projects, pas dans un fichier de suivi parallèle.
- **Commits** : quand le workflow en prévoit, ajout sélectif des
  fichiers concernés, messages Conventional Commits, contrôle secrets
  avant commit ; jamais d'ajout global aveugle comme règle.
  Génération non destructive : inventaire et accord avant tout
  écrasement.

## Critères de qualité

- [ ] Frontmatter `name`/`description` présent et honnête ;
      déclencheurs bornés, voisins distingués ; entrées et sorties
      explicites.
- [ ] Chaque phase a un résultat attendu ; chaque gate a une
      condition et un échec traité.
- [ ] Aucun nom de projet réel, aucun secret, exemples génériques.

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
