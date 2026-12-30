# Gabarit de spécification

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans le dossier des spécifications du
> projet, nommé `SPEC-XXX-<slug>.md` avec un numéro jamais réutilisé,
> remplacer chaque passage entre chevrons et supprimer ce mode
> d'emploi. Le séquencement des specs, leurs statuts, la baseline et
> le contrôle des changements relèvent de la convention des
> spécifications (`specifications-convention`) ; l'analyse du besoin
> en amont relève du skill `requirements-analysis-skill`. Ce gabarit
> donne la forme d'une spec, pas la méthode pour l'obtenir.

## Statuts

`Brouillon` → `En revue` → `Prête` → `Implémentée` ; une spec peut
devenir `Remplacée par SPEC-YYY` ou `Abandonnée`. Seule une spec
`Prête` — exigences confirmées, questions bloquantes résolues —
autorise la création de tâches d'implémentation au kanban. Une
question ouverte non bloquante peut subsister si elle est écrite
comme telle avec son impact.

## Spécification à copier

```md
# SPEC-XXX — <Titre de la spécification>

## Statut

Brouillon | En revue | Prête | Implémentée | Remplacée par SPEC-YYY | Abandonnée

## Résumé

<Le périmètre fonctionnel de cette spécification en un paragraphe :
ce qu'elle couvre, pour qui, et le résultat attendu.>

## Contexte

<Le contexte confirmé qui rend cette spécification nécessaire :
problème, utilisateurs concernés, contraintes connues, décisions
déjà acceptées. Faits et hypothèses distingués ; aucune exigence
inventée.>

## Objectifs

- <Objectif 1, formulé en résultat.>
- <Objectif 2.>

## Exigences

### REQ-001 — <Titre de l'exigence>

<Le comportement attendu, observable : qui fait quoi, dans quelles
conditions, avec quel résultat. Une exigence = un comportement
vérifiable, sans imposer prématurément la solution technique.>

### REQ-002 — <Titre de l'exigence>

<...>

## Critères d'acceptation

- [ ] REQ-001 : <résultat observable permettant de valider
      l'exigence, y compris le cas limite important>.
- [ ] REQ-002 : <résultat observable>.

<Chaque exigence a au moins un critère ; chaque critère renvoie à
son exigence. Un critère qui exige une validation humaine le dit.>

## Hors périmètre

- <Comportement explicitement exclu, surtout s'il pourrait être
  supposé inclus.>
- <Sujet renvoyé à une autre spec, référencée.>

## Dépendances

- <Spec, décision, service ou donnée dont cette spec dépend, ou
  « Aucune ».>

## Questions ouvertes

- <Question, son impact sur les exigences, et si elle bloque le
  passage en Prête. Ou « Aucune ». Une question ouverte n'est jamais
  résolue en silence dans le texte des exigences.>

## Références

- <Documents de cadrage, arbitrages, ADR et tâches kanban liés,
  par chemin relatif au projet ou identifiant.>
```

## Règles de rédaction

- **Exigences numérotées et stables** : `REQ-XXX` ne change jamais de
  sens ; une exigence abandonnée est marquée comme telle, son numéro
  n'est pas réutilisé. Les tâches, tests et revues référencent ces
  numéros.
- **Comportement observable** : chaque exigence décrit un résultat
  constatable, pas une implémentation. « L'utilisateur peut exporter
  ses commandes au format CSV » est une exigence ; le nom de la
  bibliothèque d'export n'en est pas une, sauf décision d'architecture
  enregistrée.
- **Cas limites et erreurs** : les comportements d'échec importants
  (donnée invalide, accès refusé, service indisponible) sont des
  exigences à part entière, pas des notes de bas de page.
- **Hors périmètre explicite** : ce qui n'est pas écrit hors
  périmètre sera supposé inclus par quelqu'un. L'écrire coûte une
  ligne ; le découvrir en revue coûte un sprint.
- **Pas de doublon** : une exigence vit dans une seule spec ; les
  autres la référencent. Deux copies divergent toujours.
- **Aucun secret, aucun projet réel dans la bibliothèque** : exemples
  génériques uniquement dans les ressources communes.

## Contrôle avant passage en « Prête »

- [ ] Statut, numéro et titre corrects.
- [ ] Chaque exigence est numérotée, observable, sans solution
      technique prématurée.
- [ ] Chaque exigence a un critère d'acceptation observable ; cas
      limites importants couverts.
- [ ] Hors périmètre explicite ; dépendances nommées.
- [ ] Questions ouvertes listées avec leur impact ; aucune question
      bloquante subsistante.
- [ ] Aucune contradiction avec les décisions acceptées ni doublon
      avec une autre spec.
- [ ] Validation obtenue selon la policy human-in-the-loop quand le
      périmètre l'exige.
