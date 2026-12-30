# Project Reframing Workflow

## Objectif

Recadrer un projet déjà en développement — ou déjà en production —
dont le cadrage est absent, périmé, ou contredit par ce qui a été
construit. Le recadrage ne repart pas de zéro : il audite l'existant,
mesure l'écart entre la cible et le réel, puis produit un plan de
convergence et un dossier à jour, prêt à reprendre l'exécution.

Il se distingue de la reprise d'un travail interrompu (workflow de
reprise, qui retrouve un contexte) : ici, c'est le cap lui-même qui
est en question.

## Déclencheurs

- Le projet a démarré sans cadrage, ou le cadrage a été perdu.
- Le périmètre a dérivé : fonctionnalités accumulées sans arbitrage,
  cible d'utilisateurs changée de fait.
- Un nouvel intervenant (porteur, financeur, développeur) reprend le
  projet et ne peut pas dire ce qu'il doit être.
- Les specs contredisent le code, ou le code contredit les engagements
  pris envers les utilisateurs.
- Un pivot est envisagé et doit être décidé sur des faits, pas sur
  des impressions.
- Un incident, un audit ou une obligation nouvelle révèle un angle
  mort du cadrage initial.

## Principes

1. **Le réel d'abord.** On audite ce qui existe — code, données,
   usages, engagements — avant de redécrire ce qui devrait être.
2. **Ni amnistie ni procès.** L'existant n'est ni validé en bloc parce
   qu'il tourne, ni condamné en bloc parce qu'il n'a pas été cadré.
   Chaque écart est jugé sur son impact.
3. **Non-invention rétrospective.** Quand l'intention d'origine est
   introuvable, on le dit ; on ne reconstruit pas une histoire
   plausible présentée comme un fait.
4. **Continuité de service.** Le recadrage ne casse pas ce qui sert
   déjà des utilisateurs ; les convergences sont planifiées, pas
   imposées en big bang, sauf risque critique.
5. **Décisions tracées.** Chaque écart arbitré devient une décision
   (`decision-recording`) : corriger le réel, corriger la cible, ou
   assumer l'écart comme dette datée.

## Entrées

- Le code, les données et l'infrastructure existants, en lecture.
- Les documents survivants : cadrage, specs, décisions, tickets,
  échanges, engagements publics (pages, conditions, promesses
  commerciales).
- Les usages réels : utilisateurs actifs, fonctionnalités utilisées,
  incidents, demandes de support.
- Le contexte actuel du porteur : objectifs, contraintes, échéances,
  ce qui a changé depuis le départ.

La découverte de l'existant suit la convention `project-discovery` :
proportionnée, sans supposer que les pratiques observées sont des
règles voulues.

## Phases

### Phase 1 — Audit de l'existant

- **Actions** : inventorier ce qui existe réellement : capacités en
  service, capacités construites mais inutilisées, données détenues,
  intégrations, engagements envers les utilisateurs, dettes connues,
  risques ouverts. Distinguer à chaque ligne : fait observé,
  intention documentée, supposition.
- **Sorties** : inventaire de l'existant, carte des capacités réelles,
  liste des engagements en vigueur.
- **Gate** : l'inventaire est relu par quelqu'un qui connaît le projet
  au quotidien ; les zones non auditables sont nommées.

### Phase 2 — Cible réaffirmée ou redéfinie

- **Actions** : reprendre les phases du workflow `project-framing`
  qui sont absentes ou périmées, en commençant par le problème, les
  acteurs et la valeur ; conduire une interview multi-points de vue
  (`framing-interview`) centrée sur ce qui a changé et ce qui doit
  cesser. Les phases encore valides sont confirmées, pas réécrites.
- **Sorties** : cible à jour (problème, acteurs, valeur, périmètre,
  hors périmètre), hypothèses révisées.
- **Gate** : le porteur valide la cible comme référence du recadrage ;
  ce qui n'est plus visé est écrit dans le hors périmètre.

### Phase 3 — Analyse des écarts cible / réel

- **Actions** : confronter inventaire et cible, écart par écart, et
  classer chacun :
  - **Conforme** : le réel sert la cible ; à documenter dans les specs.
  - **Manquant** : la cible exige ce que le réel n'a pas.
  - **En trop** : le réel fait ce que la cible ne demande plus
    (coût de maintenance, surface de risque, promesse implicite).
  - **Contradictoire** : le réel fait l'inverse de la cible ou des
    engagements (règle métier inversée, donnée conservée trop
    longtemps, permission trop large).
  - **Inconnu** : impossible de dire sans investigation ; devient une
    question ouverte avec responsable.
  Pour chaque écart non conforme : impact (utilisateurs, risque,
  coût), effort de convergence, urgence.
- **Sorties** : registre des écarts classés et chiffrés en ordres de
  grandeur.
