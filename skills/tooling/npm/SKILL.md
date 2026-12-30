---
name: npm
description: Gère les dépendances JavaScript avec npm et un lockfile unique. Utiliser dans tout projet Node ou front. / Manages JavaScript dependencies with npm and a single lockfile.
status: draft
maturity: experimental
---

# Npm

## Objectif

Des installations reproductibles et un seul gestionnaire par
projet : npm, son lockfile, et rien d'autre en parallèle.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le projet et son `package.json`, la version de Node choisie
  à l'interview (sinon `<version>`), épinglée pour l'équipe.
- `javascript-skill` / `typescript-skill` selon le projet.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. **Un seul lockfile par projet** : `package-lock.json`
   versionné, aucun `yarn.lock` ni `pnpm-lock.yaml` à côté ;
   changer de gestionnaire est une décision tracée, avec
   suppression de l'ancien lockfile dans le même changement.
2. Scripts `package.json` pour les gestes du quotidien
   (dev, build, test, lint), repris dans l'aide-mémoire.
3. `npm ci` en CI et en production, jamais `npm install` qui
   peut réécrire le lock.
4. Ajouter une dépendance = justification, taille et
   maintenance regardées, licence compatible.
5. `engines` et fichier de version Node alignés sur le choix
   d'interview ; écart signalé plutôt que contourné.
6. `npm audit` lu et traité par ticket ; pas de `--force`
   aveugle qui casse les majeures en silence.
7. Aucun jeton de registre dans le dépôt ; `.npmrc` sans
   secret, authentification par l'environnement.

## Vérification

- `npm ci` passe sur une copie propre et donne les mêmes
  versions partout.
- Un seul lockfile présent dans le projet.
- Les scripts documentés existent et fonctionnent.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas modifier `package-lock.json` à la main.
- Ne pas mélanger les gestionnaires « pour essayer ».
- Ne pas publier un paquet sans feu vert humain explicite.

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
