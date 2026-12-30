# Gabarit — Domaine (glossaire, invariants, états)

> Statut : draft / expérimental.

## Objectif

Fixer une fois pour toutes le vocabulaire et les lois du domaine :
termes, entités, états, transitions, invariants, permissions. C'est
la référence que le PRD, les specs de feature, les contrats et le
code citent — si une règle n'est pas ici, elle est devinée,
différemment, par chaque lecteur.

Le domaine vit dans `docs/domain/` (un fichier `domaine.md`, ou un
fichier par sous-domaine si le projet grandit). Il grandit tranche
par tranche, au rythme des features qui en ont besoin : pas de
modélisation exhaustive en big-bang avant la première livraison, et
pas de règle inventée « au cas où ».

## Quand l'utiliser

Toujours, dès qu'un projet manipule des objets métier avec un cycle
de vie ou des règles. Même un petit outil gagne à nommer ses entités
et leurs états avant ses écrans. À mettre à jour dans le même cycle
que toute spec de feature qui touche une règle (voir contrôle de
changement dans la convention `specifications`).

## Format canonique

````markdown
# Domaine — [Nom du projet ou du sous-domaine]

- Statut : brouillon | en revue | accepté
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Liens : PRD, specs de feature concernées, ADR liés

## Glossaire

| Terme | Définition | Ne pas confondre avec |
|---|---|---|
| [terme] | [définition en une phrase, dans le langage du métier] | [synonyme écarté ou homonyme] |

[Un concept, un nom, partout : PRD, specs, contrats, code, interface.
Tout synonyme écarté est listé pour ne pas réapparaître.]

## Entités

### [Entité]

- Définition : [ce que c'est, dans le langage du métier]
- Identifiant : [nature, qui le génère, stabilité]
- Attributs significatifs : [nom, sens, obligatoire ou non — pas le
  schéma de base de données]
- Relations : [vers quelles entités, cardinalités en langage métier]
- Source de vérité : [qui détient la version qui fait foi]
- Conservation : [durée, archivage, suppression — qui peut, quand]

## États et transitions

### [Entité] — cycle de vie

```mermaid
stateDiagram-v2
    [*] --> brouillon
    brouillon --> en_attente : soumettre
    en_attente --> valide : valider
    en_attente --> refuse : refuser (motif obligatoire)
    valide --> [*]
    refuse --> brouillon : corriger
```

| De | Vers | Déclencheur | Qui | Conditions |
|---|---|---|---|---|
| brouillon | en_attente | soumettre | [rôle] | [conditions] |

[Toute transition absente du tableau est interdite. Les états
terminaux sont dits. Les transitions automatiques (délai, événement
externe) précisent leur déclencheur et leur délai.]

## Invariants

Les règles qui doivent toujours être vraies, quelle que soit la
feature qui manipule les données. Chaque invariant porte un
identifiant stable citable depuis les specs, les tests et les
issues.

- **INV-01** — [énoncé vérifiable : « Deux réservations validées ne
  se chevauchent jamais pour une même salle. »]
- **INV-02** — [« Un montant remboursé ne dépasse jamais le montant
  encaissé. »]

[Un invariant non testable n'en est pas un : reformuler jusqu'à
pouvoir écrire le test ou la contrainte qui le vérifie.]

## Permissions

| Action | [Rôle A] | [Rôle B] | [Rôle C] | Conditions |
|---|---|---|---|---|
| créer | oui | non | non | […] |
| valider | non | oui | non | [jamais sa propre demande] |
| supprimer | non | non | oui | [états autorisés] |

[Dire aussi qui ne doit surtout pas pouvoir faire quoi. Les règles
fines « qui peut, sur quels objets, dans quels états » vivent ici,
pas éparpillées dans les specs de feature.]

## Règles de validation et calculs

- [Règle : énoncé, exemples limites, arrondis, fuseaux horaires,
  unités. Tout calcul métier significatif est défini ici une fois.]

## Événements du domaine

| Événement | Quand | Conséquences attendues |
|---|---|---|
| [entité.validée] | [transition] | [notifications, écritures, publications] |

[Les contrats de publication correspondants sont machine-lisibles
(AsyncAPI) et référencés par chemin ; ce tableau dit le sens métier,
pas le format.]
````

## Exemple générique (extraits)

Domaine fictif : réservation de salles.

- **Glossaire** : « Réservation » = demande d'occupation d'une salle
  sur un créneau, quel que soit son état. Ne pas confondre avec
  « Location », réservée aux occupations payantes. Le terme
  « booking » est écarté de l'interface et du code.
- **États** : brouillon → en_attente → validée / refusée ; validée →
  annulée (par le demandeur jusqu'à 48 h avant, par le gestionnaire
  sans délai). Aucune transition depuis annulée : on crée une
  nouvelle réservation.
- **INV-01** : deux réservations validées ne se chevauchent jamais
  pour une même salle, temps de battement de 15 minutes inclus.
- **INV-02** : une réservation validée a toujours un demandeur
  identifié et un créneau dans le futur au moment de la validation.
- **Permissions** : un membre ne valide jamais sa propre demande,
  même s'il est aussi gestionnaire ; dans ce cas un autre
  gestionnaire valide, ou la demande reste en attente et c'est dit.

## Critères de qualité

- Chaque terme du glossaire est employé tel quel dans le PRD, les
  specs, les contrats et l'interface ; les synonymes écartés sont
  listés.
- Chaque entité cœur a ses états, ses transitions (tableau complet),
  sa source de vérité et sa règle de conservation/suppression.
- Les invariants sont vérifiables et portent des identifiants
  stables (`INV-…`) cités par les tests.
- Les permissions disent aussi les interdictions, y compris les cas
  de double rôle.
- Aucune implémentation prématurée : pas de schéma de tables, pas de
  noms de classes ou de fonctions, sauf contrainte tracée en ADR.

## Anti-patterns

- Glossaire décoratif que les specs et le code ignorent ensuite.
- États décrits dans chaque spec de feature différemment ; le cycle
  de vie vit ici, les specs le citent.
- Invariants en prose vague (« les données doivent rester
  cohérentes ») non testables.
- Modélisation exhaustive de tout le domaine avant la première
  tranche, sur des hypothèses non validées.
- Règles cachées dans les contrats ou le code sans exister ici.

## Definition of Ready

- [ ] Glossaire des termes employés par la tranche en cours.
- [ ] Entités touchées : états, transitions, source de vérité,
      conservation.
- [ ] Invariants énoncés, identifiés, testables.
- [ ] Permissions et interdictions pour les actions de la tranche.
- [ ] Calculs et validations définis une fois, cas limites inclus.
