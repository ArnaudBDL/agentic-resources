---
name: alignment-review
description: "Relit un dossier de cadrage, un PRD, une RFC, une architecture ou des specs de feature pour vérifier la cohérence entre documents et depuis plusieurs points de vue, avec findings classés critique/haute/moyenne/basse et verdict go/no-go. À utiliser avant de valider un cadrage, d'accepter une spec, lors d'un recadrage ou d'une reprise de projet. Alignment / design review for framing documents and specifications, coherence check before implementation."
statut: draft
---

# Alignment Review — revue d'alignement

> Statut : draft / expérimental. À relire et arbitrer avant de passer
> en ressource active.

## Objectif

Vérifier qu'un ensemble de documents raconte le même projet, et que
ce projet tient debout vu depuis plusieurs points de vue. Deux
revues en une, qui se renforcent :

1. **Alignement inter-documents** : contradictions, trous, doublons
   et dérives entre PRD, RFC, architecture, domaine, specs de
   feature, contrats et ADR.
2. **Revue multi-points de vue condensée** : relecture depuis les
   lentilles pertinentes (patron, utilisateur, développeur, sécurité,
   chef de produit, UX, juriste si données sensibles, optionnels
   selon le projet), chacune cherchant ce qui la ferait échouer.

La revue produit des findings classés et un verdict. Elle ne réécrit
pas les documents à la place de leurs auteurs et n'arbitre pas : les
arbitrages appartiennent au porteur.

## Entrées

- Le dossier à relire, dans sa version candidate : PRD, RFC,
  architecture, `docs/domain/`, specs de feature, contrats
  machine-lisibles, ADR.
- Les registres : hypothèses, questions ouvertes, risques.
- Le motif : validation du cadrage (temps 4 de `project-framing`),
  acceptation d'une spec de tranche, recadrage, reprise, doute
  ponctuel.
- La profondeur visée, proportionnée à l'enjeu (express / standard /
  complète, comme `framing-interview`).

Un document attendu absent est un finding, pas une raison d'arrêter
— sauf si l'absence rend la revue impossible, ce qui se dit
explicitement.

## Méthode

### 1. Cartographier le dossier

Lister les documents présents, leur statut (brouillon / en revue /
acceptée / remplacée / abandonnée), leur date et leur rôle.
Identifier les manquants au regard de `project-framing` et de la
convention `specifications`. Toute la suite se réfère à cette carte :
un finding cite toujours les documents et sections concernés, avec
des références vérifiables — jamais un constat de mémoire.

### 2. Contrôles automatisables d'abord

Avant la lecture humaine, lancer ce qui peut l'être : liens morts,
lint des contrats OpenAPI/AsyncAPI/JSON Schema, tests de contrat,
cohérence des identifiants cités (CAP/EXG/CA/INV/ADR existent-ils ?),
statuts et dates présents, vocabulaire du domaine employé tel quel.
Un contrôle automatisable qui échoue est un finding comme un autre,
avec sa sortie citée. Ne pas faire à la main ce qu'une commande
vérifie mieux.

### 3. Alignement inter-documents

- **Traçabilité descendante** : chaque capacité du PRD trace vers un
  acteur et un élément de valeur ; chaque spec de feature vers une
  capacité ; chaque critère d'acceptation vers une exigence ; chaque
  exigence vers des tests ou un moyen de vérification.
- **Traçabilité ascendante** : aucun élément de spec, de contrat ou
  d'architecture ne sert un besoin absent du PRD (fonctionnalité
  orpheline, dérive de périmètre).
- **Vocabulaire** : même concept, même nom partout, conforme à
  `docs/domain/`. Synonymes sauvages et homonymes sont des findings :
  ils deviendront des bugs ou des malentendus contractuels.
- **États et règles** : états d'une entité et transitions identiques
  dans le domaine, les specs, les contrats et les critères.
- **Chiffres** : volumes, délais, seuils, prix, quotas concordent
  entre documents ; un chiffre sans source est signalé comme
  hypothèse.
- **Décisions** : aucun ADR accepté contredit par un document plus
  récent sans ADR de supersession ; aucune décision structurante
  appliquée sans être enregistrée.
