---
name: playwright
description: Écrit des tests bout en bout navigateur avec Playwright sur les parcours critiques. Utiliser pour prouver un parcours utilisateur complet. / Writes Playwright end-to-end tests for critical user journeys.
status: draft
maturity: experimental
---

# Playwright

## Objectif

Prouver les parcours qui comptent — connexion, création,
paiement simulé, administration — dans un vrai navigateur,
sans transformer la suite en usine lente et fragile.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Les parcours critiques choisis avec l'humain, pas tous
  les écrans.
- Un environnement de test avec données fabriquées et comptes
  de test dédiés, jamais des comptes réels.
- La version choisie à l'interview, sinon `<version>`.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Peu de tests, bien choisis : chaque parcours critique une
   fois, le reste est couvert en unitaire ou intégration.
2. Sélecteurs par rôle et libellé accessible d'abord
   (`getByRole`, `getByLabel`) ; identifiants de test seulement
   quand l'accessibilité ne suffit pas, et le signaler.
3. Attentes automatiques de Playwright ; jamais de pause
   fixe (`waitForTimeout`) pour « laisser le temps ».
4. État préparé par API ou fixtures, pas en cliquant dix
   écrans avant le vrai test ; session réutilisée proprement.
5. Données isolées par test, nettoyées ou jetables ; aucun
   secret réel, comptes de test documentés sans mot de passe
   dans le dépôt (injectés par l'environnement).
6. Traces et captures conservées en cas d'échec dans la CI
   du projet créé, pour diagnostiquer sans relancer à l'aveugle.
7. Navigateurs ciblés selon l'interview ; ne pas tout tester
   partout par défaut.

## Vérification

- La suite passe deux fois de suite sans retouche.
- Un échec produit trace et capture exploitables.
- La durée totale reste compatible avec la CI du projet.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas couvrir en bout en bout ce qu'un test unitaire
  prouve plus vite et plus sûrement.
- Ne jamais tester contre la production ni avec des données
  réelles.
- Un test instable est corrigé ou retiré avec ticket,
  pas relancé en boucle.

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
