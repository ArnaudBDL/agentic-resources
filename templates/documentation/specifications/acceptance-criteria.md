# Template — Acceptance Criteria (critères d'acceptation)

## Objectif

Dire, de façon observable et testable, à quoi on reconnaîtra que
chaque capacité est correctement réalisée. Les critères d'acceptation
sont le contrat de vérification entre le cadrage, les specs et
l'exécution : ils alimentent les tests, les recettes et les arbitrages
de fin de chantier.

## Quand l'utiliser

Après les flux et les contrats, avant ou pendant la planification des
tâches. À écrire pour chaque capacité du périmètre, en commençant par
le cœur. Un critère écrit après le code ne vérifie rien : il décrit.

## Format canonique

```markdown
# Critères d'acceptation — [Nom du projet ou du périmètre]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Références : [règles métier, flux, contrats, versions]

## [Capacité ou epic] — [Titre]

### AC-01 — [Titre du critère]

- Trace : [WF-xx, INV-xx, opération de contrat]
- Étant donné : [état initial, acteur, données]
- Quand : [action ou événement]
- Alors : [résultat observable, mesurable]
- Et : [effets de bord observables : notification, trace, état]

### AC-02 — [Cas de refus ou limite]
[…]
```

La forme « étant donné / quand / alors » est recommandée, pas
obligatoire ; ce qui est obligatoire, c'est l'observabilité. Chaque
critère porte un identifiant stable, cité par les tâches et les tests.

## Exemple générique

Capacité : réserver une salle.

- **AC-01 — Réservation confirmée.** Étant donné une salle en
  libre-service et un créneau libre, quand un utilisateur connecté
  soumet une demande valide, alors la réservation existe en statut
  `confirmée`, le créneau apparaît occupé pour les autres, et le
  demandeur reçoit une confirmation.
- **AC-02 — Chevauchement refusé.** Étant donné une réservation
  confirmée de 10 h à 11 h, quand une seconde demande vise 10 h 30 à
  11 h 30 sur la même salle, alors elle est refusée avec le motif
  « créneau occupé » et aucune réservation n'est créée (INV-01).
- **AC-03 — Annulation tardive refusée.** Étant donné une réservation
  confirmée commençant dans 30 minutes, quand le demandeur tente de
  l'annuler, alors l'annulation est refusée et le motif rappelle le
  délai d'1 h.

## Critères de qualité

- Chaque critère est vérifiable par une personne ou un test sans
  interprétation : résultat observable, seuil chiffré si besoin.
- Les refus, limites et concurrences ont leurs critères, au même titre
  que le chemin nominal.
- Chaque critère trace vers un flux, une règle ou un contrat ; un
  critère sans trace signale soit une exigence cachée, soit un doublon.
- Les critères ne prescrivent pas l'implémentation : ils disent le
  résultat, pas le moyen, sauf contrainte cadrée et tracée.
- Le nombre de critères reste proportionné : couvrir les décisions,
  pas énumérer toutes les combinaisons de champs.

## Anti-patterns

- « L'utilisateur peut réserver facilement » : ni observable, ni testable.
- Critère qui recopie le flux entier au lieu de vérifier ses points
  de décision.
- Seuil vague : « réponse rapide », « message clair » sans mesure ni
  exemple de référence.
- Critères écrits pour justifier le code existant, y compris ses défauts.
- Cas limite connu de tous, absent des critères, découvert en recette.

## Definition of Ready

- [ ] Chaque capacité du périmètre a ses critères, nominal et refus.
- [ ] Chaque critère : identifiant stable, trace, résultat observable.
- [ ] Seuils chiffrés là où la qualité se mesure.
- [ ] Aucune prescription d'implémentation non justifiée.
- [ ] Critères relus avec le porteur ou son représentant métier.
