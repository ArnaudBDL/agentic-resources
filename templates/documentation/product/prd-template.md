# Gabarit — PRD léger (Product Requirements Document)

> Statut : draft / expérimental.

## Objectif

Définir le produit avant de le concevoir : problème, acteurs, valeur,
périmètre, indicateurs, risques, budget et gouvernance — en quelques
pages, pas en dossier exhaustif. Le PRD est le livrable du temps 2
(Définir) du workflow `project-framing` ; il vit dans
`docs/product/prd.md` et évolue au fil des tranches livrées.

Le PRD remplace les anciens documents de contexte épars (identité,
vision, cadrage, arbitrages ouverts, risques) : tout tient ici, en
sections. Il ne contient ni conception technique (RFC/architecture),
ni spécification détaillée des features (specs par tranche), ni
registre de décisions (ADR dans `docs/adr/`).

## Quand l'utiliser

Après l'interview de cadrage (`framing-interview`), pour tout projet
au-delà de la simple tâche. Proportionner : une page pour un petit
outil interne, quelques pages pour un produit. Une section sans objet
le dit en une ligne plutôt que d'être remplie par réflexe.

## Format canonique

```markdown
# PRD — [Nom du projet]

- Statut : brouillon | en revue | accepté | remplacé
- Version : [x.y] — Date : [AAAA-MM-JJ] — Porteur : [nom/rôle]
- Décideur : [qui arbitre] — Financeur : [qui paie, si différent]

## 1. Problème

[Qui souffre de quoi, à quelle fréquence, avec quel coût observable.
Formulé sans mentionner la solution. Faits rapportés distingués des
hypothèses et des proxys simulés.]

## 2. Acteurs

| Acteur | Rôle | Besoin réel | Contexte et contraintes |
|---|---|---|---|
| [utilisateur principal] | […] | […] | [appareil, langue, accessibilité…] |
| [client payeur, si distinct] | […] | […] | […] |
| [administrateur] | […] | […] | […] |

[Parties prenantes indirectes et conflits d'intérêts entre acteurs.
Aucun acteur « tout le monde ».]

## 3. Valeur et alternatives

- Proposition de valeur par acteur principal : […]
- Alternatives actuelles, y compris « ne rien faire » : […]
- Ce qui rend l'offre utile ou défendable : […]

## 4. Indicateurs de succès

| Indicateur | Mesure avant | Cible | Seuil de changement de cap |
|---|---|---|---|
| […] | […] | […] | […] |

[Au moins un indicateur mesurable avant/après.]

## 5. Périmètre

### Capacités cœur
- CAP-01 — [capacité : ce que le système permet de faire, sans
  détail d'écran ni de technique] → acteur, élément de valeur
- CAP-02 — […]

### Capacités secondaires
- […]

### Hors périmètre explicite
- [Ce que le projet ne fera pas, et pourquoi. Écrit, pas seulement
  pensé.]

### Tranches envisagées (ordre indicatif, par valeur et risque)
1. [Tranche 1 — hypothèse qu'elle teste]
2. [Tranche 2]

## 6. Parcours principaux

[Parcours de bout en bout pour chaque capacité cœur, moments
critiques : premier usage, erreur, attente, abandon. Principes
d'expérience, accessibilité, langues. Le détail vit dans les specs
de feature.]

## 7. Contraintes

- Contraintes dures : [date, budget, réglementation, existant imposé]
- Stacks et versions choisies pendant l'interview : […] (détail et
  justifications en RFC/ADR ; versions matérialisées par lockfiles)
- Dépendances externes critiques : […] (alternatives en architecture)

## 8. Budget, gouvernance, arrêt/pivot

- Budget cadre : [construction, fonctionnement — ordres de grandeur
  assumés comme tels]
- Gouvernance : [qui décide, qui valide, qui porte le risque, jalons]
- Critères d'arrêt : […]
- Critères de pivot : […]

## 9. Confirmé / non confirmé

### Confirmé
- [Faits établis, décisions prises — avec source ou ADR]

### Non confirmé (hypothèses)
| # | Hypothèse | Criticité | Moyen de validation | Statut |
|---|---|---|---|---|
| H-01 | […] | critique/haute/moyenne | [entretien réel, prototype, données…] | à valider |

[Les hypothèses issues d'une simulation de point de vue sont
marquées « proxy — à valider » : un proxy n'est pas une preuve.]

## 10. Questions ouvertes

| # | Question | Responsable | Échéance | Bloquante ? |
|---|---|---|---|---|
| Q-01 | […] | […] | […] | oui/non |

## 11. Registre de risques (unique)

| # | Risque | Origine | Signal avant-coureur | Impact | Parade | Responsable |
|---|---|---|---|---|---|---|
| R-01 | […] | interne/externe | […] | […] | […] | […] |

[Registre unique du projet, risques externes compris : réglementation,
fournisseurs, plateformes, marché. Les risques techniques sont repris
en section 11 de l'architecture, sans second registre concurrent.]

## 12. Liens

- Architecture : `docs/architecture/` — Domaine : `docs/domain/`
- ADR : `docs/adr/` — Specs de feature : `docs/specs/`
- Suivi des tâches : [GitHub Issues/Projects du projet]
```

