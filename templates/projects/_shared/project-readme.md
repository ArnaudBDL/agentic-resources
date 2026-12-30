# [Nom du projet]

> Gabarit de README racine d'un projet initialisé. À installer à la
> racine du projet, placeholders remplacés, sections non pertinentes
> retirées. Il oriente humains et agents ; il ne duplique ni le
> contexte ni les règles, qui vivent dans `00-META/`.

## Commencer ici

1. Lire `AGENTS.md` : ordre de lecture obligatoire et workflow.
2. Lire le contexte : `00-META/context/` (identité, vision,
   cadrage, profil technique `stack.yml`, architecture,
   arbitrations ouvertes, risques).
3. Lire les règles applicables dans `00-META/governance/`.
4. Travailler selon le workflow : cadrage, specs, kanban,
   implémentation, review, completion.

## Répertoires principaux

| Répertoire | Rôle |
|---|---|
| `00-META/` | Contexte, gouvernance, skills, playbooks, décisions, gabarits |
| `01-FOUNDATION/` | Inspirations, benchmarks, recherche [si présent] |
| `02-DESIGN/` | Marque, système de design, écrans [si présent] |
| `03-PRODUCT/` | Specs, features, roadmap, kanban |
| `04-ENGINEERING/` | Code exécutable : client, serveur, shell |
| `05-LAB/` | Prototypes et expérimentations [si présent] |
| `09-LEGACY/` | Ancien code et migration [si présent] |

Ne lister que les répertoires réellement générés pour ce projet.

## Contexte du projet

- **Problème** : [le problème que le projet résout]
- **Utilisateurs** : [qui s'en sert]
- **Périmètre** : [ce qui est dedans] — hors périmètre : [ce qui
  n'y est pas]
- **Profil technique** : voir `00-META/context/stack.yml`, qui
  fait foi pour les technologies sélectionnées.

## Workspace d'ingénierie

Le code vit dans `04-ENGINEERING/`, organisé selon le profil :
[client / serveur / shell, ou variante monorepo]. Chaque
application ou service a son propre README décrivant son rôle, sa
stack et ses commandes de développement, build et test.

## Collaboration avec les agents IA

- Point d'entrée : `AGENTS.md`.
- Les ressources communes viennent de la bibliothèque
  `agentic-resources` et sont installées dans le format de
  l'assistant utilisé ; les adaptations locales sont documentées.
- Aucune génération de code avant cadrage et spec de la feature.
- Génération non destructive : ne jamais écraser un fichier
  existant, rapporter créés et préservés.

## Règles

- Aucun secret dans un fichier versionné ; `.gitignore` de
  référence à la racine avant le premier commit.
- Ajout git sélectif, jamais d'ajout global aveugle.
- Les décisions qui engagent le projet attendent une validation
  humaine explicite.
