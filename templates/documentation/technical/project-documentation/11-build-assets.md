# 11 — Build des assets

## Objet

Ce chapitre décrit la compilation des assets frontend : outil, environnements de build, commandes, résultat et intégration à la CI/CD. Si le projet n'a pas d'assets à compiler, le chapitre le dit en une ligne.

## Objectif

[Ce qui est compilé : scripts, styles, images, polices… et pourquoi une étape de build est nécessaire.]

## Stack frontend concernée

- [Renvoi au chapitre 04 pour la stack ; ici uniquement ce qui touche au build]
- [Gestionnaire de paquets et fichier de verrouillage]

## Outil de build

- Outil : [nom et version majeure]
- Configuration : [emplacement du fichier de configuration]
- Optimisations de production : [minification, empreintes de fichiers, découpage…]

## Environnements de build

- [Build local de développement : rechargement, source maps]
- [Build de production : où il s'exécute, par qui ou quoi]

## Commandes de build

```bash
[commande générique d'installation des dépendances]
[commande générique de build de production]
```

## Résultat du build

- Dossier de sortie : [emplacement logique]
- Versionné ou généré : [règle appliquée]
- Cache navigateur : [stratégie d'invalidation]

## Intégration CI/CD

- [Étape de build dans le pipeline, renvoi au chapitre 13]
- [Échec de build : ce qui bloque la livraison]

## Bonnes pratiques

- Le build de production doit être reproductible depuis le dépôt, sans étape manuelle cachée.
- Documenter la stratégie de cache : c'est elle qui explique les « anciens écrans » après déploiement.
- Ne pas versionner les assets générés, sauf décision explicite et motivée ici.

## Références

- Chapitre 04 — Frontend
- Chapitre 13 — CI/CD
- Chapitre 14 — Déploiement
