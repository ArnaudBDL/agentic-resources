# Schemas

Le répertoire `schemas/` contient les schémas définissant les
structures et contrats de données utilisés par les ressources
agentiques : valider les informations échangées, stockées ou
produites. Un schéma définit la forme des données ; il ne définit ni
les décisions des agents, ni les procédures des skills, ni
l'enchaînement des workflows.

## État actuel

9 ressources au catalogue [registry/schemas.yaml](../registry/schemas.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `checkpoints/` — points de reprise : rempli (1).
- `decisions/` — enregistrement des décisions : rempli (1).
- `projects/` — contexte et profil de projet : rempli (2).
- `registry/` — schémas qui valident le registry lui-même : rempli (2).
- `agents/`, `skills/`, `workflows/` : remplis (1 chacun).
- `tasks/` : encore vide.

## Format d'une ressource

JSON Schema est privilégié pour les structures de données JSON et
les documents YAML compatibles, avec une version explicitement
déclarée du standard. D'autres formats peuvent être utilisés
lorsqu'ils sont adaptés à un protocole particulier.

Chaque schéma précise :

1. Son identifiant.
2. Sa version.
3. Son objectif.
4. Les propriétés disponibles.
5. Les types de données.
6. Les champs obligatoires.
7. Les contraintes de validation.
8. Les éventuelles références vers d'autres schémas.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/schemas.yaml](../registry/schemas.yaml).

## Principe fondamental

Un schéma garantit la cohérence, l'interopérabilité et la fiabilité
des données utilisées par le système agentique, sans se substituer
aux règles ni aux procédures qui les produisent.
