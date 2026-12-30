# Evaluations

Le répertoire `evaluations/` contient les ressources permettant
d'évaluer la qualité, la fiabilité et l'efficacité des composants de
cette bibliothèque : vérifier qu'un agent, un skill, un workflow ou un
template produit le résultat attendu, et détecter les régressions.
Il ne contient pas les règles elles-mêmes — conventions et policies
disent ce qui doit être respecté, les évaluations le mesurent.

## État actuel

2 ressources au catalogue [registry/evaluations.yaml](../registry/evaluations.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `skills/`, `agents/` : remplis (1 chacun).
- `workflows/`, `tools/`, `templates/`, `benchmarks/`, `datasets/`,
  `reports/` : encore vides, plan à remplir au fil des besoins.

## Format d'une ressource

Chaque évaluation précisera :

1. **Objectif** : comportement à vérifier.
2. **Ressource cible** : agent, skill, workflow ou autre composant,
   cité par son identifiant au catalogue.
3. **Contexte et entrées** : environnement, prérequis, instructions
   et données utilisées.
4. **Résultat attendu** : comportement ou livrable de référence.
5. **Critères de réussite** : conditions vérifiables.
6. **Méthode** : procédure d'exécution, reproductible.
7. **Résultats et statut** : observations, mesures, réussite, échec
   ou évaluation incomplète.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/evaluations.yaml](../registry/evaluations.yaml).

## Principe fondamental

Une évaluation ne vérifie pas qu'un agent a exécuté des
instructions ; elle vérifie que le résultat obtenu est correct,
fiable, conforme aux exigences et reproductible.
