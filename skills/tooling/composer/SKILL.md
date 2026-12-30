---
name: composer
description: Gère les dépendances PHP avec Composer : installation, mise à jour, autoload, scripts. Utiliser dans tout projet PHP ou Symfony. / Manages PHP dependencies with Composer.
status: draft
maturity: experimental
---

# Composer

## Objectif

Des dépendances PHP reproductibles : manifeste clair, fichier
de verrouillage versionné, mises à jour délibérées.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le projet PHP et son `composer.json` existant ou à créer.
- La version de PHP choisie à l'interview, sinon `<version>`.
- `php-skill` (lot 1) pour les règles du langage.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. `composer.json` décrit le projet : nom, type, exigences,
   autoload PSR-4 aligné sur la structure imposée du projet.
2. `composer.lock` toujours versionné pour une application ;
   l'installation de production utilise le lock, jamais une
   résolution fraîche.
3. Ajouter une dépendance = justification en une phrase,
   alternative écartée, licence compatible vérifiée.
4. Mises à jour par petits lots, tests après chaque lot ;
   une majeure se traite comme une décision, pas un réflexe.
5. Scripts Composer pour les gestes du quotidien (tests,
   lint) repris dans l'aide-mémoire de commandes.
6. Audit de sécurité des dépendances dans la CI du projet
   créé ; une vulnérabilité connue crée un ticket, pas un silence.
7. Aucun identifiant de dépôt privé dans `composer.json` ;
   l'authentification passe par l'environnement.

## Vérification

- `composer validate` et installation depuis le lock passent
  sur une copie propre.
- L'autoload couvre tout le code du projet sans classmap manuelle.
- Aucun secret dans le manifeste ni dans le lock.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas modifier `composer.lock` à la main.
- Ne pas installer en production avec les dépendances de
  développement.
- Ne pas figer une version de PHP devinée : `<version>` et
  question à l'humain.

- Génération non destructive : diff avant écrasement, feu vert
  humain avant push, publication ou déploiement.
- Aucun secret dans le code ou la configuration versionnée ;
  `.env.example` ne contient que des clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Ne pas ajouter de dépendance sans utilité identifiée et
  alternative écartée en une phrase.

## Résultat attendu

- Le geste décrit est appliqué ou prêt à appliquer, avec les
  fichiers touchés listés.
- Les commandes de vérification et leur résultat sont donnés.
- Les décisions prises, hypothèses et questions restantes
  sont explicites ; le suivi se fait dans GitHub.
