# Template — Client Architecture (architecture client)

## Objectif

Décrire comment les surfaces clientes (web, mobile, desktop) sont
structurées pour servir les flux et consommer les contrats : couches,
responsabilités, état, navigation, mode dégradé. C'est la dernière
spec de construction dans le séquencement : elle sert le produit
cadré, elle ne le redéfinit pas.

## Quand l'utiliser

Dès qu'il y a une interface utilisateur non triviale, plusieurs
surfaces, ou des exigences de fonctionnement dégradé (hors ligne,
connexion lente). Pour une page unique sans état, quelques paragraphes
suffisent ; le gabarit se remplit à proportion.

## Format canonique

```markdown
# Architecture client — [Nom du produit]

- Statut : brouillon | en revue | baseline [identifiant] | remplacée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Références : [flux, contrats d'interface, versions]
- Surfaces : [web / mobile / desktop, versions minimales supportées]

## Vue d'ensemble

[Principe directeur en quelques phrases : ce qui est partagé entre
surfaces, ce qui est spécifique, où vit la logique métier côté client.]

## Couches et responsabilités

### Présentation
[Écrans, composants, navigation ; ce que cette couche ne fait jamais.]

### Domaine client
[Règles locales : validation immédiate, calculs d'affichage, brouillons.
Distinguer ce qui est recalculé localement de ce qui fait foi côté serveur.]

### État et persistance locale
[État éphémère, état persisté, durées, purge, données sensibles exclues.]

### Réseau et synchronisation
[Appels aux contrats, cache, files d'attente, résolution de conflits,
rejeux.]

## Conventions inter-surfaces

- [Vocabulaire, ton, formats de dates et de nombres, accessibilité,
  langues : ce qui est identique partout.]
- [Ce qui peut différer par surface, et pourquoi.]

## Mode dégradé et hors ligne

| Situation | Comportement | Ce que l'utilisateur voit |
|---|---|---|
| [perte de connexion, service indisponible, version obsolète…] | […] | […] |

## Mises à jour

- [Comment chaque surface se met à jour, compatibilité avec les
  contrats, versions supportées et fin de support.]

## Questions ouvertes

- [Renvoi au registre.]
```

## Exemple générique

Outil de réservation de salles, surfaces web et mobile :

- Présentation : calendrier par salle, formulaire de demande ; aucun
  écran ne décide seul d'une disponibilité, il affiche l'état renvoyé
  par le serveur et le rafraîchit à la soumission.
- Domaine client : contrôle immédiat des horaires (fin après début,
  créneau non passé) pour un retour rapide ; le serveur reste seul
  juge du chevauchement (INV-01).
- Persistance locale : brouillon de demande conservé 7 jours ;
  aucune donnée d'autres utilisateurs mise en cache.
- Hors ligne : consultation des réservations déjà chargées, demandes
  mises en file et envoyées au retour du réseau avec confirmation
  explicite, jamais d'envoi silencieux différé présenté comme confirmé.

## Critères de qualité

- Chaque couche dit ce qu'elle ne fait pas, pas seulement ce qu'elle fait.
- La frontière entre validation locale (confort) et règle faisant foi
  (serveur) est explicite pour chaque règle métier concernée.
- Le mode dégradé est décrit par situation, avec le message utilisateur.
- Les données persistées localement sont inventoriées, avec purge ;
  les données sensibles exclues sont nommées.
- Les conventions inter-surfaces évitent que chaque surface réinvente
  formats, ton et vocabulaire.

## Anti-patterns

- Logique métier dupliquée côté client sans dire qui fait foi en cas
  de désaccord.
- Cache local de données partagées présenté comme à jour.
- Hors ligne « prévu » sans file d'attente, ni résolution de conflit,
  ni message honnête.
- Architecture décrite en noms de bibliothèques plutôt qu'en
  responsabilités : les bibliothèques changent, les couches restent.
- Surface secondaire traitée en copie dégradée sans décision assumée.

## Definition of Ready

- [ ] Surfaces et versions supportées listées.
- [ ] Couches et responsabilités énoncées, interdits compris.
- [ ] Frontière validation locale / règle faisant foi explicite.
- [ ] Persistance locale inventoriée, purge et exclusions dites.
- [ ] Mode dégradé décrit par situation, mises à jour planifiées.
