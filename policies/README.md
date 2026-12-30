# Policies

Le répertoire `policies/` contient les règles obligatoires qui
encadrent le comportement des agents IA et l'utilisation des
ressources agentiques : limites, obligations, permissions et
exigences de sécurité. Contrairement aux conventions, qui disent
comment bien faire, les policies définissent ce qui doit être
respecté ou interdit.

## État actuel

8 ressources au catalogue [registry/policies.yaml](../registry/policies.yaml),
toutes en statut `draft` / maturité `experimental`, et la famille est
annoncée dans [registry/index.yaml](../registry/index.yaml). La liste
des ressources fait foi au catalogue, pas ici : une ressource absente
du catalogue n'est pas sélectionnable, et un emplacement encore vide
n'est pas une ressource existante.

## Organisation

- À la racine de la famille — policies transversales (validation
  humaine et règle d'exécution, génération non destructive,
  validation des ressources) : rempli (3).
- `security/` — hygiène des secrets et baseline de sécurité
  applicative : rempli (2).
- `quality/`, `permissions/`, `git/` : remplis (1 chacun).

## Format d'une ressource

Chaque policy est un fichier Markdown qui précise :

1. Son objectif.
2. Son périmètre d'application.
3. Les obligations.
4. Les interdictions.
5. Les conditions nécessitant une autorisation.
6. Les contrôles attendus.
7. Le comportement en cas de violation.

Les règles doivent être explicites et vérifiables.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/policies.yaml](../registry/policies.yaml).

## Principe fondamental

Les policies définissent les limites obligatoires dans lesquelles
les agents peuvent agir ; l'autonomie des agents ne doit jamais être
interprétée comme une autorisation de contourner ces règles.
