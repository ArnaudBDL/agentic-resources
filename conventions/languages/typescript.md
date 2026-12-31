---
name: typescript
description: Convention TypeScript
status: draft
maturity: experimental
---

# Convention TypeScript

> Statut : draft / experimental. Non testée sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Fixer un socle TypeScript strict, lisible et portable d'un projet à l'autre,
pour que l'agent et le développeur écrivent le même code sans réinventer les
règles à chaque fonctionnalité. La version de TypeScript est choisie à
l'interview de cadrage (`<version>`), jamais figée ici.

## Périmètre

- S'applique à tout code TypeScript : front (framework ou vanilla), back
  Node.js, scripts d'outillage du projet créé.
- Ne remplace pas la convention du framework utilisé (Angular, Express…) :
  elle la complète sur le langage.
- Racine du projet imposée : `docs/`, `docker/`, `.database/`, `.github/`, `.ai/`, `app/` en mono ou `apps/<nom>/` en multi justifié. Le code
  TypeScript vit dans `app/src/` en mono-application, ou
  `apps/<nom>/src/` en multi.

## Configuration stricte obligatoire

`tsconfig.json` de base, étendu par chaque application :

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "target": "<cible-choisie-a-l-interview>",
    "module": "NodeNext",
    "moduleResolution": "NodeNext"
  }
}
```

- `strict: true` n'est jamais désactivé, même temporairement. Un fichier
  legacy qui ne passe pas se corrige ou s'isole derrière une frontière typée.
- Aucun `@ts-ignore` sans commentaire expliquant la cause et un ticket
  GitHub de suivi. Préférer `@ts-expect-error` (échoue si l'erreur disparaît).
- La vérification de types (`tsc --noEmit`) fait partie des portes qualité
  avant merge dans `dev`.

## `any` interdit sauf justification

- `any` est interdit par défaut. Alternatives dans l'ordre : type précis,
  `unknown` + narrowing, générique contraint, union discriminée.
- Exception tolérée : frontière avec une bibliothèque non typée ou un format
  externe instable. Alors : commentaire `// any justifié : <raison>` sur la
  ligne, conversion immédiate vers un type métier via une fonction de
  validation, et aucun `any` qui fuit au-delà de cette frontière.
- Les assertions `as` suivent la même règle : autorisées après une validation
  runtime, interdites pour faire taire le compilateur.
- `as unknown as T` (double assertion) est un signal d'alerte : il exige une
  justification écrite et une relecture humaine.

## Types partagés

- Les types métier partagés entre front et back vivent dans un paquet ou un
  dossier dédié (`app/src/shared/` en mono, `apps/<nom>/src/shared/` en multi, ou paquet workspace), jamais
  dupliqués par copier-coller.
- Un type partagé décrit un contrat : DTO d'API, énumérations métier,
  identifiants brandés. Il ne contient aucune logique d'exécution lourde.
- Distinguer type d'entrée, type de sortie et entité interne : un DTO
  `CreateUserInput`, un DTO `UserView`, une entité `User` ne sont pas
  interchangeables même s'ils se ressemblent.
- Identifiants : types brandés (`type UserId = string & { readonly __brand: 'UserId' }`)
  pour empêcher de mélanger deux identifiants de natures différentes.
- Les énumérations métier sont des unions de littéraux (`type Role = 'admin' | 'member'`),
  pas des `enum` TypeScript, sauf contrainte d'une bibliothèque.

## Modélisation

- Unions discriminées pour les états : `{ status: 'loading' } | { status: 'ready'; data: T } | { status: 'error'; message: string }`.
  Le `switch` sur le discriminant doit être exhaustif (fonction `assertNever`).
- `readonly` sur les propriétés des objets de valeur et les tableaux exposés
  (`readonly T[]`) quand la mutation n'est pas le contrat.
- `interface` pour les contrats d'objet extensibles, `type` pour unions,
  alias et compositions. Ne pas mélanger les deux pour le même usage.
- Propriétés optionnelles : `exactOptionalPropertyTypes` impose de distinguer
  « absent » de « présent mais `undefined` » ; choisir explicitement.

## Fonctions et erreurs

- Signature explicite sur toute fonction exportée : paramètres et retour.
  L'inférence suffit pour les fonctions internes courtes.
- Erreurs métier : classes d'erreur dédiées ou résultats typés
  (`{ ok: true; value: T } | { ok: false; error: E }`) selon la convention
  du framework ; ne jamais lever une chaîne de caractères.
- `async/await` partout ; pas de `.then()` en chaîne sauf interopérabilité.
  Toute promesse est `await`ée ou explicitement marquée `void` avec raison.
- Paramètres : au-delà de trois, un objet d'options typé.

## Imports et organisation

- Imports de types avec `import type { … }` (imposé par
  `verbatimModuleSyntax`).
- Pas d'import circulaire : un cycle signalé par l'outillage se casse en
  extrayant le type ou la fonction partagée dans un module neutre.
- Fichiers `index.ts` barils uniquement aux frontières publiques d'un module,
  jamais en cascade interne (coût de build et cycles).
- Nommage : `PascalCase` types/classes, `camelCase` variables/fonctions,
  `UPPER_SNAKE_CASE` constantes globales, fichiers en `kebab-case.ts`
  (ou convention du framework si elle impose autre chose).

## SOLID et DRY

`conventions/general/code-principles.md` : modules et classes à
responsabilité unique, types/interfaces petits et ciblés par
usage (ségrégation) plutôt qu'un type fourre-tout, dépendances
injectées (constructeur, paramètres, conteneur du framework)
plutôt qu'instanciées dans la logique métier, extension par
nouvelle implémentation d'un contrat stable. DRY : source unique
de vérité pour règles, constantes et types partagés ; extraction
à la troisième occurrence, abstraction nommée dans le vocabulaire
du domaine, jamais prématurée.

## Validation aux frontières

- Toute donnée externe (requête HTTP, fichier, variable d'environnement,
  réponse d'API tierce) entre en `unknown` et est validée avant usage,
  par un schéma runtime choisi à l'interview.
- Le type statique ne remplace jamais la validation runtime : les deux
  décrivent le même contrat, la validation le fait respecter.

## Vérification

- `tsc --noEmit` vert, lint sans `any` non justifié, tests du module touché.
- Relire les `as`, `@ts-expect-error` et `any justifié` ajoutés dans la PR :
  chacun a sa raison écrite.
- Aucune version figée dans le code ou la doc : `<version>` reste un
  placeholder rempli à l'initialisation du projet.

## Limites

- Convention draft : les choix d'outillage (linter, formateur, validateur
  runtime) sont tranchés à l'interview, pas ici.
- Les starters de framework peuvent durcir ces règles, jamais les relâcher
  sans décision tracée (ADR).
