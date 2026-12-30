# Template — Domain Rules (règles métier)

## Objectif

Fixer le vocabulaire et les lois du domaine : entités, états,
transitions, invariants, permissions et règles de validation. C'est la
première spec écrite (convention `specifications`) et celle que toutes
les autres citent. Si une règle n'est pas ici, elle n'existe pas —
elle est devinée, différemment, par chaque lecteur.

## Quand l'utiliser

Toujours, dès qu'un projet manipule des objets métier avec un cycle de
vie ou des règles. Même un petit outil gagne à nommer ses entités et
leurs états avant ses écrans. À mettre à jour à chaque changement de
règle, via le contrôle de changement.

## Format canonique

```markdown
# Règles métier — [Nom du projet ou du domaine]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Sources : [dossier de cadrage, décisions citées]

## Taxonomie métier

- **[Entité]** : [définition en une phrase, sans technique].
  Identifiant : [nature de l'identifiant]. Propriétaire : [acteur].
- **[Entité]** : […]

## Relations et cardinalités

- [Entité A] [1..n] — [0..n] [Entité B] : [règle, ex. une réservation
  concerne exactement une salle].
- [Suppression de A entraîne / interdit / archive B.]

## États et transitions

### [Entité].statut

| État | Signification | Entrée depuis | Sortie vers | Qui peut déclencher |
|---|---|---|---|---|
| [état] | […] | [états ou création] | [états] | [rôle / système] |

Transitions interdites : [toute transition non listée est interdite,
ou liste explicite des interdits notables].

## Rôles et permissions

| Action | [Rôle 1] | [Rôle 2] | [Rôle 3] |
|---|---|---|---|
| [créer / modifier / annuler / consulter…] | oui | non | [condition] |

## Invariants

- INV-01 : [règle toujours vraie, énoncée de façon vérifiable].
- INV-02 : […]

## Règles de validation métier

- VAL-01 : [champ ou combinaison] — [règle, bornes, message attendu].
- […]

## Règles de suppression et de conservation

- [Entité] : suppression [physique / logique / interdite], conditions,
  durée de conservation, sort des données liées.

## Périmètre et limites assumées

- Hors périmètre : [règles ou entités explicitement exclues].
- Questions ouvertes : [renvoi au registre, avec identifiants].
```

## Exemple générique

Réservation de salles partagées :

- **Salle** : espace réservable, capacité et équipements décrits.
  **Réservation** : créneau détenu par un utilisateur sur une salle.
- Une réservation concerne exactement une salle et un demandeur ;
  une salle peut porter plusieurs réservations non chevauchantes.
- `Réservation.statut` : `demandée` → `confirmée` ou `refusée` ;
  `confirmée` → `annulée` (par le demandeur, jusqu'à 1 h avant) ou
  `terminée` (par le système, après le créneau). Aucun retour depuis
  `annulée` ou `terminée`.
- INV-01 : deux réservations confirmées sur la même salle ne se
  chevauchent jamais, marges de préparation comprises.
- Suppression : une salle ayant des réservations futures ne peut pas
  être supprimée, seulement désactivée.

## Critères de qualité

- Chaque entité cœur a une définition sans vocabulaire technique
  (pas de table, de colonne, de classe).
- Toute transition possible est dans le tableau ; le silence vaut
  interdiction, et c'est écrit.
- Les invariants sont vérifiables par un test ou une requête, pas des
  intentions (« les données doivent être cohérentes » ne vaut rien).
- Les permissions couvrent aussi la consultation, pas seulement
  l'écriture.
- Les cas limites sont tranchés : chevauchements, doublons, valeurs
  nulles, actions simultanées, entité désactivée mais référencée.

## Anti-patterns

- Décrire les écrans ou l'API à la place des règles.
- États implicites (« on saura bien si c'est fini ») sans statut nommé.
- Invariant énoncé une fois, contredit par une exception non listée.
- Permissions par rôle flou (« les admins peuvent tout ») sans dire
  qui est admin ni ce que « tout » exclut.
- Règles de suppression absentes jusqu'au premier incident.

## Definition of Ready

- [ ] Taxonomie complète pour le périmètre visé, vocabulaire validé
      par le porteur.
- [ ] États et transitions de chaque entité cœur, interdits compris.
- [ ] Matrice de permissions couvrant lecture et écriture.
- [ ] Invariants numérotés et vérifiables.
- [ ] Suppression et conservation tranchées par entité.
- [ ] Questions ouvertes au registre, aucune règle inventée pour
      combler un trou.
