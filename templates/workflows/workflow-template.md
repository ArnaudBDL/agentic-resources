# Gabarit de workflow

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `workflows/<domaine>/<nom>.md`,
> remplacer chaque passage entre chevrons et supprimer ce mode
> d'emploi. Un workflow orchestre des phases, des gates et des
> ressources spécialisées ; il ne recopie pas leurs procédures
> internes. Une procédure unique réutilisable est un skill, un rôle
> durable est un agent.

## Règles d'identité

- Les workflows n'ont pas de frontmatter : seul l'identifiant
  registry, suffixe `-workflow` compris, les désigne (exemple :
  `feature-delivery-workflow`).
- Le titre `#` est le nom lisible suivi de « Workflow ».
- Le nom de fichier est le nom de base en kebab-case
  (`feature-delivery.md`).

## Sections obligatoires

`Objectif`, `Déclencheurs`, `Entrées`, `Phases` (avec gates),
`Erreurs et blocages`, `Sorties`. La section `Décisions et
validations humaines` est obligatoire dès qu'une phase peut exiger un
arbitrage ; un tableau récapitulatif des gates est recommandé dès
qu'il y en a plus de deux.

## Workflow à copier

```md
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
- <Traces : tâches mises à jour, décisions documentées.>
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
  non vérifié.
- **Commits** : quand le workflow en prévoit, ajout sélectif des
  fichiers concernés et contrôle secrets avant commit ; jamais
  d'ajout global aveugle comme règle.

## Critères de qualité avant inscription au registry

- [ ] Déclencheurs bornés, voisins distingués ; entrées et sorties
      explicites.
- [ ] Chaque phase a un résultat attendu ; chaque gate a une
      condition et un échec traité.
- [ ] Aucun nom de projet réel, aucun secret, exemples génériques.
- [ ] Entrée registry créée : `id` avec suffixe `-workflow`,
      description anglaise d'une ligne, `path` existant, tags,
      technologies normalisées, capabilities, dependencies existantes
      (au minimum `human-in-the-loop-policy` si des arbitrages sont
      prévus), `status: draft`, `maturity: experimental` tant que le
      workflow n'est pas éprouvé.
