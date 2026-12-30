---
name: project-root-organization
description: Responsabilités des répertoires à la racine d'un projet — apps, docker, docs, .ai, .github.
status: draft
maturity: experimental
---

# Convention — Responsabilités à la racine d'un projet

Cette convention dit **qui porte quoi** à la racine ; la structure
de référence (`.git`, `.ai`, `apps`, `docker`, `docs`) est définie
par `project-workspace-layout.md`, à côté de ce fichier.

## Règles

1. **Une responsabilité par répertoire.** Code applicatif dans
   `apps/<surface>/`, conteneurs dans `docker/`, documentation
   humaine dans `docs/`, travail de l'agent dans `.ai/`,
   plateforme et projection Copilot dans `.github/`.
2. **Ne pas déplacer les fichiers gérés par un framework** pour
   uniformiser la racine ; l'adaptation se documente dans `.ai/`.
3. **Pas de dossier vide de complaisance.** Un répertoire créé
   contient quelque chose d'utile dès sa création, sinon il
   attendra le besoin.
4. **`.ai/` n'est pas un emplacement de chargement.** Contexte,
   cadrage, notes et provenance y vivent ; `AGENTS.md`,
   `.github/instructions/`, `.github/agents/` et
   `.github/skills/` portent ce que l'assistant charge.
5. **Les ressources communes restent dans la bibliothèque.** Le
   projet reçoit une projection adaptée ; toute adaptation locale
   est documentée comme telle, avec sa provenance dans `.ai/`.
6. **Aucun secret à la racine ni ailleurs dans le dépôt** :
   variables d'environnement et `.env.example` à placeholders,
   `.gitignore` de référence avant le premier commit.
