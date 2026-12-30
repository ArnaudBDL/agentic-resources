# Specifications Convention

## Objectif

Définir comment les spécifications opérationnelles d'un projet
s'écrivent, s'enchaînent, se figent et évoluent, pour qu'un
développeur — humain ou agent — puisse construire sans deviner les
règles, et qu'un relecteur puisse vérifier sans relire tout le projet.

Le cadrage (`project-framing`) dit pourquoi et pour qui. Les specs
disent quoi, précisément : règles métier, flux, contrats, critères
d'acceptation. Cette convention gouverne les specs ; les gabarits
vivent dans `templates/documentation/specifications/`.

## Périmètre

S'applique à tout projet qui passe du cadrage à l'exécution, quelle
que soit la stack. La profondeur est proportionnée : un petit outil
interne peut tenir ses specs en deux documents, une plateforme en
aura dix. Ce qui ne change pas : le séquencement, les statuts, la
baseline et le contrôle de changement.

## Les types de specs

| Type | Gabarit | Répond à |
|---|---|---|
| Règles métier | `domain-rules` | Quelles sont les entités, états, invariants, permissions ? |
| Flux opérationnels | `operational-workflows` | Qui fait quoi, dans quel ordre, avec quels cas d'erreur ? |
| Contrats d'interface | `api-contracts` | Qu'échangent les systèmes, avec quels formats et erreurs ? |
| Critères d'acceptation | `acceptance-criteria` | Comment sait-on que c'est fait et correct ? |
| Migration et déploiement progressif | `migration-rollout` | Comment passe-t-on de l'existant à la cible sans casse ? |
| Architecture client | `client-architecture` | Comment les surfaces clientes sont-elles structurées ? |
| Registre des risques externes | `external-risk-register` | Quels risques hors du projet peuvent le frapper ? |
| Contrat de publication inter-systèmes | `cross-system-publication-contract` | Qui publie quoi vers qui, avec quelles garanties ? |
| Revue d'alignement | `alignment-review` | Le dossier est-il cohérent, vu de tous les angles ? |
| Gouvernance de baseline | `spec-baseline-governance` | Quelle version des specs fait foi, et comment change-t-elle ? |

Tous les types ne sont pas requis pour tous les projets. Un type écarté
l'est par décision tracée, pas par oubli : par exemple pas de contrat
de publication s'il n'y a qu'un seul système, pas de migration s'il
n'y a pas d'existant.

## Séquencement

L'ordre d'écriture suit les dépendances logiques, pas l'envie du moment :

1. **Règles métier d'abord.** Entités, états, invariants et permissions
   sont le vocabulaire commun. Tout le reste les cite.
2. **Flux opérationnels ensuite.** Ils orchestrent les règles métier
   dans le temps : déclencheurs, étapes, erreurs, compensations.
3. **Contrats d'interface après les flux.** Un contrat fige un échange
   que les flux ont d'abord rendu nécessaire ; écrire l'API avant les
   flux produit des endpoints orphelins.
4. **Critères d'acceptation après les contrats.** Ils vérifient les
   flux et les contrats ; écrits avant, ils testent des intentions.
5. **Architecture client en dernier parmi les specs de construction.**
   Elle sert les flux et consomme les contrats ; elle ne les précède pas.
6. **En parallèle dès le début** : registre des risques externes et
   gouvernance de baseline, qui accompagnent tout le cycle.
