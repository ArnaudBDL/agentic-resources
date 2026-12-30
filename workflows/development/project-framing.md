# Project Framing Workflow

## Objectif

Coordonner le cadrage d'un projet, depuis une idée ou une demande floue
jusqu'à un dossier prêt à passer en spécifications puis en exécution :
problème compris, utilisateurs identifiés, valeur formulée, périmètre
arbitré, risques nommés, décisions tracées.

Ce workflow orchestre des capacités spécialisées. Il ne les remplace pas :

- la compréhension du contexte existant relève de la convention
  `project-discovery` ;
- l'analyse et la clarification des besoins relèvent du skill
  `requirements-analysis` ;
- la conduite des entretiens relève du skill `framing-interview` ;
- la revue transverse relève du skill `alignment-review` ;
- la conception technique relève du skill `architecture-design` ;
- les règles d'écriture et de gouvernance des specs relèvent de la
  convention `specifications`.

Le cadrage produit des décisions et des documents, pas du code. Aucune
implémentation ne démarre avant le gate de Definition of Ready (phase 12),
sauf prototype explicitement décidé pour valider une hypothèse.

## Déclencheurs

- Nouvelle idée de produit, de service ou d'application à cadrer.
- Demande client ou interne dont le périmètre n'est pas encore arbitré.
- Projet existant dont le cadrage est absent ou périmé : utiliser alors
  le workflow `project-reframing`, qui réutilise les phases ci-dessous
  après audit de l'existant.
- Pivot majeur : changement de cible, de modèle ou de périmètre.

## Entrées

Selon leur disponibilité :

- l'expression initiale du besoin, même informelle ;
- le contexte du porteur : organisation, contraintes, échéances, budget ;
- les documents, produits ou systèmes existants pertinents ;
- les décisions déjà acceptées, qui ne sont pas rediscutées sans motif ;
- les contraintes connues : réglementaires, techniques, calendaires.

Une entrée absente n'est jamais inventée. Elle devient une question
ouverte ou une hypothèse explicite, avec un responsable et une échéance
de résolution.

## Principes

1. **Non-invention.** Tout fait non vérifié est marqué comme hypothèse.
   Une proposition de l'agent n'est jamais présentée comme une exigence
   acceptée.
2. **Problème avant solution.** Aucune capacité n'est retenue sans le
   problème qu'elle résout et l'utilisateur qu'elle sert.
3. **Proportionnalité.** La profondeur du cadrage suit l'enjeu : un outil
   interne simple ne reçoit pas le dossier d'une plateforme régulée.
   Chaque phase peut être allégée, mais son allègement est décidé et
   tracé, pas subi.
4. **Décisions tracées.** Tout arbitrage structurant est enregistré selon
   la convention `decision-recording` : contexte, options, décision,
   conséquences.
5. **Questions ouvertes visibles.** Le registre des questions ouvertes
   est un livrable permanent, pas un brouillon qu'on oublie.
6. **Validation humaine.** Les gates et arbitrages suivent la policy
   `human-in-the-loop` : l'agent propose, le porteur tranche.

## Vue d'ensemble des phases

| # | Phase | Question centrale | Sortie principale |
|---|---|---|---|
| 0 | Qualifier | De quel type de projet s'agit-il ? | Fiche de qualification |
| 1 | Interview | Que sait-on, que manque-t-il ? | Compte rendu d'interview, questions ouvertes |
| 2 | Problème et hypothèses | Quel problème, pour qui, prouvé comment ? | Énoncé du problème, registre d'hypothèses |
| 3 | Utilisateurs | Qui sont les acteurs et leurs besoins réels ? | Cartographie des acteurs |
| 4 | Valeur et modèle | Quelle valeur, quel modèle économique ? | Proposition de valeur, modèle |
| 5 | Capacités cœur | Que doit faire le système, et ne pas faire ? | Liste des capacités, périmètre MVP |
| 6 | Expérience | Comment l'utilisateur vit-il le parcours ? | Parcours cibles, principes UX |
| 7 | Architecture | Comment le système est-il structuré ? | Architecture de principe, décisions |
| 8 | Sécurité, privacy, legal | Quels risques et obligations ? | Exigences de sécurité et de conformité |
| 9 | Delivery et opérations | Comment livre-t-on et exploite-t-on ? | Stratégie de livraison et d'exploitation |
| 10 | Finance et gouvernance | Combien, qui décide, qui porte ? | Budget cadre, gouvernance |
| 11 | Revue multi-rôles | Que voient les autres points de vue ? | Rapport de revue, verdict |
| 12 | Definition of Ready | Peut-on exécuter sans deviner ? | Dossier prêt, ou écarts à fermer |

