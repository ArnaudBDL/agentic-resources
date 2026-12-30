# 08 — Conteneurs (Docker)

## Objet

Ce chapitre décrit le rôle des conteneurs dans le projet : services conteneurisés, orchestration locale, volumes, réseaux et commandes usuelles. La méthode générale relève du skill conteneurs de la bibliothèque ; ici, le paramétrage du projet.

## Rôle des conteneurs

- [Ce qui est conteneurisé et pourquoi ; ce qui ne l'est pas et pourquoi]
- Environnements concernés : [développement, recette, production…]

## Services conteneurisés

| Service | Image ou build | Rôle |
|---|---|---|
| [service] | [image de base ou Dockerfile du projet] | [rôle] |
Question guide : chaque service a-t-il un seul rôle ?

## Orchestration

- Fichiers d'orchestration : [emplacement et variantes par environnement]
- Démarrage et arrêt : [commandes génériques]
- Ordre de démarrage et dépendances : [règles]

## Volumes

| Volume | Contenu | Persistance attendue |
|---|---|---|
| [volume] | [données, uploads, cache…] | [à sauvegarder ou jetable] |

## Réseaux

- [Réseaux définis, services exposés, ports publiés en générique]
- [Ce qui n'est volontairement pas exposé à l'extérieur]

## Commandes usuelles

```bash
[commande générique de démarrage]
[commande générique de consultation des journaux]
[commande générique d'ouverture d'un shell dans un service]
```
Aucune commande copiée d'un environnement réel avec ses noms d'hôtes ou d'utilisateurs.

## Bonnes pratiques

- Distinguer les volumes à sauvegarder des volumes jetables, et le dire dans le tableau.
- Documenter les images par leur rôle et leur version majeure, pas par un digest figé.
- Renvoyer au skill `docker-project-layout-skill` pour la méthode, garder ici les choix du projet.

## Références

- Chapitre 07 — Environnements
- Chapitre 09 — Reverse proxy
- Skill `docker-project-layout-skill`
