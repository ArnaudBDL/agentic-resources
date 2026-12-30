# Orchestration

Le répertoire `orchestration/` contient les stratégies et
mécanismes permettant de coordonner plusieurs agents IA :
répartition des responsabilités, délégation des tâches, échanges
entre agents. Frontière : les workflows définissent les étapes du
travail, les agents réalisent les missions ; l'orchestration définit
comment les agents collaborent entre eux.

## État actuel

2 ressources au catalogue [registry/orchestration.yaml](../registry/orchestration.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `delegation/` — règles de délégation et de reprise de tâche :
  rempli (1).
- `coordination/` — mécanismes de synchronisation et de suivi :
  rempli (1).
- `strategies/`, `communication/` : encore vides, plan à remplir.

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
