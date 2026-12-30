---
name: angular-feature
description: créer une feature Angular complète pour un domaine métier (routes de la feature, pages, service API, interfaces, tests) et la brancher à la table de routage centrale et à la navigation, dans l'architecture en six répertoires. utiliser pour ajouter un domaine métier à une application Angular organisée en configs, core, features, pages, shared, layouts.
---

# Création de feature Angular

## Objectif

Ajouter à une application Angular un domaine métier complet sous
forme de feature autonome : ses routes, ses écrans, son service
d'API, ses interfaces et ses tests, branchés à la table de routage
centrale et à la navigation.

Ce skill produit le geste répétable, domaine après domaine. Il
applique la convention `conventions/frameworks/angular.md` ; il est
utilisé par l'agent `agents/development/angular-builder.md`
lorsqu'il construit une application feature par feature, et peut
aussi être appliqué seul pour ajouter un domaine à une application
existante.

Il ne décide ni du modèle métier ni des règles d'accès : ils
viennent du projet.

## Entrées

Selon le projet :

- le nom du domaine, dans le vocabulaire du métier (par exemple
  `commandes`), et le concept qu'il recouvre : un domaine, un
  concept, sans mélange avec les domaines voisins ;
- les écrans attendus et leurs modes : `index` (liste), `create`
  (création), `read` (lecture), `edit` (édition), `delete`
  (suppression), `archives` (éléments archivés) ;
- la source de données : endpoints de l'API pour ce domaine, forme
  des données échangées, ou contrat simulé en attendant le serveur ;
- la section de navigation dans laquelle la feature prend place,
  et son titre affiché ;
- les conventions déjà en place dans l'application : langue des
  noms, suffixes, composants partagés disponibles dans `shared/`,
  gardes transversaux de `core/behaviors/`.

Avant de créer quoi que ce soit, regarder une feature existante
complète de l'application et calquer sa forme. À défaut de feature
existante, suivre la convention
`conventions/frameworks/angular.md`.

## Instructions

### 1. Créer le répertoire de la feature

- Créer `src/features/<domaine>/` avec les sous-répertoires
  réellement nécessaires : `pages/`, `services/`, `interfaces/`,
  et `components/` ou `directives/` seulement si le domaine en a
  besoin dès maintenant.
- Ne pas créer de sous-répertoire vide « au cas où » : il naîtra
  avec son premier fichier.

### 2. Interfaces du domaine

- Créer dans `interfaces/` les types du domaine : la forme d'un
  élément du domaine, les paramètres de liste et de recherche, les
  données envoyées en création et en édition, les réponses
  attendues.
- Un type par fichier, nommé d'après le concept
  (`commande.ts`, `commande-params.ts`).
- Ne pas importer les types internes d'une autre feature. Si un
  type doit être partagé entre domaines, le placer dans
  `shared/interfaces/` au moment où le partage devient réel.

### 3. Service API du domaine

- Créer `services/<domaine>-api.ts` : le seul endroit de la
  feature qui parle au client HTTP.
- Une méthode par opération du domaine (lister, lire, créer,
  modifier, supprimer, archiver), typée avec les interfaces de
  l'étape 2, retournant des observables ou des promesses selon
  l'usage de l'application.
- Les chemins d'API du domaine sont déclarés dans ce service, pas
  dispersés dans les écrans.
- Si les écrans du domaine partagent un état (sélection courante,
  filtres), ajouter un service de contexte dans `services/`,
  seulement lorsque ce partage est réel.

### 4. Pages du domaine

- Créer un écran par mode attendu, dans `pages/` : composant
  autonome, nom terminé par le suffixe `-page`
  (`commandes-page`, `commande-edit-page`), sélecteur
  `app-<nom>-page`.
- Quatre fichiers par écran : `<nom>-page.ts`, `<nom>-page.html`,
  `<nom>-page.scss`, `<nom>-page.spec.ts`. Template et style
  externes (`templateUrl`, `styleUrl`), jamais tout dans le
  fichier TypeScript.
- L'écran orchestre : il lit le mode et les paramètres depuis la
  route, appelle le service API du domaine, affiche le résultat.
  Il ne contient ni appel réseau direct, ni règle métier d'un
  autre domaine.
- Dépendances injectées avec `inject()`, imports déclarés dans le
  décorateur du composant.
