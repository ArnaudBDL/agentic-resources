---
name: project-root-organization
description: Responsabilités des répertoires à la racine d'un projet — app (mono-application par défaut), docker, docs, .ai, .github.
status: draft
maturity: experimental
---

# Convention — Responsabilités à la racine d'un projet

Cette convention dit **qui porte quoi** à la racine ; la structure
de référence (`.git`, `.ai`, `app`, `docker`, `docs`) est définie
par `project-workspace-layout.md`, à côté de ce fichier.

## Règles

1. **Une responsabilité par répertoire.** Code applicatif dans
   `app/` (mono-application par défaut ; `app/<nom>/` par
   application seulement si le multi est justifié au cadrage —
   jamais `apps/`, jamais de niveau `web/` inutile), conteneurs
   dans `docker/`, documentation
   humaine dans `docs/`, travail de l'agent dans `.ai/`,
   plateforme et projection Copilot dans `.github/`.
2. **Ne pas déplacer les fichiers gérés par un framework** pour
   uniformiser la racine ; l'adaptation se documente dans `.ai/`.
3. **Pas de dossier vide de complaisance.** Un répertoire créé
   contient quelque chose d'utile dès sa création, sinon il
   attendra le besoin. En particulier `docker/` est livré **rempli** :
   base de données démarrable, un fichier compose complet par
   environnement. Un `docker/` vide, ou tout dossier vide livré sans
   explication, est un défaut de génération ; l'absence assumée est
   un écart explicite signalé dans le plan et le README.
7. **Projet complet dès la génération.** Workflow CI/CD GitHub
   Actions présent, `docker/` rempli (ci-dessus), `.env.example`,
   fichier de routage lisible, instructions de démarrage vérifiées —
   ou écart explicite signalé pour chaque élément absent.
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
