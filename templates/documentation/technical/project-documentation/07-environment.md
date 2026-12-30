# 07 — Environnements

## Objet

Ce chapitre décrit les environnements du projet et leurs différences : développement, recette, production et tout environnement intermédiaire. Il évite les surprises du type « ça marchait en local ».

## Objectif

[À quoi sert chaque environnement et qui l'utilise.]
Question guide : un environnement cité ailleurs (chapitres 01, 14) est-il décrit ici ?

## Environnements existants

| Environnement | Usage | Données | Accès |
|---|---|---|---|
| [développement] | [développement local] | [données de test] | [développeurs] |
| [recette] | [validation] | [données de démonstration] | [équipe, client] |
| [production] | [usage réel] | [données réelles] | [utilisateurs] |

## Développement

- Installation locale : [prérequis et commande générique de démarrage]
- Services requis : [base, cache, files… et comment les obtenir]
- Données initiales : [renvoi au chapitre 06]

## Recette / staging

- [Comment la recette est alimentée et remise à zéro]
- [Différences assumées avec la production]
- Si aucun environnement de recette n'existe, le dire et expliquer comment on valide.

## Production

- [Hébergement en résumé, renvoi aux chapitres 08, 09 et 14]
- [Contraintes propres : fenêtres de maintenance, montée en charge…]

## Gestion des configurations

- Ce qui varie d'un environnement à l'autre : [liste des sujets]
- Où ces variations sont définies : [renvoi au chapitre 10]

## Bonnes pratiques

- Lister explicitement les différences entre environnements : ce sont elles qui créent les incidents.
- Ne pas inventer d'environnement de recette s'il n'existe pas ; documenter la validation réelle.
- Tenir ce chapitre synchronisé avec les chapitres 01 et 14.

## Références

- Chapitre 01 — Accès à l'application
- Chapitre 10 — Configuration
- Chapitre 14 — Déploiement
