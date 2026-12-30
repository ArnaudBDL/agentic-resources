# Template — Operational Workflows (flux opérationnels)

## Objectif

Décrire comment le travail se déroule dans le temps : qui déclenche
quoi, dans quel ordre, avec quels contrôles, quelles erreurs et
quelles compensations. Les règles métier disent ce qui est vrai ;
les flux disent ce qui se passe.

## Quand l'utiliser

Après les règles métier, avant les contrats d'interface. Indispensable
dès qu'un parcours comporte plusieurs acteurs, des validations, des
délais, des notifications ou des cas d'échec à gérer proprement.

## Format canonique

```markdown
# Flux opérationnels — [Nom du projet ou du domaine]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Règles métier de référence : [document + version]

## WF-01 — [Titre du flux, verbe + objet]

- Acteur principal : [rôle]
- Autres acteurs : [rôles, systèmes]
- Déclencheur : [action, événement, échéance]
- Préconditions : [états et règles requis, cités par identifiant]
- Résultat nominal : [état final observable]

### Déroulement nominal

1. [Étape : acteur, action, contrôle appliqué]
2. […]
3. [Confirmation observable par l'acteur]

### Variantes et cas d'erreur

| Cas | Détection | Comportement | État final |
|---|---|---|---|
| [refus, doublon, délai dépassé…] | […] | [message, alternative] | […] |

### Compensations

- [Si l'étape N échoue après l'étape M : annulation, remboursement,
  notification, tâche manuelle.]

### Notifications et traces

- [Qui est informé, par quel canal, à quel moment ; ce qui est journalisé.]

### Délais

- [Échéances, relances, expirations automatiques.]
```

Un flux par section `WF-xx`, numéroté de façon stable : les contrats,
critères d'acceptation et tâches le citent par cet identifiant.

## Exemple générique

WF-03 — Réserver une salle :

- Acteur : utilisateur connecté. Déclencheur : soumission d'une demande
  (salle, créneau, motif). Préconditions : salle active, créneau libre
  au sens de INV-01.
- Nominal : contrôle de disponibilité → création en statut `demandée`
  → confirmation immédiate si la salle est en libre-service, sinon
  attente de validation → notification au demandeur dans les deux cas.
- Erreur : créneau pris entre l'affichage et la soumission → refus
  explicite avec proposition des créneaux voisins libres ; aucune
  réservation partielle créée.
- Délai : une demande non validée expire après 48 h et libère le
  créneau pressenti ; le demandeur est prévenu avant expiration.

## Critères de qualité

- Chaque flux a un déclencheur, un acteur et un résultat observable ;
  pas de flux « le système gère ».
- Les cas d'erreur sont des lignes du tableau, pas des notes de bas
  de page : refus, doublon, concurrence, délai, acteur absent.
- Les compensations existent dès qu'une étape engage quelque chose
  (argent, ressource, notification externe).
- Les délais et expirations sont chiffrés, avec leur déclencheur.
- Aucune règle nouvelle n'apparaît dans un flux : si le flux a besoin
  d'une règle, elle est ajoutée aux règles métier et citée.

## Anti-patterns

- Chemin nominal seul, erreurs « à gérer plus tard ».
- Étapes techniques (« appel API, insertion en base ») à la place
  d'étapes métier observables.
- Notifications promises sans canal ni moment.
- Flux qui suppose un acteur toujours présent et toujours d'accord.
- Deux flux qui décrivent la même opération avec des règles différentes.

## Definition of Ready

- [ ] Chaque capacité cœur du périmètre a au moins un flux.
- [ ] Préconditions citées depuis les règles métier, sans règle
      inventée localement.
- [ ] Cas d'erreur et compensations décrits pour chaque flux.
- [ ] Notifications, traces et délais explicites.
- [ ] Identifiants WF stables, citables par les specs suivantes.
