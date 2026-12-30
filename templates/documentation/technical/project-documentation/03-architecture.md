# 03 — Architecture

## Objet

Chapitre central de la documentation : vue d'ensemble du système, composants, flux principaux, découpage interne et choix structurants. Il doit permettre de comprendre le projet avant de lire le code.

## Vue d'ensemble

[Description du système en un paragraphe : ce qu'il fait, ses grandes parties, ses utilisateurs.]
- Style d'architecture : [monolithe, services, événementiel… et pourquoi]

## Composants principaux

| Composant | Rôle | Technologie |
|---|---|---|
| [composant] | [responsabilité en une ligne] | [stack] |
Question guide : chaque composant a-t-il une responsabilité unique et nommable ?

## Schéma logique

[Schéma ou description textuelle des composants et de leurs relations.]
- [Légende : sens des flèches, protocoles, frontières de confiance]

## Flux principaux

- [Flux 1 : parcours type d'une demande, de l'entrée à la réponse]
- [Flux 2 : traitement asynchrone, import, notification…]
Question guide : les flux qui traversent plusieurs composants sont-ils décrits de bout en bout ?

## Découpage logique interne

- Organisation du code : [couches, modules, domaines]
- Règles de dépendance entre parties : [ce qui peut appeler quoi]
- Points d'extension : [où ajouter une fonctionnalité type]

## Contraintes et choix structurants

| Choix | Raison | Conséquence |
|---|---|---|
| [choix structurant] | [contrainte ou arbitrage] | [ce que cela impose au quotidien] |
- Décisions détaillées : [renvoi aux ADR de l'annexe 99]

## Bonnes pratiques

- Décrire les raisons des choix, pas seulement les choix : c'est ce qui évite de les défaire par ignorance.
- Mettre à jour le schéma dès qu'un composant apparaît, disparaît ou change de rôle.
- Garder ce chapitre lisible sans le code ; renvoyer aux chapitres 04 à 06 pour le détail.

## Références

- Chapitre 04 — Frontend
- Chapitre 05 — Backend
- Chapitre 06 — Base de données
- Annexe 99 — Décisions techniques (ADR)
