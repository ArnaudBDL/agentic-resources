---
name: specifications
description: Nos propres spécifications techniques — une spec par feature ou changement, delta en brownfield, contrats machine-lisibles OpenAPI/AsyncAPI/JSON Schema, statuts, traçabilité, précédence. Aucun cadre externe imposé.
status: draft
maturity: experimental
---

# Convention — Spécifications

> Statut : draft / expérimental. À relire et arbitrer avant de passer
> en ressource active.

## Objectif

Dire quoi construire, précisément, tranche par tranche, pour qu'un
développeur — humain ou agent — construise sans deviner les règles,
et qu'un relecteur vérifie sans relire tout le projet.

Le cadrage (`project-framing`) dit pourquoi et pour qui : PRD,
architecture, ADR. Les specs disent quoi, au niveau de la feature ou
du changement. Cette convention gouverne les specs ; les gabarits
vivent dans `templates/documentation/`.

## Cadre : le nôtre, pas un cadre imposé

Ni OpenSpec ni Spec Kit ne sont imposés, ni leur outillage ni leurs
cérémonies. La référence, ce sont nos propres spécifications
techniques, définies ici. On s'inspire librement de ce qui marche
ailleurs — spec par feature, delta specs en brownfield, critères
observables — selon le projet. Adopter un cadre externe pour un
projet donné est possible : c'est alors une décision tracée en ADR,
avec ses raisons, pas un défaut silencieux.

## Unité de spec : la feature ou le changement

Pas de séquencement horizontal rigide (toutes les règles métier,
puis tous les flux, puis tous les contrats…) : on spécifie
**verticalement**, une feature ou un changement à la fois, juste à
temps, quand sa tranche arrive dans le temps 5 du cadrage.

Une spec de feature vit dans `docs/specs/<feature>/spec.md`
(gabarit `templates/documentation/specifications/feature-spec-template.md`)
et contient, à proportion de l'enjeu :

- le rattachement au PRD (capacité, acteur, valeur) ;
- les exigences et les scénarios, y compris erreurs, refus et cas
  limites — pas seulement le chemin nominal ;
- les critères d'acceptation observables, intégrés à la spec (pas
  de document de critères séparé) ;
- les règles de domaine touchées, par référence à `docs/domain/`
  (glossaire, invariants, états) — la spec les cite, elle ne les
  redéfinit pas ;
- les contrats touchés, par référence aux fichiers machine-lisibles ;
- le non-fonctionnel chiffré quand il compte ;
- le déploiement progressif et le retour arrière quand le risque le
  demande ;
- le hors périmètre de la tranche et ses questions ouvertes.

Le domaine partagé (`docs/domain/`, gabarit
`templates/documentation/domain/domain-template.md`) reste le
vocabulaire commun : entités, états, transitions, invariants,
permissions. Il grandit tranche par tranche, au rythme des features
qui en ont besoin — pas en big-bang initial.

## Brownfield : spec delta

Sur un projet existant, un changement se spécifie en **delta** par
rapport au comportement actuel, pas en réécrivant le monde :

- **Ajouté** : nouveau comportement, avec ses critères.
- **Modifié** : comportement existant changé — énoncer l'avant,
  l'après, et ce qui casse pour les consommateurs actuels.
- **Retiré** : comportement supprimé — énoncer qui l'utilisait, le
  préavis, la migration ou l'abandon assumé.
- **Renommé** : vocabulaire ou identifiants renommés, avec la table
  de correspondance ; un renommage silencieux est un bug différé.

Le delta est la spec du changement pendant sa réalisation. Une fois
la tranche livrée et acceptée, le delta est **replié** dans la spec
vivante de la feature et dans `docs/domain/` : l'état courant se lit
à un seul endroit, l'historique du changement reste dans git et
dans l'issue/PR qui l'a porté. On ne conserve pas une pile de deltas
non repliés : au-delà de la tranche en cours, c'est de la dette
documentaire.

Si le comportement actuel n'est documenté nulle part, la première
étape du delta est de l'établir : tests de caractérisation ou
constat écrit du comportement observé, marqué comme constat, pas
comme intention. On ne spécifie pas un « avant » inventé.

## Contrats machine-lisibles

Tout échange entre systèmes — ou entre surfaces qui évoluent
séparément — est décrit par un contrat **machine-lisible**, pas par
de la prose dans un document :

- API synchrone HTTP : **OpenAPI**.
- Événements, messages, publication inter-systèmes : **AsyncAPI**.
- Structures de données échangées ou persistées aux frontières :
  **JSON Schema** (référencé depuis OpenAPI/AsyncAPI quand c'est
  possible, pas dupliqué).

