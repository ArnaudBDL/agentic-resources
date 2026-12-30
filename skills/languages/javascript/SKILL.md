---
name: javascript
description: Écrit du JavaScript moderne, sûr et maintenable, navigateur ou Node. Utiliser pour du code JS sans TypeScript ou pour les bases communes. / Writes modern, safe JavaScript for browser or Node.
status: draft
maturity: experimental
---

# Javascript

## Objectif

Du JavaScript moderne et prévisible : modules, immutabilité
par défaut, erreurs traitées, aucune magie globale.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le contexte d'exécution : navigateur, Node, ou les deux.
- La convention `javascript-convention` (lot 1) et les
  navigateurs ou versions de Node visés, choisis à l'interview.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Modules ES (`import`/`export`) sauf contrainte explicite
   de la stack ; un fichier = une responsabilité.
2. `const` par défaut, `let` si réassignation réelle, jamais
   `var` ; égalité stricte `===`, pas de coercition implicite.
3. Fonctions pures quand c'est possible ; effets de bord aux
   frontières, nommés comme tels.
4. `async/await` avec `try/catch` ciblé ; aucune promesse
   rejetée sans traitement, aucun `catch` vide.
5. Valider toute donnée externe (formulaire, API, fichier)
   avant usage ; échapper toute sortie HTML pour éviter
   l'injection, ne jamais injecter de HTML non assaini.
6. Dates et nombres formatés avec `Intl`, fuseau explicite ;
   jamais d'arithmétique de dates à la main.
7. Lint et formatage du projet appliqués ; le style suit
   `formatting-convention`, pas le goût du moment.

## Vérification

- Lint et tests du projet passent sur les fichiers touchés.
- Aucune variable globale ajoutée, aucun `eval` ni équivalent.
- Les erreurs réseau et de validation ont un comportement
  visible et testé.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas ajouter une bibliothèque pour ce que le langage
  fait déjà simplement.
- Ne pas cibler un navigateur ou un Node non décidé à
  l'interview ; écrire `<version>` et poser la question.
- Le code partagé navigateur/Node n'utilise que le socle
  commun, les différences sont isolées.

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