Les phases sont ordonnées mais itératives : une découverte en phase 8
peut rouvrir la phase 5. Le retour arrière est normal ; il est tracé
comme une révision, pas comme un échec.

## Phases détaillées

### Phase 0 — Qualifier

- **Entrées** : demande initiale, contexte du porteur.
- **Actions** : déterminer la nature du projet (produit, outil interne,
  refonte, extension, migration), son horizon, son niveau de risque,
  ses contraintes dures (date, budget, réglementation, existant imposé),
  et la profondeur de cadrage proportionnée.
- **Sorties** : fiche de qualification (nature, enjeu, contraintes,
  profondeur retenue, rôles d'interview à activer).
- **Gate** : le porteur confirme la nature du projet et la profondeur.
  Si le projet est en réalité une simple tâche d'exécution, sortir du
  workflow et traiter la tâche directement.

### Phase 1 — Interview de cadrage

- **Entrées** : fiche de qualification, documents existants relus selon
  `project-discovery`.
- **Actions** : conduire l'interview selon le skill `framing-interview`,
  y compris l'interview multi-points de vue : noyau de rôles toujours
  présent, rôles optionnels activés selon la qualification.
- **Sorties** : compte rendu structuré par thème, registre des questions
  ouvertes, liste des contradictions relevées entre points de vue.
- **Gate** : aucune question bloquante sans responsable ni échéance ;
  les contradictions sont soit arbitrées, soit explicitement reportées
  à une phase nommée.

### Phase 2 — Problème et hypothèses

- **Entrées** : compte rendu d'interview.
- **Actions** : formuler le problème en termes observables (qui souffre
  de quoi, à quelle fréquence, avec quel coût), distinguer faits,
  hypothèses et opinions, ouvrir le registre d'hypothèses avec pour
  chacune un moyen de validation et un critère d'invalidation.
- **Sorties** : énoncé du problème, registre d'hypothèses, plan de
  validation des hypothèses critiques.
- **Gate** : le problème est formulé sans mentionner la solution ;
  chaque hypothèse critique a un test prévu ou est assumée comme risque.

### Phase 3 — Utilisateurs et parties prenantes

- **Entrées** : énoncé du problème.
- **Actions** : cartographier utilisateurs finaux, clients (ceux qui
  paient ou décident, distincts des utilisateurs), administrateurs,
  parties prenantes indirectes ; décrire pour chaque acteur son besoin
  réel, son contexte d'usage, ses contraintes (accessibilité, langue,
  équipement, niveau de compétence).
- **Sorties** : cartographie des acteurs, besoins par acteur, conflits
  d'intérêts entre acteurs.
- **Gate** : chaque capacité envisagée plus tard devra se rattacher à
  un acteur de cette carte ; aucun acteur « tout le monde ».

### Phase 4 — Valeur et modèle

- **Entrées** : problème, acteurs.
- **Actions** : formuler la proposition de valeur par acteur principal,
  les alternatives actuelles (y compris ne rien faire), le modèle
  économique ou, pour un outil interne, le gain attendu et son mode de
  mesure ; identifier ce qui rend l'offre défendable ou simplement utile.
- **Sorties** : proposition de valeur, modèle économique ou de gain,
  indicateurs de succès mesurables.
- **Gate** : au moins un indicateur de succès est mesurable avant/après ;
  le modèle ne repose pas sur une hypothèse critique non validée sans
  que ce soit dit.

### Phase 5 — Capacités cœur et périmètre

