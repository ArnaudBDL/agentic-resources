---
name: gitignore
description: Convention .gitignore
status: draft
maturity: experimental
---

# Convention .gitignore

## Objectif

Chaque projet intègre un `.gitignore` à sa racine, dès son
initialisation et avant le premier commit, quelle que soit la
stack utilisée.

## Fichier de référence

Le fichier à installer est le modèle universel de la
bibliothèque : `templates/code/gitignore/.gitignore`, décrit
dans `templates/code/gitignore/README.md`.

Il couvre par sections commentées le système, les agents IA,
les archives et sauvegardes, les systèmes d'exploitation, les
éditeurs, les certificats, les secrets et la configuration, les
journaux, le runtime, les fichiers temporaires, les bases de
données locales, le build, les dépendances, les tests et
caches, Docker, et les langages et frameworks du plan.

## Règles

- Installer le modèle tel quel à la racine du projet cible,
  sous le nom `.gitignore`, avant le premier commit.
- Ne pas le réduire à la seule stack du projet : sa largeur est
  voulue, elle évite les oublis quand le projet grandit.
- Les ajouts propres au projet se font à la fin du fichier, dans
  une section locale clairement marquée, sans modifier les
  sections de référence.
- Un projet existant sans `.gitignore`, ou avec un `.gitignore`
  partiel, est complété à partir du modèle à la première
  intervention, en préservant ses règles locales.
- Le `.gitignore` ne remplace pas la policy d'hygiène des
  secrets (`policies/security/secrets-hygiene.md`) ni le scan
  pré-commit (`skills/tooling/git/pre-commit-secret-scan/SKILL.md`) :
  il empêche l'ajout accidentel, la rotation et le scan traitent
  ce qui a déjà été exposé.

## Responsabilités

- L'agent d'initialisation de projet
  (`agents/development/project-init.md`) installe le
  modèle lors de la création du projet.
- Le skill d'installation des ressources
  (`skills/resource-installer/SKILL.md`) vérifie sa présence
  lors de l'installation des ressources agentiques.
- Toute revue de projet signale son absence comme une anomalie.

## Principe fondamental

Aucun fichier généré, local, temporaire ou sensible ne doit
pouvoir entrer dans l'historique par accident : le `.gitignore`
de référence est la première protection, posée avant tout le
reste.
