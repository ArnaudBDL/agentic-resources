# Gabarit — Migration et déploiement progressif (rollout)

> Statut : draft / expérimental.

## Objectif

Planifier le passage d'un existant à une cible — données,
utilisateurs, habitudes, contrats — sans perte, sans surprise, et
avec un retour arrière réellement possible, pas seulement décrit.
Une migration réussie est ennuyeuse : tout ce qui pouvait surprendre
a été répété avant, sur copie, avec des chiffres.

Ce gabarit s'attache à une spec de feature ou à une RFC quand la
tranche déplace un existant. Il ne remplace ni l'une ni l'autre : la
spec dit le comportement cible, ce plan dit comment on y arrive.

## Quand l'utiliser

Dès qu'il y a un existant à déplacer : reprise de données, changement
de système, refonte, montée de version majeure, changement cassant
de contrat, bascule d'utilisateurs par vagues. À écrire après les
règles de domaine de la cible, avant de toucher aux données réelles.
S'il n'y a pas d'existant, ne pas produire ce document par réflexe :
la section « déploiement progressif » de la spec de feature suffit.

## Format canonique

```markdown
# Migration — [Titre : de quoi vers quoi]

- Statut : brouillon | en revue | acceptée | terminée | abandonnée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Responsable : [nom/rôle] — Décideur go/no-go : [nom/rôle]
- Fenêtre visée : [dates/heures, fuseau] — Spec/RFC liée : [lien]
- Issue GitHub : [#…]

## Périmètre

- Source : [système, volumes mesurés, qualité connue des données]
- Cible : [système, règles de domaine de référence]
- Inclus / exclu : [ce qui migre, ce qui est abandonné et pourquoi,
  par qui décidé]
- Utilisateurs concernés : [qui, combien, par vagues éventuelles]
- Contrats touchés : [OpenAPI/AsyncAPI/JSON Schema, changements
  cassants, consommateurs et préavis]

## État des lieux mesuré

[Volumes réels, pas supposés : nombre d'enregistrements par type,
taille, ancienneté, doublons, valeurs manquantes, formats
hétérogènes, encodages, fuseaux horaires. Données sales : leur sort
est écrit ici — quarantaine, nettoyage, abandon assumé — jamais
découvert en production.]

## Correspondances

| Source | Cible | Règle de transformation | Cas particuliers |
|---|---|---|---|
| [champ/entité] | [champ/entité] | [règle] | [null, doublon, format…] |

[Toute correspondance ambiguë est arbitrée par un humain et tracée ;
le script ne devine jamais à la place. Les lignes non transformables
partent en quarantaine listée, pas en perte silencieuse.]

## Stratégie

- Mode : [bascule unique / vagues / double écriture /
  expand-contract / lecture seule pendant la bascule…]
- Justification : [pourquoi ce mode ; risques des alternatives
  écartées]
- Compatibilité : [ancien et nouveau coexistent-ils ? combien de
  temps ? qui lit quoi pendant la transition ?]
- Gel : [ce qui est figé pendant la bascule, durée, qui peut lever
  le gel]
- Communication : [qui est prévenu, quand, par quel canal, avec quel
  message — avant, pendant, après]

## Propriétés exigées des scripts

- **Idempotence** : rejouer le script ne duplique ni ne corrompt ;
  chaque enregistrement migré est reconnaissable comme tel.
- **Reprise** : interruption en cours de route → reprise sans
  repartir de zéro, point de reprise connu.
- **Mode simulation (dry-run)** : rapport complet de ce qui serait
  fait, sans rien écrire, avant l'exécution réelle.
- **Journal** : chaque lot migré laisse une trace horodatée
  (volumes, erreurs, quarantaines), consultable après coup.
- **Aucun secret dans les scripts ni les journaux** : accès par les
  mécanismes prévus du projet, jamais de valeurs en dur.

## Étapes

1. Préparation : [sauvegarde vérifiée — restauration testée, pas
   seulement sauvegarde lancée ; environnements ; scripts relus]
2. Répétition sur copie : [volumes représentatifs, durée mesurée,
   contrôles exécutés ; la durée mesurée dimensionne la fenêtre]
3. Répétition du retour arrière : [procédure jouée sur la copie,
   durée mesurée]
4. Bascule : [séquence horodatée, responsables nommés, canal de
   coordination]
5. Contrôles post-bascule : [voir ci-dessous]
6. Période d'observation : [durée, métriques surveillées, seuils
   d'alerte, qui regarde]
7. Clôture : [ancien système : archivage, date de suppression
   programmée, sort des sauvegardes ; delta replié dans les specs]

## Contrôles

Chiffrés et automatisables quand c'est possible, exécutés à la
répétition puis à la bascule :

- Comptages : [source = migrés + quarantaines + abandonnés assumés,
  par type]
- Invariants du domaine vérifiés sur la cible : INV-[…]
- Sommes et agrégats de contrôle : [montants, totaux par période…]
- Échantillon vérifié à l'œil : [taille, méthode de tirage, par qui]
- Contrats : [tests de contrat verts côté producteur et
  consommateurs]
- Parcours critiques rejoués : [lesquels, par qui]

## Critères de bascule, d'abandon et retour arrière

- Go si : [contrôles verts, seuils chiffrés, fenêtre encore tenable]
- No-go / retour arrière si : [seuils rouges, délai maximal de
  décision — heure limite nommée, décideur nommé]
- Retour arrière : [procédure pas à pas, durée mesurée à la
  répétition, données créées entre-temps : conservées, rejouées ou
  perdues — dit explicitement]
- Point de non-retour : [l'événement ou l'heure après lequel on ne
  revient plus en arrière et on corrige en avant ; qui le déclare]

## Risques et parades

| Risque | Signal avant-coureur | Parade | Responsable |
|---|---|---|---|
| […] | […] | […] | […] |

[Reprendre les risques pertinents du registre unique du PRD, sans en
créer un second.]
```

