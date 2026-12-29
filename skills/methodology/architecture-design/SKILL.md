---
name: architecture-design
description: conçoit l'architecture de base d'un projet logiciel. utiliser pour définir les composants, leurs responsabilités, leurs interactions et les décisions techniques structurantes.
---

# Architecture Design

## Objectif

Concevoir ou faire évoluer une architecture adaptée aux besoins,
aux contraintes et au contexte du projet.

Ce skill produit une proposition d'architecture vérifiable. Les décisions
structurantes sont soumises aux règles d'autonomie applicables.

## Entrées

Selon leur disponibilité :

- les besoins et critères d'acceptation ;
- le contexte et les contraintes du projet ;
- l'architecture et les composants existants ;
- les technologies imposées ou déjà choisies ;
- les conventions, policies et décisions applicables.

## Instructions

### 1. Analyser le contexte

- Identifier les fonctionnalités et contraintes qui influencent l'architecture.
- Examiner les composants et décisions déjà présents.
- Identifier les technologies imposées et leurs limites pertinentes.
- Repérer les informations indispensables qui restent inconnues.
- Ne pas inventer d'exigences métier ou techniques.

### 2. Définir les responsabilités

- Identifier les principaux composants nécessaires.
- Définir une responsabilité claire pour chacun.
- Identifier leurs frontières et leurs dépendances.
- Limiter le couplage et éviter les responsabilités dupliquées.
- Conserver une structure proportionnée aux besoins.

### 3. Définir les interactions

- Identifier les échanges entre composants.
- Décrire les principaux flux de données.
- Identifier les intégrations et systèmes externes nécessaires.
- Préciser les contraintes de sécurité, de confidentialité et de fiabilité
  pertinentes pour ces échanges.
- Signaler les dépendances circulaires ou les responsabilités ambiguës.

### 4. Comparer les choix structurants

Lorsque plusieurs solutions pertinentes existent :

- présenter les options et leurs conséquences ;
- évaluer leur compatibilité avec les besoins et les contraintes ;
- privilégier une solution simple et maintenable ;
- identifier les décisions qui nécessitent une confirmation ou un arbitrage.

Ne pas présenter une proposition comme une décision validée.

### 5. Préparer l'architecture de base

- Décrire les composants retenus et leurs responsabilités.
- Décrire leurs interactions et dépendances.
- Identifier les choix technologiques nécessaires.
- Proposer une organisation initiale adaptée, sans imposer
  une arborescence universelle.
- Identifier les décisions à enregistrer selon la convention
  `conventions/general/decision-recording.md`.

### 6. Vérifier la proposition

- Vérifier que l'architecture répond aux besoins connus.
- Vérifier qu'elle respecte les décisions et conventions applicables.
- Examiner les impacts sur les composants existants.
- Identifier les risques, limites et informations manquantes.
- Signaler ce qui reste à confirmer avant l'implémentation.

## Contraintes

- Respecter les décisions déjà validées.
- Ne pas modifier une architecture existante hors du périmètre demandé.
- Ne pas choisir une technologie structurante en contradiction
  avec les règles ou décisions applicables.
- Ne pas ajouter de complexité sans bénéfice identifié.
- Demander les arbitrages requis par la policy human-in-the-loop.

## Résultat attendu

- Architecture de base adaptée aux besoins connus.
- Composants et responsabilités identifiés.
- Interactions et dépendances principales décrites.
- Choix structurants et compromis explicités.
- Risques et décisions en attente signalés.
- Éléments nécessaires à la planification et à l'initialisation disponibles.