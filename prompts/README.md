# Prompts

Le répertoire `prompts/` contiendra les instructions et modèles de
prompts réutilisables par les agents IA : formuler des demandes,
structurer des interactions, guider des opérations spécifiques.
Frontière : un prompt est une instruction réutilisable, pas un rôle
(`agents/`), pas un savoir-faire complet (`skills/`), pas un
processus (`workflows/`) ; les gabarits aux formats natifs des
assistants vivent dans `templates/`.

## État actuel

Aucune ressource pour l'instant : c'est un plan à remplir, pas un
contenu disponible. Le catalogue
[registry/prompts.yaml](../registry/prompts.yaml) existe mais déclare
`resources: []` et n'est pas annoncé dans
[registry/index.yaml](../registry/index.yaml), conformément à la
règle : n'annoncer une famille que si elle contient au moins une
ressource. Un agent ne doit pas présenter un répertoire vide de
cette famille comme une ressource existante.

## Organisation

Plan à remplir :

- `system/` — prompts système.
- `tasks/` — prompts de tâches précises.
- `templates/` — modèles de prompts à variables.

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