## Exemple générique

Migration fictive : réservations d'un tableur partagé vers l'outil de
réservation de salles.

- **Mesuré** : 412 réservations futures, 3 formats de dates, salles
  désignées en texte libre, 17 lignes sans salle identifiable.
- **Correspondances** : nom libre → salle du catalogue par table de
  correspondance validée à la main ; les 17 lignes ambiguës partent
  en quarantaine listée pour arbitrage, jamais devinées.
- **Stratégie** : import en une fois un dimanche soir, tableur gelé
  dès le vendredi, communication aux utilisateurs la semaine
  précédente ; script idempotent, dry-run le jeudi avec rapport.
- **Répétition** : sur copie le mercredi, durée mesurée 4 minutes,
  contrôles verts ; retour arrière répété : réouverture du tableur,
  10 minutes.
- **Contrôles** : importées + quarantaines = 412 ; aucun
  chevauchement créé (INV-01) ; échantillon de 20 réservations
  vérifié à l'œil par la gestionnaire.
- **Point de non-retour** : lundi 8 h, ouverture aux utilisateurs ;
  avant, retour arrière possible ; après, corrections dans le nouvel
  outil uniquement.
- **Clôture** : tableur archivé en lecture seule, suppression
  programmée à J+90 après confirmation qu'aucune quarantaine ne
  reste ouverte.

## Critères de qualité

- Volumes et qualité de la source **mesurés**, pas supposés ; sort
  des données sales écrit.
- Répétition sur copie effectuée, durée mesurée, qui dimensionne la
  fenêtre ; retour arrière répété lui aussi.
- Scripts idempotents, reprenables, avec dry-run et journal.
- Contrôles chiffrés : comptages réconciliés, invariants vérifiés,
  échantillon à l'œil.
- Go/no-go, heure limite de décision, décideur et point de
  non-retour nommés.
- Communication aux utilisateurs dans le plan, pas improvisée le
  jour même ; échéances métier (clôtures, pics) prises en compte
  dans le choix de la fenêtre.
- Ancien système : date d'extinction et sort des données écrits,
  ni éteint avant la fin des contrôles, ni conservé indéfiniment.

## Anti-patterns

- Migrer les données « propres » et découvrir les autres en
  production.
- Correspondance devinée par le script là où un arbitrage humain
  s'imposait.
- Retour arrière décrit en une phrase, jamais répété, ou impossible
  en réalité parce que des données nouvelles seraient perdues sans
  que ce soit dit.
- Sauvegarde « faite » mais restauration jamais testée.
- Bascule sans gel ni communication, découverte par les utilisateurs.
- Fenêtre choisie sans tenir compte des échéances métier ni de la
  durée mesurée en répétition.
- Changement cassant de contrat déployé sans préavis aux
  consommateurs.

## Definition of Ready

- [ ] Source mesurée : volumes, qualité, cas particuliers listés.
- [ ] Correspondances complètes, quarantaines prévues, arbitrages
      humains tracés.
- [ ] Scripts idempotents avec dry-run ; répétition effectuée ou
      planifiée avec critères de succès.
- [ ] Contrôles chiffrés définis et automatisés quand possible.
- [ ] Go/no-go, retour arrière répété, point de non-retour et
      décideur nommés.
- [ ] Communication, gel et fenêtre planifiés, responsables nommés.
- [ ] Clôture prévue : archivage et extinction de l'ancien système
      datés.
