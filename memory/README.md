# Memory

Le répertoire `memory/` contient les stratégies, configurations et
mécanismes réutilisables permettant aux agents IA de conserver et de
réutiliser des informations, pour maintenir la continuité du travail
et préserver les décisions. Il contient des mécanismes, pas les
données des projets : le contexte de travail d'un projet vit dans
son `.ai/`, les formats de reprise dans `schemas/` et les conventions
de session.

## État actuel

1 ressource au catalogue [registry/memory.yaml](../registry/memory.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `contextual/` — sélection et gestion du contexte pertinent :
  rempli (1).
- `short-term/`, `long-term/`, `persistence/` : encore vides,
  plan à remplir.

## Format d'une ressource

Chaque mécanisme de mémoire précisera :

1. **Objet** : ce qui est conservé, et pour quel usage.
2. **Durée de vie** : session, tâche, projet ou durable, et les
   règles d'expiration ou de révision.
3. **Écriture et relecture** : quand l'information est enregistrée,
   quand et comment elle est retrouvée.
4. **Fiabilité** : comment les informations obsolètes ou
   contradictoires sont détectées et écartées.
5. **Sécurité** : ce qui ne doit jamais être mémorisé (secrets,
   données personnelles) et les permissions d'accès.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/memory.yaml](../registry/memory.yaml).

## Principe fondamental

La mémoire doit permettre aux agents de travailler avec un contexte
pertinent, fiable et actualisé, sans devenir une source incontrôlée
d'informations obsolètes ou contradictoires.
