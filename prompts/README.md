# Prompts

Le répertoire `prompts/` contient les instructions et modèles de
prompts réutilisables par les agents IA : formuler des demandes,
structurer des interactions, guider des opérations spécifiques.
Frontière : un prompt est une instruction réutilisable, pas un rôle
(`agents/`), pas un savoir-faire complet (`skills/`), pas un
processus (`workflows/`) ; les gabarits aux formats natifs des
assistants vivent dans `templates/`.

## État actuel

2 ressources au catalogue [registry/prompts.yaml](../registry/prompts.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- `tasks/` — prompts de tâches précises : rempli (1).
- `templates/` — modèles de prompts à variables : rempli (1).
- `system/` — prompts système : encore vide.

## Format d'une ressource

Chaque prompt précisera :

1. Son objectif.
2. Son contexte d'utilisation.
3. Les informations nécessaires.
4. Les variables éventuelles.
5. Les instructions.
6. Le format de réponse attendu.
7. Les contraintes applicables.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/prompts.yaml](../registry/prompts.yaml).

## Principe fondamental

Un prompt constitue une instruction réutilisable ; il ne remplace
ni la responsabilité d'un agent, ni les compétences d'un skill, ni
l'organisation d'un workflow.
