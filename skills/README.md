# Skills

Le répertoire `skills/` contient les compétences techniques et
méthodologiques réutilisables par les agents IA. Un skill décrit
comment réaliser une opération précise : entrées nécessaires,
instructions, contraintes et résultat attendu. Il ne définit ni le
rôle d'un agent (`agents/`), ni l'enchaînement complet d'un
processus (`workflows/`), ni les règles de conception générales
(`conventions/`).

## État actuel

22 ressources au catalogue [registry/skills.yaml](../registry/skills.yaml),
toutes en statut `draft` / maturité `experimental`. La liste des
ressources fait foi au catalogue, pas ici : une ressource absente du
catalogue n'est pas sélectionnable.

## Organisation

- `backend/` — skills backend par framework : rempli (2).
- `cms/` — skills CMS : rempli (3).
- `databases/` — skills bases de données : rempli (2).
- `frontend/` — skills frontend par framework : rempli (2).
- `infrastructure/` — déploiement, reverse-proxy, conteneurs, CI :
  rempli (5).
- `methodology/` — cadrage, analyse, documentation, suivi de
  tâches : rempli (6).
- `resource-installer/` — installation des ressources sélectionnées
  dans un projet : rempli (1).
- `tooling/` — outillage de développement : rempli (1).
- `desktop/`, `integrations/`, `languages/`, `testing/` — plan à
  remplir.

Les skills sont sélectionnables selon la tâche et la stack du
projet, et transposables d'une technologie à l'autre en adaptant les
instructions au contexte de chaque stack.

## Format d'un skill

Chaque skill est décrit par un fichier `SKILL.md` dans son propre
répertoire, dont le nom est celui du skill. Le fichier commence par
un frontmatter YAML comportant :

- `name` : l'identifiant du skill, en minuscules avec des tirets,
  égal au nom du dossier ;
- `description` : ce que fait le skill et quand l'utiliser (quoi +
  quand, FR et EN), formulé pour permettre sa sélection par un agent.

Le corps du fichier suit ensuite, dans la plupart des skills
existants, les sections suivantes :

1. **Objectif** : le résultat que le skill permet d'obtenir.
2. **Entrées** : les informations et le contexte nécessaires avant
   de commencer.
3. **Instructions** : la procédure à suivre, étape par étape.
4. **Contraintes** : les règles, limites et interdictions à
   respecter pendant l'exécution.
5. **Résultat attendu** : les livrables et les critères permettant de
   vérifier que l'opération est terminée.

Un skill transversal ou d'installation peut adapter cette structure à
son rôle, à condition de rester explicite sur ses entrées, sa
procédure, ses restrictions et son compte rendu. Les instructions
doivent être génériques et indépendantes d'un projet particulier ;
lorsqu'un skill suppose une convention, une policy ou un autre skill,
il le cite par son chemin dans ce référentiel au lieu de dupliquer
son contenu.

## Renvois

- Par où commencer pour créer un projet : [BOOTSTRAP.md](../BOOTSTRAP.md).
- Règles de contribution à cette bibliothèque : [AGENTS.md](../AGENTS.md).
- Catalogue de la famille : [registry/skills.yaml](../registry/skills.yaml).

## Principe fondamental

Un skill transforme un savoir-faire technique ou méthodologique en
procédure réutilisable et vérifiable : comment réaliser une
opération, dans quel cadre, et comment savoir qu'elle est terminée.