- **Contrats et tests** : les contrats machine-lisibles et les tests
  exécutables priment sur la prose pour le constat (voir précédence
  dans `specifications`) ; toute divergence prose/contrat/test est
  un finding à arbitrer, pas une correction silencieuse.
- **Hypothèses et questions ouvertes** : statuts à jour, bloquantes
  avec responsable et échéance, rien disparu silencieusement. Les
  hypothèses issues d'un proxy utilisateur sont marquées comme
  telles, avec leur validation prévue — proxy ≠ preuve.
- **Hors périmètre** : ce qui est déclaré hors périmètre
  n'apparaît pas, même en filigrane, dans les specs ou les
  parcours.

### 4. Revue multi-points de vue condensée

Chaque lentille relit avec sa question directrice. Noyau toujours
présent ; juriste dès que données sensibles, engagements ou argent ;
optionnels sur les mêmes critères que `framing-interview`. La
sélection retenue est écrite en tête du rapport, avec le motif
d'activation ou de non-activation de chaque optionnel : une revue
qui n'a pas regardé depuis un angle pertinent doit le dire.

| Lentille | Question directrice |
|---|---|
| Patron | Ce dossier décrit-il le projet que je veux porter, contraintes non négociables respectées, budget et critères d'arrêt tenables ? |
| Utilisateur | Puis-je accomplir mon parcours principal, y compris quand je me trompe ? *(Et : qu'est-ce qui repose sur un proxy non validé ?)* |
| Développeur | Puis-je construire sans deviner règles, états et cas limites ? Stacks et versions sont-elles décidées et tracées ? |
| Sécurité | Où sont les abus, les fuites et les traces manquantes ? |
| Chef de produit | Périmètre cohérent et priorisé, hors périmètre tenu, tranches ordonnées par valeur et risque ? |
| UX designer | Parcours, états vides et erreurs pensés, accessibles, dans les bonnes langues ? |
| Juriste | Quelles obligations et quels engagements ce dossier crée-t-il, et sont-ils tenables ? |
| Comptable | L'argent est-il traçable : prix, taxes, pièces, remboursements ? |
| Client | Pourquoi paierais-je, et qu'est-ce qui me ferait partir ? |
| Marketing | La promesse publique est-elle tenue par le produit décrit ? |
| Investisseur | Les hypothèses qui tuent le projet sont-elles nommées et testées ? |
| Opérations | Puis-je déployer, superviser, sauvegarder, restaurer, revenir en arrière ? |
| Support | Puis-je diagnostiquer et aider sans demander de secrets ? |
| Données | Sources de vérité, historisation, qualité et exports sont-ils définis ? |
| Conformité | Obligations listées avec responsables et preuves ? |

Un rôle ne produit de findings que dans son angle. Les doublons
entre lentilles sont fusionnés en citant les lentilles concernées :
un même problème vu par trois angles est plus grave, pas trois fois
le même finding.

### 5. Classer, puis conclure

Chaque finding reçoit une sévérité, puis le verdict est rendu, avec
les actions de correction proposées (document à corriger,
responsable suggéré, échéance suggérée).

## Sévérités

Vocabulaire unique, à employer tel quel partout :

- **Critique** : bloque l'exécution ou crée un risque majeur.
  Exemples : contradiction sur une règle métier cœur, donnée
  sensible sans traitement cadré, capacité cœur sans acteur, ADR
  contredit, obligation légale ignorée, contrat cassant sans
  préavis. Un finding critique ouvert interdit le verdict go.
- **Haute** : causera un retravail significatif ou un échec probable
  si on avance ainsi. Exemples : état d'entité incohérent entre
  specs, hypothèse critique sans plan de validation, exploitation
  sans responsable, chiffre clé sans source, proxy utilisateur
  présenté comme preuve. Compatible avec un go avec réserves
  seulement si le porteur assume le risque par écrit.
- **Moyenne** : gêne réelle mais corrigeable en cours de route sans
  retravail majeur. Exemples : vocabulaire incohérent sur un
  concept secondaire, parcours d'erreur incomplet, question ouverte
  non bloquante sans échéance.
- **Basse** : forme, clarté, confort de lecture. Exemples : section
  mal placée, exemple daté, lien mort. À corriger quand on touche
  le document, sans en faire un chantier.

La sévérité juge l'impact si on ne corrige pas, pas l'effort de
correction. Un finding facile à corriger peut être critique. Ne pas
gonfler les sévérités pour se faire entendre, ni les dégonfler pour
faire plaisir.

## Format de sortie (intégré au skill)

Il n'y a pas de gabarit séparé pour le rapport : le format ci-dessous
fait foi. Le rapport est daté, conservé avec le dossier relu (par
exemple `docs/revues/AAAA-MM-JJ-revue-<périmètre>.md`), et référencé
depuis l'issue ou la PR de validation.

```markdown
# Revue d'alignement — [Projet / périmètre] — [AAAA-MM-JJ]

- Motif : [validation cadrage | acceptation spec | recadrage | reprise]
- Périmètre relu : [documents + statuts + dates/commits]
- Lentilles activées : [noyau + optionnels et motifs ; écartées et motifs]
- Contrôles automatisables lancés : [commandes et résultats résumés]
- Limites de la revue : [documents non fournis, angles non couverts]

## Verdict : go | go avec réserves | no-go

[Motivation en quelques lignes. Réserves énumérées ici si go avec
réserves, avec échéance de réexamen. Findings bloquants nommés si
no-go, et ce qui les fermerait.]

## Findings

### [ALN-001] [Titre court du problème]

- Sévérité : critique | haute | moyenne | basse
- Lentilles concernées : [lentille(s) qui l'ont relevé]
- Documents : [document + section, pour chaque source citée]
- Constat : [ce qui est écrit, cité ou résumé fidèlement, avec
  référence vérifiable]
- Problème : [pourquoi c'est un problème, conséquence si non corrigé]
- Correction proposée : [action concrète, document à modifier]
- Arbitrage requis : oui | non — [si oui, les options et ce que
  chacune sacrifie]

## Points forts constatés

[Ce qui est cohérent et ne doit pas être cassé par les corrections.]

## Questions ouvertes nouvelles

[À verser au registre : question, responsable suggéré, échéance,
caractère bloquant.]

## Actions proposées

| # | Action | Document | Responsable suggéré | Échéance suggérée |
|---|---|---|---|---|
| 1 | […] | […] | […] | […] |
```

Règles du format : findings classés par sévérité décroissante ; un
finding = un problème ; pas de finding sans document cité ; pas de
critique sans conséquence énoncée ; les constats citent le dossier,
ils ne le paraphrasent pas de mémoire.

## Verdict

- **Go** : aucun finding critique ni haute ouvert ; moyennes et
  basses listées avec un plan de correction qui ne bloque pas.
- **Go avec réserves** : aucun critique ouvert ; des hautes
  subsistent mais le porteur les assume par écrit comme risques,
  avec échéance de réexamen. Les réserves sont énumérées dans le
  verdict, pas noyées dans le rapport.
- **No-go** : au moins un critique ouvert, ou un ensemble de hautes
  qui rend l'exécution hasardeuse. Le verdict nomme les findings
  bloquants et ce qui les fermerait.

Le verdict est une recommandation argumentée ; avancer malgré un
no-go appartient au porteur, tracé comme décision avec les risques
assumés.

## Contraintes

- Ne pas inventer de contenu absent du dossier pour le critiquer ou
  le défendre : l'absence se constate, elle ne se remplit pas.
- Ne pas réécrire les documents relus pendant la revue ; proposer
  les corrections, laisser leurs auteurs ou le porteur les
  appliquer.
- Ne pas rendre d'avis juridique, comptable ou fiscal : signaler
  les sujets à valider, rien de plus.
- Signaler les limites : documents non fournis, angles non
  couverts, compétences absentes, contrôles non lançables.
- Proportionner : une revue express d'une petite spec tient en une
  page ; ne pas produire un rapport complet pour un changement
  trivial, ni une revue express pour un cadrage à enjeu.

## Résultat attendu

- Un rapport au format ci-dessus, verdict motivé en tête.
- Des findings cités, classés critique/haute/moyenne/basse,
  corrigeables, arbitrages formulés.
- Les réserves et risques assumés explicites si le verdict est
  conditionnel.
- Le dossier prêt à valider, ou la liste exacte de ce qui l'en
  sépare.