Règles :

- Le contrat vit près du code qui l'implémente, dans l'app
  concernée ; la spec de feature le référence par chemin, elle ne le
  recopie pas. Une copie prose du contrat est une deuxième vérité
  qui divergera.
- Le contrat est validé en CI (lint du schéma, génération ou
  vérification des types, tests de contrat côté producteur et
  consommateur quand les deux côtés existent).
- Erreurs, authentification, idempotence, pagination, versionnement
  et compatibilité ascendante font partie du contrat, pas d'un
  document à côté.
- Un changement cassant de contrat est un changement de spec à part
  entière : delta « Modifié/Retiré », consommateurs listés, préavis
  ou version nouvelle.
- Pas de contrat pour ce qui n'est pas une frontière : un appel
  interne au même module se spécifie par ses tests, pas par un
  schéma cérémoniel.

## Statuts d'une spec

Chaque spec porte son statut en tête, avec date et auteur :

- **Brouillon** : en écriture, ne fait pas foi, change sans
  contrôle.
- **En revue** : candidate à l'acceptation ; les changements
  passent par la revue (`alignment-review` à proportion).
- **Acceptée** : fait foi pour la tranche ; tout changement passe
  par le contrôle de changement ci-dessous. C'est l'équivalent de
  l'ancienne « baseline », sans la cérémonie : la version qui fait
  foi est celle du commit/tag git qui l'a acceptée.
- **Remplacée** : supplantée par une spec plus récente, conservée
  avec un pointeur vers son successeur.
- **Abandonnée** : sortie du périmètre, conservée avec le motif,
  pour ne pas être réinventée plus tard.

Un document sans statut est un brouillon, quoi qu'il contienne.

## Baseline : c'est git

Il n'y a pas de registre de baselines ni de gouvernance de baseline
séparée. L'ensemble cohérent des specs à un instant donné, c'est
l'état du dépôt à un commit ou un tag donné ; la revue qui l'a
validé est référencée depuis la PR ou l'issue. Le code construit
contre une spec cite son identifiant ; un écart entre code et spec
acceptée est soit un bug, soit un changement de spec non passé par
le contrôle — les deux se traitent, aucun ne se tolère en silence.

## Contrôle de changement

Après acceptation, tout changement de spec suit le même chemin,
quelle que soit sa taille :

1. **Proposer** : décrire le changement en delta (ajouté / modifié /
   retiré / renommé), son motif, les specs, contrats et
   consommateurs touchés.
2. **Évaluer l'impact** : règles de domaine, contrats, critères
   d'acceptation, code déjà construit, données existantes,
   engagements envers les utilisateurs.
3. **Arbitrer** : le porteur décide ; si le changement est
   structurant, il devient un ADR (supersession si besoin).
4. **Appliquer partout dans le même cycle** : spec, domaine,
   contrats, tests. Une règle changée dans la spec mais pas dans
   les tests crée deux vérités.
5. **Replier** : une fois livré, le delta est fondu dans la spec
   vivante ; git garde l'historique.

Un changement urgent (incident, obligation légale) peut précéder sa
documentation de quelques heures, jamais de quelques semaines : la
spec est régularisée dans le même cycle de travail et le retard est
signalé.

## Précédence en cas de contradiction

Deux questions différentes, à ne pas confondre : *que fait le
système réellement ?* (constat) et *que doit-il faire ?*
(intention). La précédence ci-dessous tranche les contradictions
documentaires ; elle ne dispense jamais de corriger le document
perdant, et toute contradiction relevée devient un finding
(`alignment-review`).

Du plus fort au plus faible :

1. **Obligations légales et contractuelles** applicables.
2. **ADR acceptés et non remplacés** (`docs/adr/`).
3. **Contrats machine-lisibles et tests exécutables** en CI : ce
   sont des vérifications qui tournent, pas des intentions. Sur le
   constat (« que fait le système ? »), ils priment sur toute prose.
4. **Spec de feature acceptée** (et `docs/domain/` pour le
   vocabulaire, les états et les invariants).
5. **PRD** (problème, acteurs, périmètre, hors périmètre).
6. **Architecture et RFC** (structure, principes, choix techniques).
7. **Code et comportement observé** non couvert par des tests : un
   constat, pas une intention.
8. **Brouillons, notes `.ai/`, échanges informels.**

Nuances qui comptent :

