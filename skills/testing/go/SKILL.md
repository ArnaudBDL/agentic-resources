---
name: go-testing
description: Écrire et faire tourner les tests Go (unitaires table-driven, intégration, benchmarks, fuzzing ciblé) avec la bibliothèque standard. / Write and run Go tests.
status: draft
maturity: experimental
---

# Skill — Tests Go

Statut : draft / experimental, non éprouvé sur un projet réel.

## Objectif

Tests rapides, déterministes, table-driven quand les cas se
ressemblent, bibliothèque standard d'abord (`testing`,
`httptest`), découpés par domaine en miroir des paquets.

## Entrées

- Version Go retenue à l'interview (`<version>` jamais devinée),
  convention Go et workflow de stratégie de tests.
- Critères d'acceptation ; frontières externes à simuler
  (base, HTTP sortant, horloge, aléatoire).

## Instructions

1. **Table-driven** pour les fonctions pures et validations :
   nom de cas explicite, sous-tests, échec lisible.
2. **Handlers HTTP** via `httptest` : statuts 401/403/404/405/
   500, format d'erreur homogène, pagination dans l'URL,
   autorisation (un utilisateur ne voit pas les données d'un
   autre — tests IDOR).
3. **Intégration base** : base éphémère ou conteneur de test,
   migrations appliquées, fixtures par domaine, nettoyage
   garanti ; jamais la base de développement partagée.
4. **Concurrence** : détecteur de race en CI, contextes annulés
   testés, pas de `sleep` comme synchronisation.
5. **Benchmarks/fuzzing** seulement là où la performance ou le
   parsing le justifie, résultats consignés, pas en CI bloquante
   sans décision.
6. Bugfix : test de non-régression d'abord.
7. Couverture sur la logique métier, seuils décidés avec
   l'humain, `go vet` et audit de vulnérabilités en CI.

## Vérification

- [ ] `go test ./...` vert, race detector en CI.
- [ ] Aucun appel réseau réel, aucun secret dans les tests.
- [ ] Cas d'erreur et d'autorisation couverts, pas seulement
      le chemin heureux.

## Limites

Ne remplace ni la convention Go ni la stratégie de tests ;
les parcours navigateur relèvent de Playwright.
