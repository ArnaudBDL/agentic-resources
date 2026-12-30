---
name: mcp
description: Intègre des serveurs MCP à un projet ou à l'environnement de l'agent, en sécurité. Utiliser pour brancher un outil externe via le Model Context Protocol. / Integrates MCP servers safely.
status: draft
maturity: experimental
---

# Mcp

## Objectif

Brancher un serveur MCP utile, au périmètre le plus étroit
possible, sans exposer de secret ni d'accès superflu.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le besoin précis que le serveur couvre et les outils
  qu'il expose, lus dans sa documentation.
- `mcp-configurations-template` pour les configurations types.
- `secrets-hygiene-policy` pour les identifiants éventuels.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Justifier le serveur : quel geste devient possible, quelle
   alternative sans MCP a été écartée et pourquoi.
2. Périmètre minimal : lecture seule par défaut, écriture
   seulement sur les outils nommés, dossiers limités au projet.
3. Configuration versionnée sans secret : noms de variables
   d'environnement seulement, valeurs injectées hors dépôt.
4. Version du serveur épinglée selon l'interview (`<version>`
   sinon) ; une mise à jour se relit comme un changement de
   dépendance.
5. Tester chaque outil exposé sur un cas anodin et vérifier
   ce qu'il peut réellement faire, pas seulement ce qu'il promet.
6. Documenter dans le projet : serveur, rôle, périmètre,
   comment le retirer proprement.
7. Toute action externe irréversible via MCP repasse par le
   feu vert humain, comme n'importe quel autre canal.

## Vérification

- La configuration se charge et les outils répondent.
- Aucun secret dans les fichiers versionnés.
- Le périmètre réel a été éprouvé, pas seulement déclaré.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas brancher un serveur inconnu ou non maintenu sans
  l'avoir signalé comme risque à l'humain.
- Ne pas donner un accès large « au cas où ».
- Ne pas laisser un serveur d'essai branché après l'essai.

- Génération non destructive : diff avant écrasement, feu vert
  humain avant push, publication ou déploiement.
- Aucun secret dans le code ou la configuration versionnée ;
  `.env.example` ne contient que des clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Ne pas ajouter de dépendance sans utilité identifiée et
  alternative écartée en une phrase.

## Résultat attendu

- Le geste décrit est appliqué ou prêt à appliquer, avec les
  fichiers touchés listés.
- Les commandes de vérification et leur résultat sont donnés.
- Les décisions prises, hypothèses et questions restantes
  sont explicites ; le suivi se fait dans GitHub.
