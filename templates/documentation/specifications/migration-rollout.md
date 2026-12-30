# Template — Migration et Rollout (migration et déploiement progressif)

## Objectif

Planifier le passage d'un existant à une cible — données, utilisateurs,
habitudes — sans perte, sans surprise et avec un retour arrière
possible. Une migration réussie est ennuyeuse : tout ce qui pouvait
surprendre a été répété avant.

## Quand l'utiliser

Dès qu'il y a un existant à déplacer : reprise de données, changement
de système, refonte, montée de version majeure, bascule d'utilisateurs
par vagues. À écrire après les règles métier de la cible, avant de
toucher aux données réelles.

## Format canonique

```markdown
# Migration — [Titre : de quoi vers quoi]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Responsable : [nom ou rôle] — Fenêtre visée : [dates]

## Périmètre

- Source : [système, volumes, qualité connue des données]
- Cible : [système, règles métier de référence]
- Inclus / exclu : [ce qui migre, ce qui est abandonné et pourquoi]
- Utilisateurs concernés : [qui, combien, par vagues éventuelles]

## Correspondances

| Source | Cible | Règle de transformation | Cas particuliers |
|---|---|---|---|
| [champ / entité] | [champ / entité] | [règle] | [null, doublon, format…] |

## Stratégie

- Mode : [big bang / vagues / double écriture / lecture seule…]
- Justification : [pourquoi ce mode, risques des alternatives écartées]
- Gel : [ce qui est figé pendant la bascule, durée]
- Communication : [qui est prévenu, quand, par quel canal]

## Étapes

1. [Préparation : sauvegarde vérifiée, environnement, scripts]
2. [Répétition sur copie : volumes, durée mesurée, contrôles]
3. [Bascule : séquence horodatée, responsables]
4. [Contrôles post-bascule : comptages, échantillons, invariants]
5. [Clôture : ancien système, archivage, suppression programmée]

## Critères de bascule et d'abandon

- Go si : [contrôles verts, seuils]
- No-go / retour arrière si : [seuils rouges, délai maximal de décision]
- Retour arrière : [procédure, point de non-retour explicite]

## Risques et parades

| Risque | Signal | Parade |
|---|---|---|
| […] | […] | […] |
```

## Exemple générique

Migration des réservations d'un tableur partagé vers l'outil de
réservation de salles :

- Source : un classeur, environ 400 réservations futures, formats de
  dates hétérogènes, salles désignées par des noms libres.
- Correspondances : nom libre → salle du catalogue par table de
  correspondance validée à la main ; lignes sans salle identifiable
  mises en quarantaine et listées pour arbitrage, jamais devinées.
- Stratégie : import en une fois un dimanche soir, tableur gelé dès le
  vendredi, communication aux utilisateurs la semaine précédente.
- Contrôles : nombre de réservations importées + quarantaines = nombre
  de lignes sources ; aucun chevauchement créé (INV-01) ; échantillon
  de 20 réservations vérifié à l'œil.
- Retour arrière : si les contrôles échouent avant lundi 8 h, on
  rouvre le tableur et on replanifie ; après l'ouverture aux
  utilisateurs, le point de non-retour est franchi et les corrections
  se font dans le nouvel outil.

## Critères de qualité

- Les volumes et la qualité réelle de la source sont mesurés, pas
  supposés ; les données sales ont un sort écrit (quarantaine,
  nettoyage, abandon assumé).
- La répétition sur copie est une étape, avec durée mesurée qui
  dimensionne la fenêtre de bascule.
- Les contrôles post-bascule sont chiffrés et automatisables quand
  c'est possible : comptages, invariants, échantillons.
- Le point de non-retour est nommé, avec l'heure de décision du
  retour arrière.
- La communication aux utilisateurs fait partie du plan, pas d'un
  message improvisé le jour même.

## Anti-patterns

- Migrer les données « propres » et découvrir les autres en production.
- Correspondance devinée par le script là où un arbitrage humain
  s'imposait.
- Retour arrière décrit en une phrase, jamais répété.
- Ancien système éteint avant la fin des contrôles, ou conservé
  indéfiniment sans date de suppression.
- Bascule planifiée sans tenir compte des échéances métier des
  utilisateurs (clôtures, pics d'activité).

## Definition of Ready

- [ ] Source mesurée : volumes, qualité, cas particuliers listés.
- [ ] Correspondances complètes, quarantaines prévues.
- [ ] Répétition effectuée ou planifiée avec critères de succès.
- [ ] Critères go / no-go et retour arrière écrits, point de
      non-retour nommé.
- [ ] Communication et gel planifiés, responsables nommés.
