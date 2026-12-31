---
name: angular-testing
description: Écrire et faire tourner les tests d'une application Angular (unitaires composants/services, intégration, gardes et intercepteurs) avec le lanceur retenu à l'interview. / Write and run Angular tests.
status: draft
maturity: experimental
---

# Skill — Tests Angular

Statut : draft / experimental, non éprouvé sur un projet réel.

## Objectif

Tester le comportement observable (rendu, interactions, appels
API simulés, navigation gardée), pas l'implémentation interne.
Découpage par domaine en miroir de `features/`, `pages/`,
`shared/`, `layouts/` ; jamais un fichier de tests fourre-tout.

## Entrées

- Version Angular et lanceur retenus à l'interview (outillage
  natif du framework ou Jest/Vitest selon la stack) : `<version>`
  jamais devinée.
- Critères d'acceptation de la feature ; convention Angular et
  workflow de stratégie de tests de la bibliothèque.

## Instructions

1. **Services et logique pure d'abord** : tests unitaires sans
   DOM, dépendances simulées aux frontières (HTTP via le double
   du client HTTP du framework, jamais d'appel réseau réel).
2. **Composants** : rendu via le banc d'essai du framework,
   requêtes par rôle/libellé accessibles plutôt que sélecteurs
   de structure, états chargement/vide/erreur couverts.
3. **Gardes, intercepteurs, résolveurs** : cas autorisé et
   refusé (401/403, redirection connexion), en-têtes et
   renouvellement de session simulés.
4. **Formulaires** : validation, messages FR/EN, indicateur de
   force du mot de passe, soumission bloquée si invalide.
5. **Listes** : pagination/filtres/tri reflétés dans l'URL,
   rejouables depuis un lien partagé.
6. Bugfix : test de non-régression d'abord, rouge, puis correctif.
7. Couverture utile sur la logique métier et les gardes, pas de
   seuil cosmétique baissé pour passer ; seuils décidés avec
   l'humain et tenus en CI.

## Vérification

- [ ] Suite verte en local et en CI, aucun test réseau réel.
- [ ] Chaque feature a ses tests par domaine ; gardes testées
      dans les deux sens.
- [ ] Aucun secret ni donnée réelle dans les fixtures de test.

## Limites

Les parcours critiques de bout en bout relèvent du skill
Playwright ; ce skill ne duplique pas la stratégie de tests.
