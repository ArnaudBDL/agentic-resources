---
name: project-root-organization
description: Responsabilités des répertoires à la racine d'un projet — app/ en mono-application (par défaut) ou apps/<nom>/ en multi justifié, docker, docs, .ai, .github.
status: draft
maturity: experimental
---

# Convention — Responsabilités à la racine d'un projet

Cette convention dit **qui porte quoi** à la racine ; la structure
de référence (`.git`, `.ai`, `app`, `docker`, `docs`) est définie
par `project-workspace-layout.md`, à côté de ce fichier :
`app/` au singulier en mono-application, `apps/<nom>/` en
multi-applications justifié au cadrage.

## Règles

1. **Une responsabilité par répertoire.** Code applicatif dans
   `app/` en mono-application (par défaut, code directement
   dedans ; en mono, jamais `apps/`, jamais de niveau `web/`
   inutile) ou `apps/<nom>/` par application en
   multi-applications justifié au cadrage (`apps/web/`,
   `apps/api/`, `apps/mobile/`…), conteneurs
   dans `docker/`, documentation
   humaine dans `docs/`, travail de l'agent dans `.ai/`,
   plateforme et projection Copilot dans `.github/`.
2. **Ne pas déplacer les fichiers gérés par un framework** pour
   uniformiser la racine ; l'adaptation se documente dans `.ai/`.
3. **Pas de dossier vide de complaisance.** Un répertoire créé
   contient quelque chose d'utile dès sa création, sinon il
   attendra le besoin. Exception : `docker/` est **obligatoire dès
   la génération, jamais absent, jamais vide**, livré rempli :
   compose fonctionnel pour la base de données et les services du
   projet (et l'application si pertinent selon la stack), structure
   `containers/<rôle>/<technologie>/` + `environments/compose.yml`
   et surcouches par environnement (convention `docker`, devops),
   `app/.env.dist` et `docker/.env.dist` alignés (nom imposé, une variable un seul fichier, vérité côté application), commande de
   démarrage documentée dans le README,
   vérification que la base démarre. Un `docker/` absent ou vide
   est un défaut de génération bloquant ; seule exception, un brief
   qui tranche explicitement contre Docker, décision tracée dans le
   plan et le README.
4. **Projet complet dès la génération.** Workflow CI/CD GitHub
   Actions présent, `docker/` rempli (ci-dessus), `.env.dist`,
   fichier de routage lisible, instructions de démarrage vérifiées —
   ou écart explicite signalé pour chaque élément absent.
5. **`.ai/` n'est pas un emplacement de chargement.** Contexte,
   cadrage, notes et provenance y vivent ; `AGENTS.md`,
   `.github/instructions/`, `.github/agents/` et
   `.github/skills/` portent ce que l'assistant charge.
6. **Les ressources communes restent dans la bibliothèque.** Le
   projet reçoit une projection adaptée ; toute adaptation locale
   est documentée comme telle, avec sa provenance dans `.ai/`.
7. **Aucun secret à la racine ni ailleurs dans le dépôt** :
   variables d'environnement et `.env.dist` (nom imposé) à clés vides,
   `.gitignore` de référence avant le premier commit.

## Structure de base imposée (complément)

La racine de référence est celle de
`project-base-structure.md` (même dossier) : `docs/`, `docker/`,
`.database/` (données de la base à la racine, volume ignoré par
Git, au niveau de `app/`, `.github/`, `.ai/` ; aucune source
versionnée dedans, jamais buildée dans le fichier de démarrage ni
dans `app/`), `.github/` (workflows CI/CD obligatoires
dès la génération, agents et skills Copilot copiés en local),
`.ai/`, et `app/` différent à chaque projet avec `app/assets/`
pour tous les projets à interface. Aucune bannière ni message de
démonstration ou d'infrastructure dans l'interface, même en démo,
sur aucune page.
