# Evaluations

Le répertoire `evaluations/` contiendra les ressources permettant
d'évaluer la qualité, la fiabilité et l'efficacité des composants de
cette bibliothèque : vérifier qu'un agent, un skill, un workflow ou un
template produit le résultat attendu, et détecter les régressions.
Il ne contient pas les règles elles-mêmes — conventions et policies
disent ce qui doit être respecté, les évaluations le mesurent.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/evaluations.yaml](../registry/evaluations.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir, par type de ressource évaluée et par nature de
contrôle :

- `agents/`, `skills/`, `workflows/`, `tools/`, `templates/` —
  évaluations des ressources de chaque famille.
- `benchmarks/` — mesures comparatives reproductibles.
- `datasets/` — jeux de données d'évaluation.
- `reports/` — rapports de résultats.

Le détail (types d'évaluation, méthode, gestion des échecs) sera
écrit avec la première ressource de la famille, à partir d'un cas
réel plutôt qu'en avance.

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
