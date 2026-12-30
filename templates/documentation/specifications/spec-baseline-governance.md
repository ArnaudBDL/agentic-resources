# Template — Spec Baseline Governance (gouvernance des baselines de specs)

## Objectif

Tenir le registre de ce qui fait foi : quelles versions des specs sont
en baseline, pour quel périmètre, depuis quand, validées par quelle
revue, et comment elles changent. Sans ce document, « la spec » désigne
le fichier que chacun a ouvert en dernier.

## Quand l'utiliser

Dès la première baseline, et entretenu à chaque changement. C'est le
compagnon durable de la convention `specifications` : la convention dit
les règles, ce document les applique au projet et en garde la trace.

## Format canonique

```markdown
# Gouvernance des baselines — [Nom du projet]

- Statut : document vivant, toujours en vigueur
- Responsable : [nom ou rôle]
- Dernière mise à jour : [date]

## Règles du projet

- Ordre de précédence documentaire : [ordre retenu, ou renvoi à la
  convention specifications si l'ordre par défaut s'applique]
- Qui peut proposer un changement : [rôles]
- Qui arbitre : [porteur ou rôle nommé]
- Délai de régularisation d'un changement urgent : [durée maximale]

## Registre des baselines

| Baseline | Date | Périmètre | Documents et versions | Revue | Statut |
|---|---|---|---|---|---|
| [BL-01] | [date] | [MVP, version…] | [liste ou lien] | [rapport + verdict] | en vigueur / remplacée par BL-xx |

## Journal des changements

### CHG-001 — [Titre du changement] — [date]

- Motif : [pourquoi]
- Documents touchés : [liste, anciennes et nouvelles versions]
- Impact évalué : [règles, flux, contrats, critères, code, données,
  engagements]
- Arbitrage : [décision, par qui, lien vers la décision enregistrée]
- Baseline résultante : [nouvelle baseline ou amendement daté]
- Revue : [rapport mis à jour, ou motif de non-revue]

## Amendements en attente

- [Changements proposés non encore arbitrés, avec responsable et
  échéance.]
```

## Exemple générique

Projet réservation de salles : BL-01, baseline du MVP, figée après
revue d'alignement en go avec réserves (réserve ALN-004 tracée).
CHG-001, trois semaines plus tard : le délai d'annulation passe d'1 h
à 4 h à la demande des gestionnaires de salles. Documents touchés :
règles métier (transition d'annulation), flux WF-05, critère AC-03,
message d'erreur du contrat d'interface. Impact : aucune réservation
existante invalidée, les annulations déjà refusées restent refusées.
Arbitrage du porteur enregistré, BL-02 émise, BL-01 marquée remplacée.

## Critères de qualité

- Le registre permet de répondre en une minute à « quelle version
  fait foi pour ce périmètre, et depuis quand ? ».
- Chaque baseline cite la revue qui l'a validée et son verdict,
  réserves comprises.
- Chaque changement liste tous les documents touchés : un changement
  appliqué à une seule spec est un changement à moitié fait.
- Les baselines remplacées restent lisibles et pointent vers leur
  successeur ; on n'écrase pas l'histoire.
- Les amendements en attente ont un responsable et une échéance ;
  ils ne pourrissent pas en silence.

## Anti-patterns

- Baseline « implicite » : tout le monde suppose que le dossier
  partagé fait foi, personne ne peut dire depuis quand.
- Changement de règle appliqué au code d'abord, spec régularisée
  « quand on aura le temps ».
- Registre tenu à jour seulement quand quelqu'un s'en souvient.
- Nouvelle baseline émise sans revue alors que le changement touche
  la cohérence d'ensemble.
- Anciennes versions supprimées, rendant impossible d'expliquer un
  comportement passé.

## Definition of Ready

- [ ] Règles du projet écrites : précédence, proposition, arbitrage,
      urgences.
- [ ] Registre des baselines complet, statuts à jour.
- [ ] Journal des changements tenu, impacts et arbitrages tracés.
- [ ] Amendements en attente avec responsables et échéances.
- [ ] Responsable du document nommé.