- Un test ou un contrat qui contredit une spec acceptée ne
  « corrige » pas la spec en silence : c'est un écart à arbitrer —
  bug du code, test faux, ou spec à changer par le contrôle de
  changement. La précédence dit qui décrit le réel, pas qui a
  raison sur l'intention.
- Le code seul, sans test, ne fait jamais foi contre une spec
  acceptée : sinon toute régression deviendrait la nouvelle règle.
- Un projet peut adapter cet ordre ; l'ordre retenu est alors écrit
  dans son `docs/` et tracé en ADR.

## Traçabilité

- Chaque élément significatif porte un identifiant stable, citable
  depuis les autres documents, les issues GitHub et les tests :
  capacité du PRD (`CAP-…`), exigence (`EXG-…`), critère
  d'acceptation (`CA-…`), invariant de domaine (`INV-…`), ADR
  (`docs/adr/NNNN-…`).
- Traçabilité descendante : capacité → spec de feature → critères →
  tests → issues. Traçabilité ascendante : rien dans une spec, un
  contrat ou un écran ne sert un besoin absent du PRD — sinon c'est
  une fonctionnalité orpheline, signe de dérive de périmètre.
- Les tâches vivent sur GitHub (Issues + Projects), pour tous les
  projets ; une issue cite la spec et les critères qu'elle réalise,
  une PR cite l'issue. Pas de suivi parallèle en fichier local.

## Règles d'écriture

- **Vocabulaire unique** : noms d'entités, d'états et d'actions
  viennent de `docs/domain/` et ne changent pas d'un document à
  l'autre.
- **Observable** : une spec énonce des comportements et des règles
  vérifiables, pas des intentions. « Doit être intuitif » n'est pas
  une spec ; « l'utilisateur voit la confirmation sous 2 secondes »
  en est une.
- **Critères testables sans interprétation** : donné / quand /
  alors, ou équivalent, avec les cas limites, erreurs et refus —
  pas seulement le chemin nominal.
- **Sans implémentation prématurée** : la spec ne choisit ni
  framework, ni schéma de base de données, ni nom de fonction, sauf
  contrainte cadrée et tracée en ADR. Le « comment » vit dans la
  RFC, l'architecture et le code.
- **Exemples génériques** : les exemples illustrent la règle avec
  des cas neutres ; un exemple ne crée pas d'exigence.
- **Questions ouvertes visibles** : une inconnue est marquée et
  versée au registre, jamais comblée par une valeur inventée.
- **Proportionnalité** : une petite feature tient en une page. La
  longueur d'une spec suit son risque, pas un gabarit rempli par
  réflexe ; une section sans objet le dit en une ligne.

## Anti-patterns

- **Trop tôt** : spécifier en détail une tranche dont le tour n'est
  pas venu, sur des hypothèses non testées. Le PRD suffit pour les
  tranches lointaines.
- **Trop tard** : spécifier après le code, en le décrivant. La spec
  ne vérifie alors rien ; elle paraphrase.
- **Trop vague** : intentions sans règles, adjectifs sans seuils,
  « gérer les erreurs » sans dire lesquelles ni comment.
- **Trop détaillé** : pseudo-code déguisé en spec, écrans décrits au
  pixel dans une exigence, schéma de tables dans une règle métier.
- **Horizontal** : toutes les règles, puis tous les flux, puis tous
  les contrats, avant la première tranche livrable. Effet tunnel.
- **Double vérité** : contrat recopié en prose, règle répétée dans
  trois documents, delta jamais replié, suivi de tâches à la fois
  sur GitHub et en fichier local.
- **Baseline cérémonielle** : figer un dossier complet avant
  d'apprendre quoi que ce soit des utilisateurs. Git et les statuts
  suffisent.
- **Cadre imposé** : appliquer l'outillage et les rituels d'un cadre
  externe parce qu'il est à la mode, alors que nos specs couvrent
  le besoin. L'inspiration est libre, l'imposition non.

## Definition of Ready d'une spec de feature

Voir la DoR par tranche du workflow `project-framing`. En résumé :
rattachement PRD, exigences et critères observables (erreurs et
refus inclus), domaine et contrats référencés, non-fonctionnel
chiffré si pertinent, déploiement/retour arrière à proportion,
questions bloquantes fermées ou risques assumés, tâches GitHub
créables sans deviner.

## Résultat attendu

- Des specs verticales, par feature/changement, écrites juste à
  temps, avec statuts explicites.
- Des deltas brownfield honnêtes, repliés après livraison.
- Des contrats machine-lisibles validés en CI, jamais recopiés en
  prose.
- Des contradictions tranchées par la précédence, puis corrigées —
  jamais tolérées en silence.
