---
name: typescript
description: Applique TypeScript de façon stricte et lisible dans un projet. Utiliser pour typer, configurer ou corriger du code TypeScript. / Applies strict, readable TypeScript in a project.
status: draft
maturity: experimental
---

# Typescript

## Objectif

Obtenir un typage qui attrape les erreurs sans transformer le
code en puzzle : strict, explicite aux frontières, inféré à
l'intérieur.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Le projet et sa configuration existante (`tsconfig`).
- La convention `typescript-convention` (lot 1) et la stack
  hôte (Angular, Node, Electron) qui impose ses réglages.
- La version choisie à l'interview, sinon `<version>`.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. `strict: true` dès le départ ; activer progressivement
   `noUncheckedIndexedAccess` et `exactOptionalPropertyTypes`
   si le projet les supporte, en le notant dans la doc.
2. Typer les frontières : entrées/sorties de fonctions
   publiques, réponses d'API validées à l'exécution avant
   d'être crues, jamais un cast aveugle sur du JSON externe.
3. `unknown` plutôt que `any` ; `any` seulement localisé,
   commenté, avec ticket de retrait si durable.
4. Unions discriminées pour les états métier plutôt que des
   booléens qui se contredisent ; `readonly` sur les données
   qui ne doivent pas muter.
5. Types partagés dans le module du domaine, pas dans un
   dossier fourre-tout ; un type = un concept nommé du métier.
6. Erreurs typées quand l'appelant doit réagir différemment ;
   sinon exceptions documentées.
7. Le contrôle de types fait partie de la CI du projet créé,
   avant les tests.

## Vérification

- `tsc --noEmit` (ou l'équivalent de la stack) passe.
- Aucun nouveau `any` ni `@ts-ignore` sans commentaire daté.
- Les frontières externes sont validées, pas seulement typées.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas contourner le compilateur pour faire passer un
  délai ; corriger le modèle ou signaler l'arbitrage.
- Ne pas sur-typer : un type générique illisible coûte plus
  qu'il ne rapporte.
- Changer de version majeure de TypeScript = décision tracée,
  pas un effet de bord d'une mise à jour.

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