- **Entrées** : valeur, acteurs, hypothèses.
- **Actions** : lister les capacités (ce que le système permet de faire,
  sans détail d'écran ni de technique), les classer cœur / secondaire /
  hors périmètre, définir le périmètre minimal viable qui délivre la
  valeur, appliquer `requirements-analysis` pour clarifier chaque
  capacité retenue et ses critères d'acceptation de principe.
- **Sorties** : liste des capacités priorisées, périmètre MVP, hors
  périmètre explicite, exigences et contraintes clarifiées.
- **Gate** : le hors périmètre est écrit, pas seulement pensé ; chaque
  capacité cœur trace vers un acteur et un élément de valeur.

### Phase 6 — Expérience cible

- **Entrées** : capacités, acteurs.
- **Actions** : décrire les parcours principaux de bout en bout, les
  moments critiques (premier usage, erreur, attente, abandon), les
  principes d'expérience (ton, accessibilité, langues, canaux), les
  états dégradés acceptables.
- **Sorties** : parcours cibles, principes UX, exigences d'accessibilité
  et d'internationalisation le cas échéant.
- **Gate** : chaque capacité cœur apparaît dans au moins un parcours ;
  les parcours d'erreur et d'abandon existent, pas seulement le chemin
  nominal.

### Phase 7 — Architecture de principe

- **Entrées** : capacités, parcours, contraintes.
- **Actions** : mobiliser `architecture-design` pour les composants,
  frontières, flux de données et intégrations ; identifier les
  dépendances externes et fournisseurs critiques ; enregistrer les
  décisions structurantes selon `decision-recording`.
- **Sorties** : architecture de principe, carte des dépendances,
  décisions d'architecture, risques techniques.
- **Gate** : aucune dépendance critique sans alternative ou plan de
  sortie envisagé ; les choix irréversibles sont identifiés comme tels.

### Phase 8 — Sécurité, privacy et legal

- **Entrées** : architecture, acteurs, données manipulées.
- **Actions** : inventorier les données (nature, sensibilité, durée de
  conservation), les obligations applicables, les menaces principales,
  les exigences d'authentification et d'autorisation, la propriété
  intellectuelle des contenus et du code, les engagements contractuels
  envers les utilisateurs.
- **Sorties** : exigences de sécurité et de conformité, registre des
  données, points juridiques à faire valider par un professionnel.
- **Gate** : les données sensibles sont nommées et leur traitement est
  cadré ; l'agent signale les sujets juridiques sans se substituer à
  un avis professionnel.

### Phase 9 — Delivery et opérations

- **Entrées** : architecture, périmètre.
- **Actions** : définir comment le système sera livré (environnements,
  déploiement, mises à jour), exploité (supervision, sauvegardes,
  incidents), supporté (canaux, délais, documentation utilisateur) et
  fait évoluer ; prévoir la publication sur les canaux de distribution
  concernés et leurs délais de validation externes.
- **Sorties** : stratégie de livraison, exigences d'exploitation et de
  support, contraintes de calendrier externe.
- **Gate** : l'exploitation a un responsable nommé ; les délais externes
  incompressibles sont dans le calendrier, pas découverts plus tard.

### Phase 10 — Finance et gouvernance

- **Entrées** : périmètre, architecture, delivery.
- **Actions** : estimer les coûts de construction et de fonctionnement
  (ordres de grandeur assumés comme tels), identifier qui finance, qui
  décide, qui valide, qui porte le risque ; définir les jalons de
  décision et les critères d'arrêt ou de pivot (phase « conditions
  d'arrêt » ci-dessous).
- **Sorties** : budget cadre, gouvernance (rôles de décision), jalons,
  critères d'arrêt/pivot.
- **Gate** : le financeur a vu le budget cadre et les critères d'arrêt ;
  aucune décision structurante sans décideur nommé.

### Phase 11 — Revue multi-rôles et alignement

- **Entrées** : l'ensemble du dossier de cadrage.
- **Actions** : appliquer le skill `alignment-review` : cohérence
  inter-documents et revue depuis les points de vue retenus en phase 0,
  avec sévérités et verdict.
- **Sorties** : rapport de revue (findings classés), verdict go /
  go avec réserves / no-go, actions de correction.
- **Gate** : aucun finding critique ouvert sans arbitrage du porteur ;
  les réserves acceptées sont tracées comme risques assumés.

### Phase 12 — Definition of Ready

- **Entrées** : dossier corrigé après revue.
- **Actions** : vérifier la checklist de readiness ci-dessous, figer la
  baseline du dossier, passer le relais à la spécification
  (convention `specifications`) puis à la planification
  (`project-lifecycle`).
- **Sorties** : dossier de cadrage en baseline, liste des écarts
  éventuels avec plan de fermeture, ou décision explicite de ne pas
  poursuivre.

## Definition of Done d'un document de cadrage

Un document de phase est terminé lorsque :

- son objectif et son périmètre sont énoncés en tête ;
- faits, hypothèses et décisions y sont distingués ;
- les questions ouvertes qu'il soulève sont au registre, avec
  responsable et échéance ;
- il ne contredit aucun document déjà validé, ou la contradiction est
  signalée et arbitrée ;
- le porteur l'a relu ou a explicitement délégué la relecture ;
- il est daté et versionné, et ses changements ultérieurs passeront par
  le contrôle de changement de la convention `specifications`.

## Definition of Ready du dossier

Le dossier est prêt pour l'exécution lorsque :

- [ ] le problème et les acteurs sont formulés et validés ;
- [ ] la valeur et au moins un indicateur de succès sont mesurables ;
- [ ] le périmètre MVP et le hors périmètre sont écrits ;
- [ ] les capacités cœur sont clarifiées avec critères d'acceptation
      de principe (`requirements-analysis`) ;
- [ ] l'architecture de principe et ses décisions sont enregistrées ;
- [ ] données sensibles, obligations et exigences de sécurité sont
      cadrées ;
- [ ] livraison, exploitation et support ont des responsables ;
- [ ] budget cadre, gouvernance et critères d'arrêt sont validés par
      le financeur ;
- [ ] la revue multi-rôles a rendu un verdict go, ou go avec réserves
      assumées par écrit ;
- [ ] aucune question ouverte bloquante ne subsiste sans responsable
      ni échéance ;
- [ ] les hypothèses critiques sont validées ou assumées comme risques.

Un item non satisfait n'interdit pas toujours d'avancer : il doit être
soit fermé, soit converti en risque assumé signé par le porteur, soit
motiver un no-go. Ce qui est interdit, c'est de l'ignorer.

## Conditions d'arrêt et de pivot

Définies en phase 10, revues à chaque gate. Signaux typiques :

- **Arrêt** : hypothèse critique invalidée sans alternative ; coût
  prévisionnel supérieur à la valeur plausible ; obligation légale
  incompatible avec le modèle ; financeur ou porteur défaillant ;
  dépendance critique disparue sans remplaçant.
- **Pivot** : problème réel mais cible différente ; valeur confirmée
  sur un sous-périmètre seulement ; canal de distribution fermé mais
  autre canal viable ; capacité cœur faisable à condition de changer
  de modèle.
- **Accélération** : validation plus forte qu'attendu, fenêtre de
  marché ou réglementaire qui se referme, partenaire prêt à s'engager.

Un arrêt décidé proprement est un résultat du cadrage, pas un échec :
le dossier, les hypothèses testées et les décisions restent capitalisés.

## Registres permanents

Trois registres accompagnent tout le workflow et survivent au cadrage :

1. **Hypothèses** : énoncé, criticité, moyen de validation, statut
   (à valider / validée / invalidée / assumée).
2. **Questions ouvertes** : question, phase concernée, responsable,
   échéance, caractère bloquant ou non.
3. **Décisions** : selon `decision-recording` et le schéma de décision
   du dépôt (`decision-schema`).

## Erreurs et blocages

- Une phase bloquée par une information manquante ne bloque que les
  phases qui en dépendent ; les travaux indépendants continuent.
- Un désaccord entre points de vue n'est pas tranché par l'agent :
  il est formulé, chiffré si possible, et soumis au porteur
  (`human-in-the-loop`).
- Si le porteur veut sauter le cadrage et exécuter directement,
  l'agent signale les risques, trace la décision et bascule sur
  `project-lifecycle` sans prétendre que le cadrage a eu lieu.

## Conditions de réussite

Le workflow est terminé lorsque le dossier passe la Definition of
Ready, ou lorsqu'une décision d'arrêt/pivot est prise et tracée.
Dans les deux cas : questions ouvertes à jour, décisions enregistrées,
prochaine étape nommée avec son responsable.
