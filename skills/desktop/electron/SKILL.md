---
name: electron
description: Construit une application de bureau Electron sûre : processus, IPC, empaquetage. Utiliser pour un projet desktop décidé à l'interview. / Builds a safe Electron desktop application.
status: draft
maturity: experimental
---

# Electron

## Objectif

Une application de bureau qui réutilise le front du projet
sans ouvrir la machine de l'utilisateur : isolation stricte,
IPC explicite, mises à jour maîtrisées.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le front existant ou à créer, et les systèmes visés,
  décidés à l'interview.
- `electron-desktop-template` (lot 4) et `typescript-skill`.
- La version d'Electron choisie, sinon `<version>`.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Séparation nette : processus principal (système, fichiers,
   fenêtres), renderer (interface, sans accès Node), preload
   comme seul pont, avec une API minimale et typée.
2. `contextIsolation` activée, `nodeIntegration` désactivée,
   contenu distant non chargé dans le renderer principal.
3. IPC par canaux nommés et validés des deux côtés ; toute
   entrée du renderer est traitée comme non fiable.
4. Layouts et composants partagés du projet réutilisés
   (header, sidebar, footer, modal, toast) ; SCSS par défaut
   comme le reste du projet.
5. Données locales dans le dossier applicatif du système,
   jamais à côté de l'exécutable ; secrets dans le coffre du
   système quand c'est possible.
6. Empaquetage et signature par système documentés ; la
   publication d'une version demande un feu vert humain.
7. Mises à jour : canal et rythme décidés à l'interview,
   retour arrière possible, jamais de mise à jour forcée
   silencieuse sur un poste de production.

## Vérification

- Le renderer n'a aucun accès direct à Node ni au système
  de fichiers, vérifié par un test ou une inspection.
- L'application empaquetée démarre sur chaque système visé.
- Les canaux IPC sont listés et validés.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas désactiver l'isolation « pour aller plus vite ».
- Ne pas charger de page distante avec des privilèges locaux.
- Ne pas publier ni signer une version sans feu vert humain.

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
