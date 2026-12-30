# Template — Alignment Review (rapport de revue d'alignement)

## Objectif

Donner au rapport de revue d'alignement une forme stable et relisible :
verdict en tête, findings cités et classés, réserves explicites. Le
skill `alignment-review` décrit la méthode ; ce gabarit décrit le
document qu'elle produit dans le dossier du projet.

## Quand l'utiliser

Avant chaque baseline de cadrage ou de specs, lors d'un recadrage, et
chaque fois qu'un doute de cohérence doit être tranché par une relecture
formelle plutôt que par une discussion. Un rapport par revue, daté,
conservé avec la baseline qu'il a validée ou refusée.

## Format canonique

```markdown
# Revue d'alignement — [Projet / périmètre] — [date]

- Motif : [gate de readiness / baseline / recadrage / doute ponctuel]
- Périmètre relu : [documents, versions, statuts]
- Documents absents : [attendus mais non fournis, ou « aucun »]
- Rôles activés : [noyau + optionnels, motif d'activation de chacun]
- Rôles non activés : [motif, ou « aucun »]
- Relecteur : [nom ou rôle] — Porteur destinataire : [nom ou rôle]

## Verdict

**[Go | Go avec réserves | No-go]**

[Deux à cinq phrases : l'état du dossier, ce qui fonde le verdict.]

Réserves assumées (si go avec réserves) :
- [ALN-xx] : [risque assumé, par qui, réexamen le (date)]

Findings bloquants (si no-go) :
- [ALN-xx] : [ce qui doit être fermé pour repasser en revue]

## Findings

### [ALN-001] [Titre court du problème]

- Sévérité : critique | majeur | moyen | mineur
- Rôles concernés : [rôles]
- Documents : [document + section]
- Constat : [ce qui est écrit]
- Problème : [conséquence si non corrigé]
- Correction proposée : [action, document à modifier]
- Arbitrage requis : oui | non — [options si oui]

[…findings classés par sévérité décroissante…]

## Points forts constatés

- [Ce qui est cohérent et ne doit pas être cassé par les corrections.]

## Questions ouvertes nouvelles

- [Versées au registre, avec identifiants.]

## Actions proposées

| Action | Document | Responsable suggéré | Échéance suggérée |
|---|---|---|---|
| […] | […] | […] | […] |

## Limites de la revue

- [Documents non fournis, angles non couverts, compétences absentes.]
```

## Exemple générique

Revue du dossier « réservation de salles » avant baseline du MVP :
verdict **go avec réserves**. Aucun critique. Un majeur assumé :
ALN-004, l'expiration des demandes non validées (48 h) est dans les
flux mais absente des critères d'acceptation — risque assumé par le
porteur, correction avant la première mise en production, réexamen à
la revue suivante. Deux moyens : vocabulaire « créneau » / « plage »
utilisé indifféremment (ALN-007) ; parcours d'erreur de la salle
désactivée incomplet (ALN-009). Points forts : invariants numérotés et
cités partout, hors périmètre tenu.

## Critères de qualité

- Le verdict est en tête, motivé en quelques phrases, lisible sans
  parcourir les findings.
- Chaque finding cite ses documents et sections ; aucun constat de
  mémoire.
- Les sévérités suivent la grille du skill `alignment-review` :
  impact si non corrigé, pas effort de correction.
- Les réserves d'un go conditionnel sont énumérées dans le verdict,
  avec porteur et date de réexamen.
- Les limites de la revue sont dites : ce qui n'a pas été relu ne
  doit pas passer pour validé.

## Anti-patterns

- Rapport sans verdict, qui laisse le porteur deviner s'il peut avancer.
- Findings de forme noyant les findings de fond, sans classement.
- Critique sans conséquence énoncée, ou sévérité gonflée pour peser.
- Revue qui réécrit les documents au lieu de proposer des corrections.
- Rapport archivé sans lien avec la baseline qu'il concerne.

## Definition of Ready

- [ ] Motif, périmètre, versions et rôles activés écrits en tête.
- [ ] Verdict motivé, réserves ou bloquants énumérés.
- [ ] Findings au format canonique, classés par sévérité.
- [ ] Points forts, questions nouvelles et actions proposées présents.
- [ ] Limites de la revue explicites.
