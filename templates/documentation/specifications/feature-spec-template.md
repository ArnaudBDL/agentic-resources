# Gabarit — Spec de feature (une feature ou un changement)

> Statut : draft / expérimental.

## Objectif

Spécifier une tranche verticale — une feature ou un changement — de
façon qu'on puisse la construire sans deviner et la vérifier sans
interpréter. C'est l'unité de spécification de la convention
`specifications` : pas de séquencement horizontal, pas de dossier
complet figé d'avance, une spec par tranche, écrite juste à temps.

La spec vit dans `docs/specs/<feature>/spec.md`. Elle intègre ses
critères d'acceptation et ses scénarios (pas de documents séparés
pour les critères ou les flux opérationnels). Elle cite le domaine
(`docs/domain/`) et les contrats machine-lisibles par référence,
sans les recopier. En brownfield, elle s'écrit en delta
(ajouté/modifié/retiré/renommé) puis se replie dans la spec vivante
après livraison.

## Quand l'utiliser

Quand la tranche arrive dans le temps 5 (Livrer par tranches) du
workflow `project-framing`, avant de créer les tâches GitHub.
Proportionner : une page pour une petite feature, davantage si le
risque ou les frontières l'exigent. Une section sans objet le dit en
une ligne.

## Format canonique

```markdown
# Spec — [Nom de la feature ou du changement]

- Statut : brouillon | en revue | acceptée | remplacée | abandonnée
- Date : [AAAA-MM-JJ] — Auteur : [nom/rôle]
- Rattachement PRD : CAP-[…] — Acteur(s) : […] — Valeur : […]
- Issue GitHub : [#…] — ADR liés : [docs/adr/…]
- Type : nouvelle feature | delta brownfield

## Intention

[Le problème que cette tranche résout, pour quel acteur, en quelques
lignes. Ce qui sera vrai après livraison qui ne l'est pas avant.
Sans décrire l'implémentation.]

## Périmètre de la tranche

- Inclus : […]
- Hors périmètre (de cette tranche) : [explicitement, y compris ce
  qui viendra dans une tranche ultérieure]

## Delta (brownfield uniquement)

[Supprimer cette section pour une nouvelle feature.]

- **Ajouté** : [nouveau comportement]
- **Modifié** : [avant → après ; consommateurs impactés]
- **Retiré** : [comportement supprimé ; qui l'utilisait ; préavis]
- **Renommé** : [ancien → nouveau ; table de correspondance]

[Comportement actuel établi par : tests de caractérisation / constat
écrit daté. Pas d'« avant » inventé.]

## Exigences

- **EXG-01** — [comportement attendu, observable, une exigence par
  ligne, vocabulaire du domaine]
- **EXG-02** — […]

## Scénarios

[Les flux dans le temps : déclencheur, acteur, étapes, erreurs,
compensations. Chemin nominal, mais aussi refus, erreurs, abandons,
concurrences.]

### Scénario nominal
1. [Déclencheur]
2. [Étapes]
3. [Résultat observable]

### Scénarios d'erreur et de refus
- [Cas] → [comportement attendu, message, état résultant]

### Cas limites
- [Valeurs frontières, volumes, délais, fuseaux horaires…]

## Critères d'acceptation

Observables et testables sans interprétation. Chaque critère trace
vers une exigence et sera couvert par un test ou une vérification
nommée.

- **CA-01** (EXG-01) — Étant donné […], quand […], alors
  [résultat observable, chiffré si pertinent].
- **CA-02** (EXG-01) — Étant donné [cas de refus], quand […], alors
  [refus explicite, aucun effet de bord].

## Règles de domaine touchées

- Entités et états : [références à `docs/domain/` ; ajouts ou
  changements de transitions apportés par cette tranche, à reporter
  dans le domaine dans le même cycle]
- Invariants : INV-[…] [nouveaux ou modifiés, énoncés ici puis
  reportés au domaine]
- Permissions : [qui peut faire quoi dans cette tranche, renvoi au
  tableau du domaine]

## Contrats touchés

| Frontière | Contrat machine-lisible | Changement |
|---|---|---|
| [API / événements / données] | [chemin OpenAPI/AsyncAPI/JSON Schema] | ajouté/modifié/retiré, cassant ou non |

[« Sans objet » si la tranche ne touche aucune frontière. Un
changement cassant liste ses consommateurs et son préavis. La prose
de cette spec ne recopie pas le contrat.]

## Exigences non fonctionnelles

[Uniquement celles qui comptent pour cette tranche, chiffrées :]

- Performance : [délai, volume]
- Accessibilité et langues : […]
- Sécurité et données personnelles : [accès, traces, conservation]
- Disponibilité / mode dégradé : [que se passe-t-il si une
  dépendance tombe]

## Déploiement progressif

[À proportion du risque ; « déploiement direct, retour arrière par
redéploiement de la version précédente » peut suffire, si c'est vrai
et dit. Sinon : activation par vagues ou interrupteur, surveillance,
critères d'arrêt, retour arrière — voir le gabarit
`migration-rollout` si des données migrent.]

## Questions ouvertes

| # | Question | Responsable | Échéance | Bloquante ? |
|---|---|---|---|---|
| Q-01 | […] | […] | […] | oui/non |

## Vérification prévue

- Tests automatisés : [niveaux, critères couverts CA-…]
- Vérifications manuelles ou recette : [quoi, par qui]
- Signal en production : [métrique ou alerte qui dira que ça marche]
```

