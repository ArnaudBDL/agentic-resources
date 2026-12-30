# Gabarit — RFC (Request for Comments, note de conception)

> Statut : draft / expérimental.

## Objectif

Faire discuter une conception avant de la construire, quand le sujet
le mérite : choix structurant, plusieurs options crédibles,
conséquences durables. La RFC propose, recueille les objections,
puis se conclut — acceptée, rejetée ou remplacée. Les décisions
qu'elle porte deviennent des ADR (format MADR, `docs/adr/NNNN-…`) ;
l'architecture d'ensemble vit dans l'arc42 allégé. La RFC est le
livrable type du temps 3 (Concevoir) du workflow `project-framing`,
à côté de l'architecture.

Une RFC n'est pas un ADR : l'ADR enregistre une décision prise, la
RFC organise la discussion qui y mène. Une petite décision évidente
va directement en ADR, sans RFC. Un sujet sans option réelle non
plus : ce n'est pas une RFC, c'est une annonce.

## Quand l'utiliser

- Choix de stack, de version majeure, d'hébergement, de fournisseur
  critique.
- Frontière de système, contrat public, modèle de données partagé.
- Mécanisme transverse : authentification, publication d'événements,
  déploiement progressif, migration.
- Tout sujet où deux options défendables existent et où se tromper
  coûte cher à défaire.

## Format canonique

```markdown
# RFC — [Titre : le sujet, pas la solution]

- Statut : brouillon | en discussion | acceptée | rejetée | remplacée par [lien]
- Auteur : [nom/rôle] — Date : [AAAA-MM-JJ]
- Relecteurs attendus : [rôles ou personnes, dont au moins un angle
  sécurité et un angle exploitation si concernés]
- Décideur : [qui tranche en dernier ressort]
- Liens : PRD [CAP-…], spec de feature, ADR liés, issue GitHub

## Résumé

[Le problème et la proposition en cinq lignes maximum. Un lecteur
pressé doit pouvoir décider s'il lit la suite.]

## Contexte et problème

[Pourquoi ce sujet maintenant. Faits, contraintes, volumes,
échéances. Ce qui se passe si on ne fait rien. Sans présupposer la
solution.]

## Objectifs et non-objectifs

- Objectifs : [ce que la conception doit atteindre, mesurable si
  possible]
- Non-objectifs : [ce qu'elle ne cherche pas à faire — aussi
  important]

## Proposition

[La conception proposée : composants, flux, contrats touchés
(OpenAPI/AsyncAPI/JSON Schema référencés par chemin, jamais
recopiés), données, états. Schéma Mermaid si ça clarifie. Niveau de
détail : assez pour objecter utilement, pas le pseudo-code.]

## Options envisagées

### Option A — [nom] (retenue dans la proposition, le cas échéant)
- Avantages : […]
- Inconvénients : […]
- Coût / effort / réversibilité : […]

### Option B — [nom]
- Avantages : […]
- Inconvénients : […]
- Coût / effort / réversibilité : […]

### Ne rien faire
- Conséquences assumées : […]

## Conséquences

- Positives : […]
- Négatives et dettes créées : […]
- Sécurité et données personnelles : [données touchées, accès,
  traces, conservation]
- Exploitation : [déploiement, supervision, sauvegarde, retour
  arrière, coût récurrent]
- Migration : [depuis l'existant, compatibilité, préavis aux
  consommateurs — voir gabarit migration-rollout si besoin]
- Ce qui devient plus difficile ensuite : […]

## Questions ouvertes

| # | Question | Responsable | Échéance | Bloquante pour décider ? |
|---|---|---|---|---|
| Q-01 | […] | […] | […] | oui/non |

## Plan de validation

[Comment on saura que la proposition tient : prototype, spike borné
dans le temps, mesure, test de charge, revue sécurité. Critères
d'abandon de la proposition.]

## Décision

[Rempli à la clôture : décision, date, décideur, options écartées et
pourquoi en une ligne chacune. Lien vers l'ADR créé. Une RFC
rejetée garde sa section Décision : elle évite de rediscuter le même
sujet dans six mois sans élément nouveau.]
```

## Exemple générique (extraits)

Sujet fictif : notifications aux membres d'une association.

- **Résumé** : les rappels partent aujourd'hui à la main. Proposition :
  file d'envoi interne avec gabarits versionnés, plutôt qu'un
  fournisseur externe d'e-mails transactionnels.
- **Option A (interne)** : contrôle total, coût quasi nul ; mais
  délivrabilité à surveiller, réputation d'envoi à construire.
- **Option B (fournisseur)** : délivrabilité et statistiques prêtes ;
  mais coût récurrent, données des membres chez un tiers, dépendance.
- **Ne rien faire** : rappels manuels, oublis constatés environ une
  fois sur cinq.
- **Question ouverte bloquante** : volume mensuel réel d'envois —
  responsable : gestionnaire, avant décision, car il change
  l'arbitrage coût.
- **Validation** : envoi pilote sur un groupe restreint, taux de
  rebond et de plaintes mesurés pendant un mois ; abandon si rebonds
  > seuil fixé dans la RFC.

## Critères de qualité

- Le résumé tient en cinq lignes et énonce problème + proposition.
- Au moins deux options réelles plus « ne rien faire », chacune avec
  coût et réversibilité ; pas d'option de paille pour faire gagner
  la proposition.
- Conséquences négatives écrites par l'auteur lui-même, pas
  découvertes en revue.
- Sécurité, données et exploitation traitées dans la RFC, pas
  renvoyées à « plus tard ».
- Questions ouvertes avec responsables ; les bloquantes sont
  distinguées des autres.
- Clôture explicite : statut final, décision, ADR lié. Une RFC en
  discussion depuis des mois sans décideur est un finding de revue.

## Anti-patterns

- RFC-annonce : décision déjà prise, discussion de façade.
- RFC sans option alternative crédible, ou alternatives caricaturées.
- Détail d'implémentation exhaustif avant l'accord sur le principe.
- Contrat recopié en prose dans la RFC au lieu d'être référencé en
  format machine-lisible.
- Conséquences uniquement positives.
- RFC jamais close, qui sert ensuite de référence ambiguë (« c'était
  dans la RFC » alors qu'elle n'a jamais été acceptée).

## Definition of Ready (avant discussion)

- [ ] Problème et contraintes énoncés sans présupposer la solution.
- [ ] Proposition assez concrète pour être objectée.
- [ ] Options réelles comparées, « ne rien faire » inclus.
- [ ] Relecteurs et décideur nommés.
- [ ] Questions bloquantes identifiées comme telles.
