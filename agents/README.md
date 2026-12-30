# Agents

Le répertoire `agents/` contient les définitions des agents IA
spécialisés : un rôle, des responsabilités précises, un périmètre
d'intervention et une autonomie définie. Un agent mobilise des
skills et suit des workflows ; il ne les remplace pas — le savoir-faire
vit dans `skills/`, l'enchaînement des processus dans `workflows/`.

## État actuel

4 ressources au catalogue [registry/agents.yaml](../registry/agents.yaml),
toutes en statut `draft` / maturité `experimental`. La liste des
ressources fait foi au catalogue, pas ici : une ressource absente du
catalogue n'est pas sélectionnable.

## Organisation

- `development/` — agents de développement et d'initialisation de
  projet, dont l'agent qui conduit l'initialisation décrite dans
  [BOOTSTRAP.md](../BOOTSTRAP.md) : rempli (4 ressources au catalogue).
- `analysis/`, `architecture/`, `database/`, `debugging/`, `devops/`,
  `documentation/`, `maintenance/`, `monitoring/`, `planning/`,
  `review/`, `security/`, `testing/` — plan à remplir.

## Format d'une ressource

Chaque agent est décrit dans un fichier Markdown, avec un frontmatter
natif (`description`, `tools` restreints) permettant son installation
en `.github/agents/<nom>.agent.md` dans un projet. La définition
précise :

1. **Mission** : objectif principal de l'agent.
2. **Responsabilités** : activités qu'il peut prendre en charge.
3. **Autonomie** : décisions qu'il peut prendre sans intervention humaine.
4. **Compétences et ressources** : capacités nécessaires, skills,
   conventions, templates et outils mobilisables, cités par leur chemin.
5. **Procédure** : méthode générale de travail.
6. **Limites** : opérations nécessitant une autorisation ou un arbitrage.
7. **Validation et résultat attendu** : contrôles avant de terminer,
   livrables et critères de réussite.

La définition décrit les responsabilités et le comportement de
l'agent sans dupliquer les instructions des skills qu'il mobilise.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/agents.yaml](../registry/agents.yaml).

## Principe fondamental

Un agent représente une responsabilité autonome au sein d'un
processus d'ingénierie logicielle : comprendre une mission, décider,
mobiliser les ressources nécessaires, exécuter et vérifier — tout en
conservant la maîtrise humaine des décisions structurantes.
