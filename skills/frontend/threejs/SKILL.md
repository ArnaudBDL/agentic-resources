---
name: threejs
description: >-
  Intégrer une scène Three.js (rendu, caméra, chargement de modèles, performance) quand un projet web exige de la 3D interactive. / Integrate a Three.js scene (rendering, camera, model loading, performance) when a web project needs interactive 3D.
status: draft
maturity: experimental
---

# Three.js : 3D dans le navigateur

> Statut : draft / experimental, non éprouvé sur un projet réel. À valider avant usage répété.

## Objectif
Ajouter une scène 3D interactive à un projet web sans dégrader le reste : chargement
différé, budget de performance explicite, repli propre sans WebGL, et intégration dans
l'architecture imposée (feature autonome, composants partagés inchangés).

## Entrées
- Objectif de la scène : présentation, configurateur, visualisation de données, jeu léger
- Modèles et textures : formats, poids, droits d'utilisation
- Appareils cibles et niveau de performance acceptable
- Interactions requises : orbite, sélection, animation, saisie
- Repli attendu si WebGL est absent ou trop lent

## Instructions
- 1. Isoler la 3D dans une feature autonome ; le reste de l'application ne connaît que son interface d'entrée/sortie.
- 2. Charger la bibliothèque et les modèles en différé : la page reste utilisable avant et sans la scène.
- 3. Fixer un budget : poids total des modèles/textures, nombre d'objets, images par seconde visées sur l'appareil cible le plus faible.
- 4. Structurer la scène : initialisation, boucle de rendu, redimensionnement, libération des ressources à la destruction du composant.
- 5. Ne jamais laisser la boucle de rendu tourner quand la scène est hors écran ou l'onglet masqué.
- 6. Valider les modèles chargés (format, taille) et gérer l'échec de chargement par un message et un repli visuel.
- 7. Rendre les interactions accessibles : alternative clavier ou liste pour l'information portée par la 3D.
- 8. Respecter prefers-reduced-motion : animations réduites ou désactivées sur demande du système.
- 9. Styles du conteneur en SCSS comme le reste du projet ; aucun style global injecté par la scène.
- 10. Tester sur un appareil modeste réel ou émulé, pas seulement sur la machine de développement.
- 11. Documenter les formats d'assets et la chaîne de préparation (compression, niveaux de détail) dans docs/.
- 12. Versions en placeholder <version> jusqu'à l'interview, puis épinglées.

## Vérification
- Page utilisable avant le chargement de la scène et sans WebGL
- Mesure d'images par seconde sur l'appareil cible le plus faible
- Redimensionnement et navigation aller-retour sans fuite (mémoire, écouteurs)
- Modèle introuvable ou corrompu : repli affiché, pas d'écran blanc
- prefers-reduced-motion respecté

## Limites
- Ne couvre ni la modélisation 3D ni les moteurs de jeu complets.
- La performance dépend des assets : sans budget tenu, ce skill ne garantit rien.
- Draft non éprouvé : valider sur un premier projet avant généralisation.

## Quand l'utiliser, quand s'abstenir
- Utiliser : produit à visualiser, espace à explorer, données spatiales, démonstration interactive.
- S'abstenir : simple illustration qu'une image ou une vidéo rend mieux, public sur appareils très modestes sans repli.
- Le budget d'assets se fixe avant la production des modèles, pas après.
- Prévoir l'alternative non-3D de l'information dès la conception.

## Exemple générique de déroulé
- 1. La page affiche d'abord le contenu et une image de repli ; la scène se charge ensuite.
- 2. L'utilisateur fait pivoter l'objet ; les informations clés restent lisibles en liste à côté.
- 3. Sur appareil modeste, la qualité s'ajuste : moins de détails, fluidité préservée.
- 4. En quittant la page, la scène libère ses ressources ; revenir ne double pas la mémoire.

## Erreurs fréquentes
- Charger plusieurs mégaoctets de modèles avant le premier affichage utile.
- Laisser la boucle de rendu tourner hors écran ou onglet masqué.
- Oublier de libérer géométries et textures à la destruction du composant.
- Rendre l'information accessible uniquement par la manipulation 3D.
- Tester uniquement sur une machine de développement puissante.

## Promotion hors draft
- Éprouver sur un projet réel avec mesure sur appareil modeste.
- Consigner les écarts et corriger ce skill avant promotion.
- Promotion sur décision humaine, statut mis à jour dans le registry.
