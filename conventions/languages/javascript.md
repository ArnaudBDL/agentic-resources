---
name: javascript
description: Convention JavaScript
status: draft
maturity: experimental
---

# Convention JavaScript

> Statut : draft / experimental. Non testée sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Encadrer le JavaScript moderne quand TypeScript n'est pas retenu (petit
statique, script, projet sans étape de build), sans perdre la rigueur :
modules ES, asynchrone propre, erreurs traitées, types documentés en JSDoc.
La version du runtime (navigateur cible ou Node.js `<version>`) est choisie
à l'interview de cadrage, jamais figée ici.

## Périmètre

- S'applique au JavaScript écrit à la main : front vanilla, back Node.js
  sans TypeScript, scripts du projet créé.
- Si le projet grandit (plusieurs développeurs, contrats d'API partagés),
  proposer la migration TypeScript plutôt que d'empiler des contournements.
- Racine du projet imposée : `docs/`, `docker/`, `.database/`, `.github/`, `.ai/`, `app/` en mono ou `apps/<nom>/` en multi justifié. Le code vit
  directement dans `app/` en mono-application, ou dans
  `apps/<nom>/` en multi, servi ou exécuté depuis là.

## Modules ES (ESM) par défaut

- `"type": "module"` dans `package.json`, `import`/`export` partout.
  CommonJS (`require`) uniquement pour un outil qui l'impose, isolé et
  commenté.
- Extensions explicites dans les imports relatifs côté Node.js
  (`import { x } from './util.js'`), selon la résolution du runtime choisi.
- Un module = une responsabilité. Exports nommés par défaut ; export par
  défaut réservé au point d'entrée principal d'un module, jamais mélangé
  sans raison.
- Pas d'effet de bord à l'import : un module ne lance ni requête, ni timer,
  ni écriture disque au chargement. L'initialisation est une fonction
  appelée par le point d'entrée.
- Imports circulaires interdits : extraire le partagé dans un module neutre.

## Syntaxe moderne

- `const` par défaut, `let` si réassignation réelle, jamais `var`.
- Fonctions fléchées pour les callbacks et petites fonctions ; déclarations
  `function` pour les fonctions principales nommées (hoisting lisible,
  traces d'erreur claires).
- Déstructuration, spread, template literals, `?.` et `??` plutôt que des
  chaînes de `&&`/`||` (attention : `||` écrase `0` et `''`).
- Classes uniquement pour de vrais objets à état et comportement ; sinon
  fonctions et objets littéraux.
- Comparaisons strictes `===`/`!==` toujours. `== null` toléré comme idiome
  documenté pour tester `null` ou `undefined` ensemble.
- Pas de mutation des paramètres ni des objets partagés : créer une copie.

## Asynchrone

- `async/await` partout ; pas de chaînes `.then()` sauf interopérabilité
  avec une API qui n'offre que des promesses brutes.
- Toute promesse est `await`ée ou son rejet est géré explicitement.
  Une promesse « flottante » est un bug en attente.
- Parallélisme conscient : `Promise.all` quand les appels sont indépendants,
  séquentiel quand l'ordre compte ; `Promise.allSettled` quand un échec
  partiel est acceptable, avec traitement de chaque résultat.
- Timeout et annulation : `AbortController` pour les appels réseau et les
  opérations longues ; ne jamais attendre indéfiniment un service externe.
- Pas de `async` inutile : une fonction qui ne fait qu'`return` une promesse
  n'a pas besoin d'être `async`, sauf pour uniformiser une interface.

## Erreurs

- Lever des `Error` (ou sous-classes métier), jamais des chaînes ou des
  objets anonymes. Le message dit quoi, où, et avec quelle donnée sûre.
- `try/catch` au niveau qui sait réagir : convertir, journaliser avec
  contexte, ou relancer enrichi (`new Error('…', { cause: err })`).
  Ne jamais avaler une erreur en silence (`catch {}` vide interdit).
- Aux frontières (requête HTTP, entrée utilisateur, fichier), valider avant
  usage et renvoyer une erreur claire plutôt qu'un plantage tardif.
- Journalisation : niveau adapté, contexte structuré, aucun secret ni
  donnée personnelle dans les logs.

## JSDoc : les types sans compilateur

- Toute fonction exportée porte un JSDoc : description courte, `@param`
  typés, `@returns`, `@throws` si elle lève.
- Types métier récurrents définis une fois par `@typedef` dans un module
  de types documentaire, réutilisés partout.
- `@type` sur les constantes et structures dont la forme n'est pas évidente.
- Activer la vérification JSDoc de l'éditeur (`checkJs` via un
  `jsconfig.json`) quand l'outillage le permet : les incohérences de types
  remontent sans étape de build.
- Le JSDoc décrit le contrat réel : un JSDoc faux est pire qu'absent.
  Mettre à jour le commentaire dans le même commit que le code.

## Organisation et nommage

- Fichiers en `kebab-case.js`, un concept par fichier, dossiers par domaine
  ou par fonctionnalité selon l'architecture retenue à l'interview.
- `camelCase` variables/fonctions, `PascalCase` classes, `UPPER_SNAKE_CASE`
  constantes globales.
- Point d'entrée unique par application (`main.js` / `index.js`) qui
  assemble et démarre ; le reste est importable et testable sans effet.
- Configuration par variables d'environnement lues en un seul endroit,
  validées au démarrage ; `.env.dist` avec clés vides seulement.

## SOLID et DRY

`conventions/general/code-principles.md`, sans forcer les
classes là où une fonction suffit : modules à responsabilité
unique, fonctions pures pour les règles, effets de bord
(réseau, disque, horloge) injectés ou isolés aux bords,
contrats JSDoc petits et stables. DRY : configuration et
constantes lues à un seul endroit, règle métier jamais recopiée
d'un module à l'autre ; extraction à la troisième occurrence.

## Sécurité minimale

- Jamais d'`eval`, `Function`, ni `innerHTML` avec une donnée non échappée.
  Insertion DOM par `textContent` ou création de nœuds.
- Aucun secret dans le code front : tout ce qui part au navigateur est
  public.
- Dépendances : peu, maintenues, versions épinglées par le lockfile ;
  audit avant ajout d'un paquet.

## Vérification

- Lint et formatage du projet verts ; tests du module touché.
- Recherche des `catch` vides, promesses flottantes et `console.log`
  oubliés avant merge dans `dev`.
- JSDoc des fonctions exportées à jour.

## Limites

- Convention draft : linter, formateur et harnais de test sont choisis à
  l'interview, pas ici.
- Sans compilateur, la discipline JSDoc + validation aux frontières est le
  seul filet : si elle craque, c'est le signal de passer à TypeScript.