7. **Conditionnels** : migration (s'il y a un existant) et contrat de
   publication (s'il y a plusieurs systèmes) s'écrivent dès que leur
   condition est remplie, après les règles métier qu'ils déplacent ou
   publient.
8. **Revue d'alignement** avant chaque baseline : elle relit l'ensemble,
   elle ne s'écrit pas au fil de l'eau.

Écrire dans le désordre n'est pas interdit, mais une spec écrite avant
ses dépendances est marquée comme provisoire et relue quand ses
dépendances se figent. Les anti-patterns classiques : trop tôt
(spécifier une capacité non cadrée), trop tard (spécifier après le
code, en le décrivant), trop vague (intentions sans règles), trop
détaillé (pseudo-code déguisé en spec).

## Statuts d'une spec

Chaque document de spec porte un statut explicite en tête :

- **Brouillon** : en écriture, ne fait pas foi, peut changer sans
  contrôle.
- **En revue** : candidat à baseline, relu selon `alignment-review` ;
  les changements passent par les findings de la revue.
- **Baseline** : fait foi pour l'exécution ; tout changement passe par
  le contrôle de changement ci-dessous.
- **Remplacée** : supplantée par une version ou un document plus récent,
  conservée pour l'historique avec un pointeur vers son successeur.
- **Abandonnée** : le sujet est sorti du périmètre ; conservée avec le
  motif, pour ne pas être réinventée plus tard.

Un document sans statut est un brouillon, quoi qu'il contienne. Le
statut, la date et la version figurent en tête de chaque spec.

## Baseline

Une baseline est un ensemble cohérent de specs figées ensemble, à un
instant donné, pour un périmètre donné (par exemple le MVP, ou une
version). Elle est identifiée par un nom ou un numéro, datée, et
accompagnée du rapport de revue d'alignement qui l'a validée.

- On ne fige pas une spec isolée au milieu de specs mouvantes : la
  baseline est l'unité de cohérence.
- Le code construit contre une baseline cite son identifiant ; un écart
  entre code et baseline est soit un bug, soit un changement de spec
  non passé par le contrôle — les deux se traitent, aucun ne se tolère
  en silence.
- Le gabarit `spec-baseline-governance` détaille le registre des
  baselines et leur cycle de vie dans le projet.

## Contrôle de changement

Après baseline, tout changement de spec suit le même chemin, quelle
que soit sa taille :

1. **Proposer** : décrire le changement, son motif, les documents et
   capacités touchés.
2. **Évaluer l'impact** : règles, flux, contrats, critères, code déjà
   construit, données existantes, engagements envers les utilisateurs.
3. **Arbitrer** : le porteur décide (`human-in-the-loop`) ; l'arbitrage
   est enregistré comme décision si le changement est structurant
   (`decision-recording`).
4. **Appliquer partout** : mettre à jour toutes les specs touchées dans
   le même cycle — une règle changée dans les règles métier mais pas
   dans les critères d'acceptation crée deux vérités.
5. **Re-baseliner** : nouvelle baseline ou amendement daté de
   l'existante, selon l'ampleur ; le rapport de revue est mis à jour
   si le changement touche la cohérence d'ensemble.

Un changement urgent (incident, obligation légale) peut précéder sa
documentation de quelques heures, jamais de quelques semaines : la
spec est régularisée dans le même cycle de travail et le retard est
signalé.

## Précédence documentaire

En cas de contradiction entre documents, l'ordre de préséance par
défaut est le suivant, du plus fort au plus faible :

1. Les obligations légales et contractuelles applicables.
2. Les décisions enregistrées et non révisées (`decision-recording`).
3. Le dossier de cadrage en baseline (problème, acteurs, périmètre).
4. Les règles métier en baseline.
5. Les flux opérationnels, puis les contrats d'interface.
6. Les critères d'acceptation.
7. L'architecture client et les documents de conception.
8. Le code et son comportement observé.
9. Les brouillons, notes et échanges informels.

La précédence sert à trancher vite, pas à dispenser de corriger : toute
contradiction relevée devient un finding (`alignment-review`) et le
document perdant est corrigé. Si le code contredit une spec en
baseline, on ne « corrige » pas la spec pour décrire le code sans
arbitrage : c'est précisément le cas que le contrôle de changement
existe pour traiter.

Un projet peut adapter cet ordre ; l'ordre retenu est alors écrit dans
sa gouvernance de baseline.

## Definition of Ready par type de spec

Une spec est prête à entrer en baseline lorsque, en plus des règles
communes (statut, date, version, vocabulaire aligné sur les règles
métier, questions ouvertes au registre) :

- **Règles métier** : chaque entité cœur a ses états et transitions ;
  invariants et permissions sont énoncés sans exception implicite ;
  règles de suppression et de conservation sont dites.
- **Flux opérationnels** : chaque flux a un déclencheur, un acteur,
  des étapes, des cas d'erreur et une issue ; aucun flux ne suppose
  une règle absente des règles métier.
- **Contrats d'interface** : chaque échange a formats, erreurs,
  authentification, idempotence et versionnement définis ; chaque
  endpoint ou message trace vers un flux.
- **Critères d'acceptation** : chaque critère est observable et
  testable sans interprétation ; les cas limites et refus sont
  couverts, pas seulement le chemin nominal.
- **Migration** : source, cible, règles de transformation, répétition,
  retour arrière et critères de bascule sont définis et testables.
- **Architecture client** : couches, responsabilités, gestion d'état,
  mode dégradé et conventions inter-surfaces sont énoncés sans
  recopier les contrats.
- **Risques externes** : chaque risque a un signal avant-coureur, un
  impact, une mitigation et un responsable de surveillance.
- **Publication inter-systèmes** : émetteur, récepteurs, garanties de
  livraison, ordre, rejeu et propriété des données sont contractuels.
- **Revue d'alignement** : verdict rendu, findings classés, réserves
  assumées par écrit le cas échéant.
- **Gouvernance de baseline** : registre des baselines à jour, ordre
  de précédence écrit, processus de changement connu des contributeurs.

## Règles d'écriture

- **Vocabulaire unique** : les noms d'entités, d'états et d'actions
  viennent des règles métier et ne changent pas d'un document à l'autre.
- **Observable** : une spec énonce des comportements et des règles
  vérifiables, pas des intentions (« doit être intuitif » n'est pas
  une spec).
- **Sans implémentation prématurée** : la spec ne choisit ni framework,
  ni schéma de base de données, ni nom de fonction, sauf si c'est une
  contrainte cadrée et tracée comme décision.
- **Exemples génériques** : les exemples illustrent la règle avec des
  cas neutres ; un exemple ne crée pas d'exigence.
- **Questions ouvertes visibles** : une inconnue dans une spec est
  marquée comme telle et versée au registre, jamais comblée par une
  valeur inventée.
- **Traçabilité** : chaque élément significatif porte un identifiant
  stable (règle, flux, critère) citable depuis les autres documents,
  les tâches et les tests.

## Résultat attendu

- Des specs écrites dans l'ordre de leurs dépendances, avec statuts
  explicites.
- Des baselines cohérentes, relues, qui font foi pour l'exécution.
- Des changements contrôlés, appliqués partout dans le même cycle.
- Des contradictions tranchées par précédence, puis corrigées.