## Exemple générique (extraits)

Projet fictif : outil de réservation de salles pour une association.

- **Problème** : les réservations se font par messages épars ; double
  réservation environ une fois par mois, découverte le jour même.
  Fait rapporté par la personne qui gère les salles ; fréquence à
  confirmer sur trois mois d'historique (H-01).
- **Acteurs** : membre (réserve), gestionnaire (valide, arbitre les
  conflits), trésorier (suit les locations payantes — client payeur
  distinct de l'utilisateur, lentille client activée).
- **Hors périmètre** : paiement en ligne, réservation par le public,
  gestion du matériel. Écrit pour éviter la dérive.
- **Indicateur** : doubles réservations par trimestre, de ~3 à 0 ;
  temps de traitement d'une demande, de ~2 jours à < 4 h.
- **Risque R-01 (externe)** : le fournisseur d'hébergement change ses
  conditions ; signal : annonce tarifaire ; parade : export complet
  des données testé, plan de sortie en architecture.

## Critères de qualité

- Le problème est formulé sans mentionner la solution.
- Chaque capacité cœur trace vers un acteur et un élément de valeur,
  et porte un identifiant stable (`CAP-…`) citable depuis les specs
  de feature et les issues GitHub.
- Le hors périmètre est écrit ; les tranches sont ordonnées par
  valeur et par risque, pas par facilité technique.
- Confirmé et non confirmé sont séparés ; aucun proxy présenté comme
  preuve ; chaque hypothèse critique a un moyen de validation.
- Budget, décideur et critères d'arrêt sont présents dès cette
  version, pas ajoutés en fin de projet.
- Registre de risques unique, questions ouvertes avec responsables
  et échéances.

## Anti-patterns

- PRD-catalogue de fonctionnalités sans problème ni acteurs.
- Indicateurs invérifiables (« satisfaction améliorée » sans mesure).
- Périmètre qui ne dit que le oui ; hors périmètre absent.
- Conception technique ou écrans détaillés dans le PRD.
- Hypothèses présentées comme des faits, proxys comme des
  témoignages.
- PRD figé une fois pour toutes : il se met à jour à chaque tranche,
  l'historique est dans git.

## Definition of Ready du PRD

- [ ] Problème observable, acteurs nommés, valeur et alternatives.
- [ ] Capacités cœur identifiées (`CAP-…`), hors périmètre écrit.
- [ ] Au moins un indicateur mesurable avant/après.
- [ ] Budget cadre, gouvernance, critères d'arrêt/pivot présents.
- [ ] Hypothèses critiques avec validation prévue, proxys marqués.
- [ ] Questions bloquantes avec responsable et échéance.
- [ ] Registre de risques ouvert, risques externes compris.