- Réutiliser les composants de `shared/components/` lorsqu'ils
  couvrent le besoin ; créer un composant propre au domaine dans
  `components/` lorsqu'un écran devient trop chargé ou qu'un
  élément se répète dans le domaine. Une responsabilité par
  composant.

### 5. Routes de la feature

- Créer `src/features/<domaine>/routes.ts` déclarant les routes
  du domaine, et elles seules : chemins relatifs au domaine
  (liste, `nouveau`, `:id`, `:id/modifier`… selon la langue et
  l'usage du projet).
- Chaque route porte son contexte dans `data` : le mode d'écran
  (`data.mode` : `index`, `create`, `read`, `edit`, `delete`,
  `archives`), le fil d'Ariane, et tout ce que l'écran doit savoir
  sans le deviner.
- Un même écran peut servir plusieurs modes lorsque seul le mode
  change son comportement ; le mode vient alors de la route.
- Déclarer sur les routes concernées les gardes transversaux de
  `core/behaviors/` (par exemple empêcher de quitter un écran
  avec des modifications non enregistrées).
- Exporter les routes sous un nom explicite, prêt à être chargé
  en paresseux par la table centrale.

### 6. Brancher la table de routage centrale

- Ajouter une seule entrée dans `src/configs/routes.ts` : le
  chemin du domaine, chargé en paresseux avec `loadChildren`
  vers le `routes.ts` de la feature, accompagné du titre et de la
  section de navigation (`data.section`).
- Ne pas déclarer le détail des chemins du domaine dans la table
  centrale : il reste dans la feature.
- Placer l'entrée avant la route `**` (introuvable), qui doit
  rester la dernière.
- Mettre à jour `src/configs/routes.spec.ts` : la nouvelle entrée
  charge bien sa feature, avec son titre et sa section.

### 7. Brancher la navigation

- Ajouter l'entrée du domaine dans `src/configs/navigation.ts`,
  dans sa section, avec le libellé affiché et le chemin déclaré
  à l'étape 6.
- La navigation pointe vers la route du domaine ; elle ne contient
  ni logique d'écran, ni état métier.

### 8. Tests

- Écrire le test de chaque écran, à côté de lui
  (`<nom>-page.spec.ts`) : l'écran s'affiche, appelle le service
  du domaine, réagit au mode porté par la route. Simuler le
  service API, ne pas appeler le vrai serveur.
- Tester le service API là où il vit, si l'application teste ses
  services : chemins appelés, paramètres transmis.
- Lancer les tests de la feature et le test de la table de
  routage centrale.

### 9. Vérifier

- Le build de l'application passe.
- Tous les tests passent, y compris `configs/routes.spec.ts`.
- Chaque écran du domaine est atteignable par sa route et par la
  navigation, et le fil d'Ariane et le titre affichés sont ceux
  déclarés.
- Une adresse inconnue sous le domaine ou hors domaine mène
  toujours à la page « introuvable ».
- Aucun fichier de la feature n'importe les entrailles d'une
  autre feature ; aucun écran n'appelle directement le client
  HTTP ; aucun fichier ne mélange plusieurs responsabilités.

## Contraintes

- Une feature = un domaine métier. Ne pas glisser les écrans ou
  les règles d'un second concept dans la feature créée : c'est
  une autre feature, créée par le même geste.
- Jamais tout dans un seul fichier : écran, template, style, test,
  types, service et routes sont des fichiers distincts.
- Jamais contourner le routage : tout écran passe par le
  `routes.ts` de sa feature et la table centrale
  `configs/routes.ts`.
- Ne pas créer de sous-répertoire, de composant partagé ou de
  service de contexte sans besoin réel et immédiat.
- Respecter la forme des features existantes de l'application
  avant d'innover : l'homogénéité prime sur la préférence du moment.

## Résultat attendu

- Une feature autonome dans `src/features/<domaine>/` : routes,
  pages testées, service API, interfaces.
- Une entrée en chargement paresseux dans la table centrale
  `configs/routes.ts`, couverte par son test.
- Une entrée de navigation dans `configs/navigation.ts`.
- Build et tests verts, écrans atteignables par la navigation.
- Aucun mélange de concepts, aucun contournement du routage,
  aucun fichier fourre-tout.