- **Gate** : aucun écart contradictoire touchant la sécurité, les
  données sensibles ou les engagements n'est laissé sans arbitrage.

### Phase 4 — Arbitrages

- **Actions** : pour chaque écart significatif, proposer les options
  — corriger le réel, corriger la cible, assumer comme dette datée —
  avec conséquences ; faire arbitrer par le porteur
  (`human-in-the-loop`) ; enregistrer les décisions
  (`decision-recording`). Les écarts en trop reçoivent un sort
  explicite : conserver, geler, retirer.
- **Sorties** : décisions d'arbitrage, dettes assumées avec échéances,
  liste des retraits décidés.
- **Gate** : tout écart critique ou majeur a une décision ; les dettes
  assumées ont un responsable et une date de réexamen.

### Phase 5 — Plan de convergence

- **Actions** : ordonner les convergences en tenant compte des
  dépendances, du risque et de la continuité de service : d'abord ce
  qui réduit un risque ou débloque le reste, ensuite ce qui rapproche
  du périmètre cible, enfin le nettoyage. Chaque étape dit ce qu'elle
  change pour les utilisateurs et comment on revient en arrière.
  Les migrations de données suivent le gabarit `migration-rollout`.
- **Sorties** : plan de convergence séquencé, jalons, critères de
  sortie par étape.
- **Gate** : le plan est tenable avec les ressources réelles ; sinon,
  la cible ou le calendrier est réarbitré, pas le plan maquillé.

### Phase 6 — Remise à niveau documentaire

- **Actions** : écrire ou mettre à jour cadrage et specs pour décrire
  la cible arbitrée et l'existant conforme, selon la convention
  `specifications` et son séquencement ; marquer les documents
  remplacés comme tels ; relire l'ensemble avec `alignment-review`.
- **Sorties** : dossier de cadrage et specs à jour, rapport de revue,
  baseline candidate.
- **Gate** : verdict de revue go ou go avec réserves assumées.

### Phase 7 — Reprise de l'exécution

- **Actions** : figer la baseline, verser le plan de convergence dans
  la planification du projet (`project-lifecycle`), rouvrir le
  développement sur la base recadrée.
- **Sorties** : baseline figée, plan intégré, registres à jour
  (hypothèses, questions ouvertes, décisions, écarts restants).

## Definition of Ready de reprise

L'exécution reprend sur la base recadrée lorsque :

- [ ] l'inventaire de l'existant est relu et ses zones inconnues nommées ;
- [ ] la cible (problème, acteurs, valeur, périmètre, hors périmètre)
      est validée par le porteur ;
- [ ] le registre des écarts est classé, et chaque écart critique ou
      majeur est arbitré ;
- [ ] les dettes assumées ont responsable et échéance de réexamen ;
- [ ] le plan de convergence est séquencé, tenable, et protège la
      continuité de service ;
- [ ] cadrage et specs décrivent la cible arbitrée, pas l'ancien état ;
- [ ] la revue d'alignement a rendu un verdict go, ou go avec réserves
      assumées par écrit ;
- [ ] la baseline de reprise est figée et identifiée.

Comme pour le cadrage initial, un item non satisfait se ferme, se
convertit en risque assumé signé, ou motive de ne pas reprendre —
il ne s'ignore pas.

## Conditions d'arrêt du recadrage

- **Arrêter le projet** : l'audit montre que la cible n'a plus de
  valeur, ou que le réel est irréconciliable avec les obligations
  (sécurité, légal) à un coût soutenable. L'arrêt se planifie :
  utilisateurs informés, données traitées selon les engagements,
  archivage du dossier.
- **Réduire le périmètre** : une partie du réel sert une cible encore
  valable, le reste est retiré ou gelé. C'est l'issue la plus
  fréquente et souvent la plus saine.
- **Reconstruire** : l'écart est tel que converger coûterait plus que
  repartir, données et engagements compris. La reconstruction est un
  nouveau cadrage (`project-framing`) avec migration, pas un
  recadrage déguisé.

## Erreurs et blocages

- Si l'existant n'est pas auditable (accès manquants, données
  inaccessibles), le recadrage le dit et borne ses conclusions à ce
  qui a été vu ; il ne comble pas par des suppositions.
- Si le porteur refuse d'arbitrer les écarts critiques, le rapport les
  énumère comme risques assumés de fait, et la reprise ne peut pas
  prétendre à une baseline saine.
- Le développement courant peut continuer pendant le recadrage sur les
  zones conformes ; il est gelé sur les zones contradictoires en cours
  d'arbitrage, sauf correctif de sécurité.

## Conditions de réussite

Le workflow est terminé lorsque la Definition of Ready de reprise est
satisfaite et la baseline figée, ou lorsqu'une décision d'arrêt,
de réduction ou de reconstruction est prise et tracée. Dans tous les
cas : écarts connus, décisions enregistrées, prochaine étape nommée.
