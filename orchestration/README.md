# Orchestration

Le répertoire `orchestration/` contiendra les stratégies et
mécanismes permettant de coordonner plusieurs agents IA :
répartition des responsabilités, délégation des tâches, échanges
entre agents. Frontière : les workflows définissent les étapes du
travail, les agents réalisent les missions ; l'orchestration définit
comment les agents collaborent entre eux.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/orchestration.yaml](../registry/orchestration.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir :

- `strategies/` — stratégies de coordination entre agents.
- `coordination/` — mécanismes de synchronisation et de suivi.
- `delegation/` — règles de délégation et de reprise de tâche.
- `communication/` — formats et canaux d'échange entre agents.

## Format d'une ressource

Chaque mécanisme d'orchestration précisera :

1. **Objet** : le problème de coordination résolu.
2. **Rôles mobilisés** : agents ou types d'agents concernés et leurs
   responsabilités respectives.
3. **Déclenchement et déroulement** : quand le mécanisme s'applique
   et comment les échanges s'enchaînent.
4. **Gestion des erreurs** : échec d'un agent, tâche orpheline,
   reprise ou escalade vers un humain.
5. **Résultat attendu** : livrables et critères de fin.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/orchestration.yaml](../registry/orchestration.yaml).

## Principe fondamental

L'orchestration définit comment les agents collaborent, les
workflows définissent les étapes du travail, les agents réalisent
les missions : ces responsabilités doivent rester distinctes.
