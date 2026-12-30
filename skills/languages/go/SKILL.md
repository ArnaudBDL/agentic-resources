---
name: go
description: Écrit du Go idiomatique : erreurs explicites, concurrence maîtrisée, binaire simple. Utiliser pour un service, un CLI ou un outil en Go. / Writes idiomatic Go services and CLIs.
status: draft
maturity: experimental
---

# Go

## Objectif

Du Go simple et explicite : erreurs traitées là où elles
naissent, interfaces petites, concurrence justifiée.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le type de programme : service HTTP, CLI, outil interne.
- La convention `go-convention` (lot 1) et la version choisie
  à l'interview, sinon `<version>`.
- Le template visé le cas échéant (`go-rest-api-template`,
  `go-cli-template`, lot 4).

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Structure par domaine sous `apps/` ; `main` mince qui
   assemble, la logique vit dans des paquets testables.
2. Erreurs : retourner avec contexte (`fmt.Errorf("...: %w")`),
   traiter une seule fois, jamais ignorer un retour d'erreur.
3. Interfaces définies côté consommateur, petites ; accepter
   des interfaces, retourner des structs.
4. Concurrence seulement si le besoin est mesuré : contexte
   propagé partout, annulation respectée, pas de goroutine
   sans propriétaire ni condition d'arrêt.
5. `context.Context` en premier paramètre des fonctions qui
   font de l'entrant/sortant ; délais explicites sur le réseau.
6. Configuration par variables d'environnement validées au
   démarrage ; aucun secret dans le code ni les journaux.
7. `gofmt` et `go vet` obligatoires ; tests table-driven
   pour les règles, race detector sur le code concurrent.

## Vérification

- `go vet ./...` et `go test ./...` passent, `-race` si
  concurrence.
- Le binaire se construit seul, sans dépendance système cachée.
- Les erreurs remontent avec un contexte lisible en journal.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas importer un framework lourd pour un besoin simple ;
  la bibliothèque standard d'abord.
- Ne pas partager de mémoire entre goroutines sans
  synchronisation prouvée par le race detector.
- Génériques seulement quand ils simplifient réellement ;
  pas d'abstraction anticipée.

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
