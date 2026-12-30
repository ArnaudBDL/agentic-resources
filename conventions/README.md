# Conventions

Le répertoire `conventions/` contient les règles et standards de
conception et de développement adoptés dans les projets : comment les
applications et leurs composants doivent être conçus, organisés et
écrits. Une convention dit comment bien faire ; ce qui est obligatoire
ou interdit relève de `policies/`.

## État actuel

45 ressources au catalogue [registry/conventions.yaml](../registry/conventions.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `architecture/` — structure des applications et des projets : rempli (5).
- `databases/` — règles par base de données : rempli (3).
- `devops/` — intégration, déploiement, docker : rempli (2).
- `frameworks/` — règles par framework : rempli (4).
- `general/` — règles transversales (nommage, formatage, Git,
  documentation, projection Copilot…) : rempli (23).
- `identity/` — entité User, authentification, mémo anti-phishing :
  rempli (4).
- `languages/` — règles par langage : rempli (4).

Les comptes sont ceux du catalogue ; le détail par domaine y fait foi.

## Format d'une ressource

Chaque convention est un fichier Markdown qui précise :

1. Son objectif.
2. Son périmètre d'application.
3. Les règles obligatoires.
4. Les recommandations éventuelles.
5. Les exceptions autorisées.
6. Des exemples conformes, génériques.
7. Les critères de validation.

Les règles doivent être explicites et vérifiables.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/conventions.yaml](../registry/conventions.yaml).

## Principe fondamental

Les conventions constituent le référentiel commun des pratiques de
développement : elles rendent les résultats des agents homogènes et
conformes aux méthodes définies.
