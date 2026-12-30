# Template — External Risk Register (registre des risques externes)

## Objectif

Nommer les risques qui viennent de l'extérieur du projet —
réglementation, fournisseurs, plateformes, marché, dépendances —
avant qu'ils ne se réalisent, avec pour chacun un signal
avant-coureur, une parade et un responsable de surveillance. Un risque
externe non écrit n'est pas un risque accepté : c'est une surprise en
préparation.

## Quand l'utiliser

En parallèle du cadrage, dès le début, et entretenu pendant toute la
vie du projet. Indispensable si le projet dépend d'une plateforme, d'un
fournisseur unique, d'une réglementation mouvante ou d'un canal de
distribution contrôlé par un tiers.

## Format canonique

```markdown
# Registre des risques externes — [Nom du projet]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Revue prévue : [fréquence et prochain rendez-vous]

## Familles examinées

[Réglementaire, technologique, concurrentielle, dépendance et
concentration, économique, géopolitique et souveraineté, open source
et chaîne d'approvisionnement, réputation, force majeure et
continuité. Pour chaque famille écartée : motif en une ligne.]

## RISK-EXT-01 — [Titre du risque]

- Famille : [famille ci-dessus]
- Description : [ce qui peut arriver, hors de notre contrôle]
- Déclencheurs et signaux : [ce qu'on surveillera, où, à quelle fréquence]
- Probabilité : faible | moyenne | élevée — [justification courte]
- Impact : [sur le périmètre, le calendrier, les coûts, les utilisateurs]
- Parade préventive : [ce qu'on fait dès maintenant pour réduire
  probabilité ou impact]
- Plan de réaction : [ce qu'on fera si le risque se réalise, délai visé]
- Responsable de surveillance : [nom ou rôle]
- Statut : surveillé | en cours de réalisation | réalisé | clos
- Dernière revue : [date, conclusion]
```

Un risque par section, identifiant stable. Les risques réalisés ne
s'effacent pas : ils passent en statut « réalisé » avec le bilan de la
réaction, matière précieuse pour les projets suivants.

## Exemple générique

RISK-EXT-03 — Le fournisseur d'envoi d'e-mails change ses conditions
ou suspend le compte :

- Famille : dépendance et concentration.
- Signaux : annonces du fournisseur, taux de rebond en hausse,
  plaintes utilisateurs ne recevant plus les confirmations.
- Impact : les confirmations de réservation et les rappels ne partent
  plus ; les utilisateurs croient leur demande perdue.
- Parade préventive : envoi encapsulé derrière une interface interne ;
  gabarits et listes exportables ; second fournisseur identifié et
  testé à blanc une fois par an.
- Plan de réaction : bascule vers le second fournisseur sous 48 h,
  message d'information dans l'outil pendant l'incident.
- Responsable : responsable opérations. Revue trimestrielle.

## Critères de qualité

- Les neuf familles ont été examinées ; les familles écartées le sont
  avec un motif, pas par omission.
- Chaque risque a un signal observable et quelqu'un qui le regarde :
  un risque sans surveillance est un vœu.
- Probabilité et impact sont justifiés en une phrase, pas notés au
  doigt mouillé sans raison.
- La parade préventive est distinguée du plan de réaction : prévenir
  et guérir ne sont pas le même budget.
- Le registre est revu à date fixe ; un registre jamais rouvert est
  un document mort qui donne une fausse assurance.

## Anti-patterns

- Liste de catastrophes génériques sans lien avec les dépendances
  réelles du projet.
- Risque majeur avec parade « on verra » et aucun responsable.
- Confondre risque externe et difficulté interne : ce qui dépend de
  l'équipe va dans le plan de projet, pas ici.
- Probabilité « faible » utilisée pour écarter un impact catastrophique
  sans parade.
- Registre figé à la baseline et jamais entretenu ensuite.

## Definition of Ready

- [ ] Familles examinées, écarts motivés.
- [ ] Chaque risque : signal, probabilité justifiée, impact, parade,
      réaction, responsable.
- [ ] Dépendances critiques du projet toutes couvertes par au moins
      un risque.
- [ ] Rythme de revue et prochaine date écrits.
