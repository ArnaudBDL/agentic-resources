# Template — Cross-System Publication Contract (contrat de publication inter-systèmes)

## Objectif

Contractualiser ce qu'un système publie vers d'autres : événements,
données, fichiers, flux. Quand plusieurs systèmes se parlent sans
contrat, chacun suppose — et les suppositions divergent en production,
la nuit, sans témoin.

## Quand l'utiliser

Dès que deux systèmes ou plus échangent des données de façon durable :
publication d'événements, synchronisation, export consommé par un
tiers, webhook, flux partagé. S'écrit après les règles métier des
données publiées, avec les contrats d'interface dont il est le pendant
asynchrone et durable.

## Format canonique

```markdown
# Contrat de publication — [Émetteur] vers [récepteurs]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version du contrat : [x.y] — Date : [AAAA-MM-JJ]
- Émetteur : [système, responsable]
- Récepteurs : [systèmes, responsables, usages déclarés]
- Règles métier de référence : [document + version]

## Publications

### PUB-01 — [Nom de l'événement ou du jeu de données]

- Déclencheur métier : [fait métier qui provoque la publication,
  cité depuis les règles ou les flux]
- Contenu : [champs, types, champs garantis, données exclues]
- Identifiant : [unicité, format, clé de déduplication]
- Horodatage : [instant métier vs instant d'émission, fuseau]

## Garanties

- Livraison : [au moins une fois / au plus une fois / exactement une
  fois visée, et ce que le récepteur doit tolérer]
- Ordre : [garanti par entité / global / non garanti, conséquences]
- Délai : [délai nominal, délai maximal avant alerte]
- Rejeu : [fenêtre de rejeu, procédure, effet sur les récepteurs]
- Échecs : [file d'erreurs, alertes, responsabilité de traitement]

## Propriété et usage des données

- Propriétaire des données : [qui fait foi en cas de divergence]
- Usages autorisés : [ce que les récepteurs peuvent en faire]
- Conservation : [durées côté émetteur et récepteurs, suppression]

## Évolution du contrat

- Compatibilité : [ajouts tolérés, changements cassants, préavis]
- Versionnement : [comment la version est portée et négociée]
- Dépréciation : [délai d'annonce, période de double publication]

## Supervision

- [Indicateurs suivis des deux côtés, seuils d'alerte, contacts.]
```

## Exemple générique

L'outil de réservation publie vers l'agenda partagé de l'organisation :

- PUB-01 `reservation.confirmee` : émis quand une réservation passe en
  statut `confirmée` ; contenu : identifiant de réservation, salle,
  début, fin, titre public — jamais le motif détaillé ni l'identité du
  demandeur si la salle est en usage confidentiel.
- Livraison au moins une fois : le récepteur déduplique sur
  l'identifiant de réservation et la version de l'événement.
- Ordre garanti par réservation : une annulation ne peut pas être
  traitée avant la confirmation qu'elle annule ; en cas de doute, le
  récepteur relit l'état courant auprès de l'émetteur.
- Rejeu : 30 jours ; au-delà, resynchronisation complète par export.
- Propriété : l'outil de réservation fait foi ; l'agenda est un
  affichage, toute divergence se corrige dans le sens émetteur →
  récepteur.

## Critères de qualité

- Chaque publication trace vers un fait métier nommé, pas vers un
  détail technique (« après l'insertion » n'est pas un déclencheur).
- Les garanties disent ce que le récepteur doit tolérer (doublons,
  désordre, retard), pas seulement ce que l'émetteur espère.
- Les données exclues sont nommées : ce qui ne doit jamais transiter
  est aussi important que ce qui transite.
- Le rejeu et la resynchronisation sont des procédures écrites et
  testables, pas des possibilités théoriques.
- L'évolution est prévue : préavis, compatibilité, dépréciation —
  avant le premier changement cassant, pas après.

## Anti-patterns

- Publication « au mieux » sans garantie, consommée comme si elle
  était fiable.
- Récepteur qui devient source de vérité de fait, sans que personne
  l'ait décidé.
- Événement contenant toute l'entité « au cas où », y compris des
  données sensibles inutiles aux récepteurs.
- Ordre supposé garanti alors que rien ne l'assure.
- Changement de format déployé un vendredi, découvert par les
  récepteurs le lundi.

## Definition of Ready

- [ ] Émetteur, récepteurs et usages déclarés identifiés, responsables
      nommés des deux côtés.
- [ ] Publications décrites : déclencheur métier, contenu, exclusions,
      identifiants.
- [ ] Garanties de livraison, ordre, délai, rejeu et échecs écrites.
- [ ] Propriété des données et conservation tranchées.
- [ ] Évolution et dépréciation prévues, supervision définie.