## Exemple générique (extraits)

Feature fictive : annulation d'une réservation de salle par le
demandeur.

- **Intention** : un membre peut annuler sa réservation validée
  jusqu'à 48 h avant le créneau, sans passer par le gestionnaire ;
  la salle redevient réservable immédiatement.
- **Hors périmètre** : annulation par le gestionnaire (tranche
  suivante), remboursement des locations payantes.
- **EXG-01** — Le demandeur peut annuler sa propre réservation
  validée tant que le créneau commence dans plus de 48 h.
- **EXG-02** — À moins de 48 h, l'annulation en autonomie est
  refusée avec l'explication et le contact du gestionnaire.
- **CA-01** (EXG-01) — Étant donné une réservation validée commençant
  dans 72 h, quand le demandeur l'annule, alors elle passe à l'état
  « annulée », le créneau redevient réservable, et le gestionnaire
  est notifié.
- **CA-02** (EXG-02) — Étant donné une réservation commençant dans
  24 h, quand le demandeur tente l'annulation, alors elle est
  refusée, l'état ne change pas, aucun message n'est envoyé.
- **CA-03** (EXG-01) — Un membre ne peut pas annuler la réservation
  d'un autre membre, même en connaissant son identifiant.
- **Domaine** : transition validée → annulée déjà au domaine ;
  invariant INV-01 (non-chevauchement) inchangé.
- **Contrats** : ajout d'une opération au contrat OpenAPI de l'API,
  non cassant ; chemin référencé.
- **Déploiement** : direct ; surveillance du taux d'annulations
  pendant une semaine.

## Critères de qualité

- Rattachement explicite : capacité du PRD, acteur, valeur.
  Fonctionnalité orpheline interdite.
- Exigences observables, critères testables sans interprétation,
  erreurs/refus/cas limites couverts — pas seulement le chemin
  nominal.
- Vocabulaire du domaine employé tel quel ; règles citées, pas
  redéfinies ; changements de domaine reportés dans le même cycle.
- Contrats référencés en format machine-lisible, jamais recopiés ;
  changements cassants signalés avec consommateurs et préavis.
- Non-fonctionnel chiffré quand il compte, absent quand il ne compte
  pas — pas de section remplie par réflexe.
- Hors périmètre de la tranche écrit ; questions ouvertes avec
  responsables, bloquantes distinguées.

## Anti-patterns

- Spec-roman : toutes les features futures détaillées d'avance
  (trop tôt), ou spec écrite après le code en le décrivant (trop
  tard).
- Adjectifs sans seuils : « rapide », « intuitif », « robuste ».
- Écrans décrits au pixel, schéma de tables, pseudo-code : c'est de
  l'implémentation déguisée (trop détaillé).
- Critères qui paraphrasent les exigences sans rien vérifier.
- Delta brownfield sans « avant » établi, ou delta jamais replié
  après livraison.
- Contrat recopié en prose, qui divergera du fichier machine-lisible.

## Definition of Ready de la tranche

Voir la DoR par tranche de `project-framing`. En résumé :

- [ ] Rattachement PRD, acteur, valeur ; hors périmètre écrit.
- [ ] Exigences et critères observables, erreurs et refus inclus.
- [ ] Domaine et contrats référencés ; changements reportés.
- [ ] Non-fonctionnel chiffré si pertinent.
- [ ] Déploiement et retour arrière à proportion du risque.
- [ ] Questions bloquantes fermées ou risques assumés par écrit.
- [ ] Tâches GitHub créables sans deviner les règles.
