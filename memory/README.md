# Memory

Le répertoire `memory/` contiendra les stratégies, configurations et
mécanismes réutilisables permettant aux agents IA de conserver et de
réutiliser des informations, pour maintenir la continuité du travail
et préserver les décisions. Il contient des mécanismes, pas les
données des projets : le contexte de travail d'un projet vit dans
son `.ai/`, les formats de reprise dans `schemas/` et les conventions
de session.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/memory.yaml](../registry/memory.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir :

- `short-term/` — mémoire de session et de tâche en cours.
- `long-term/` — mémoire durable entre sessions.
- `contextual/` — sélection et gestion du contexte pertinent.
- `persistence/` — mécanismes de stockage et de relecture.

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
