---
name: code-principles
description: Convention principes de code — SOLID, DRY, SCSS
status: draft
maturity: experimental
---

# Convention principes de code — SOLID, DRY, SCSS

## Objectif

Point de vigilance transverse, **peu importe le projet et la
stack** : respect des principes **SOLID** et **DRY**, et des
**bonnes pratiques SCSS**. Ce sont des guides de conception, pas
un dogme : on les applique là où ils rendent le code plus simple
à faire évoluer, on documente l'écart quand le contexte (petit
script, contrainte du framework, prototype jetable) le justifie.
Jamais d'abstraction créée « au cas où » au nom d'un principe.

## SOLID, décliné concrètement

- **S — Responsabilité unique.** Une classe, un module, un
  composant, une fonction = une raison de changer. Contrôleur =
  recevoir/répondre, service = règle métier, repository = accès
  données, composant = présentation ; un fichier qui grossit
  dans plusieurs directions se découpe par responsabilité
  (voir architecture backend commune, layouts/composants).
- **O — Ouvert/fermé.** Étendre par ajout (nouvelle
  implémentation, nouveau composant, nouvelle entrée de
  configuration) plutôt qu'en modifiant du code stable et
  testé ; les `if/else` ou `switch` qui grandissent à chaque
  variante signalent un point d'extension à créer — seulement
  quand la variante suivante est réelle, pas hypothétique.
- **L — Substitution.** Un sous-type ou une implémentation
  remplace son contrat sans surprendre l'appelant : mêmes
  préconditions, mêmes garanties, pas d'exception nouvelle
  silencieuse, pas de méthode du contrat rendue inutilisable.
  Si une implémentation doit refuser une partie du contrat, le
  contrat est trop large (voir I).
- **I — Ségrégation d'interface.** Des contrats petits et
  ciblés plutôt qu'une interface géante : le consommateur ne
  dépend que de ce qu'il utilise. En Go : interfaces définies
  côté consommateur, une ou deux méthodes. En TypeScript/PHP :
  types et interfaces par usage, pas un type « fourre-tout »
  partagé par tout le monde.
- **D — Inversion de dépendance.** Le métier dépend
  d'abstractions, pas des détails : injection de dépendances
  (conteneur du framework quand il existe — Symfony, Laravel,
  Angular, Nest… —, paramètres explicites sinon), pas
  d'instanciation en dur d'un service, d'un client HTTP ou
  d'une horloge au milieu de la logique métier. C'est ce qui
  rend les tests possibles sans tout monter.

### Par famille de stack

- **Backend orienté objet** (PHP/Symfony/Laravel, Node/TypeScript
  structuré) : couches contrôleur → service → repository,
  interfaces aux frontières (paiement, envoi d'e-mail,
  stockage), injection par le conteneur, entités sans logique
  d'infrastructure.
- **Node/JavaScript fonctionnel** (Express, scripts) : modules
  à responsabilité unique, fonctions pures pour les règles,
  effets de bord (réseau, disque, horloge) injectés ou isolés
  aux bords, pas de classe forcée là où une fonction suffit.
- **Go** : petits paquets par domaine, interfaces côté
  consommateur, composition plutôt qu'héritage (il n'y en a
  pas), erreurs enveloppées et remontées, `context` propagé.
- **Python** (Django, Flask) : vues minces, logique dans des
  services/fonctions de domaine testables, modèles sans logique
  de présentation, dépendances passées en paramètres plutôt
  qu'importées en dur dans la règle métier.
- **Front à composants** (Angular, React, Vue/Nuxt, Svelte) :
  composant = une responsabilité d'affichage, logique métier
  dans des services/hooks/composables, entrées/sorties typées
  et minimales (I), composant partagé promu seulement quand un
  deuxième usage réel existe, layouts séparés des composants
  (convention d'organisation des vues).
- **WordPress** : hooks et filtres comme points d'extension
  (O), logique métier dans le plugin maison plutôt que dans le
  thème, thème = présentation ; ne pas modifier le cœur ni les
  extensions tierces.

## DRY, sans abstraction prématurée

- **Source unique de vérité** : une règle métier, une
  constante, un libellé, une liste de navigation, un jeton de
  style vivent à **un seul endroit** ; tout le reste y fait
  référence. Deux listes recopiées qui peuvent diverger = défaut.
- **Règle de trois** : première fois, écrire ; deuxième fois,
  tolérer la duplication en la signalant ; troisième fois,
  extraire. Extraire dès la première occurrence crée des
  abstractions fausses, plus coûteuses que la duplication.
- Ne pas confondre duplication de **connaissance** (même règle,
  à factoriser) et ressemblance de **forme** (deux codes qui se
  ressemblent aujourd'hui mais évolueront différemment : les
  laisser séparés).
- L'abstraction extraite porte un nom du domaine, une API
  minimale, et ses tests ; si elle exige des paramètres
  booléens de comportement dans tous les sens, elle est fausse :
  revenir à deux implémentations simples.
- DRY vaut aussi pour la configuration et la documentation :
  valeurs dans `.env`/config, jamais recopiées ; doc qui renvoie
  à la source plutôt que la recopier.

## Bonnes pratiques SCSS

SCSS est le défaut maison (convention d'organisation des vues) ;
voici comment on l'écrit. **SCSS source obligatoire** : les styles s'écrivent en SCSS dans
`assets/scss/` (point d'entrée `assets/scss/main.scss`), compilés
vers `public/css/` par le compilateur retenu (Vite/Webpack/sass,
script `build:css`). **Jamais de CSS écrit à la main dans
`public/`** — ni `public/style.css`, ni `public/css/*.css`
manuscrit : le CSS compilé est un **artefact**, pas une source.
Convention tranchée : artefact en `.gitignore` par défaut (build en
CI/déploiement) ; commité seulement si l'hébergement n'a pas d'étape
de build, alors avec en-tête « généré, ne pas éditer » et décision
tracée dans le profil du projet. Exception unique : petit projet
statique sans SCSS, décidé à l'initialisation et tracé.

- **Jetons d'abord** : couleurs, espacements, rayons, tailles
  de texte, breakpoints, tailles/trait d'icônes, z-index vivent
  dans `_variables.scss` (ou le fichier de jetons de la stack).
  **Pas de valeurs en dur répétées** dans les composants : une
  valeur utilisée deux fois devient un jeton ou une variable
  locale nommée.
- **Partials par responsabilité** : un fichier `_*.scss` par
  layout, par composant, par page si besoin — miroir de
  l'arborescence des vues (`layouts/`, `components/`). Pas de
  fichier SCSS monolithique qui grossit sans découpage.
- **Ordre des imports stable et documenté** dans le point
  d'entrée : jetons → base → layouts → composants → pages,
  via `@use`/`@forward` (pas `@import`, déprécié) ; l'ordre ne
  sert jamais à « écraser » une règle par une autre plus loin.
- **Imbrication limitée** : 2 à 3 niveaux maximum, imbriquer
  pour exprimer l'appartenance (élément, variante, état
  `&:hover`, `&.is-open`), pas pour recopier l'arbre HTML.
  Sélecteurs plats et classes nommées plutôt que chaînes de
  descendants ; pas de sélecteur d'identifiant pour le style.
- **Nommage** : classes préfixées par le rôle (`layout-*`,
  `c-*` pour les composants partagés), éléments en
  `__element`, variantes en `--variante` (esprit BEM, sans
  dogme) ; nommer par le rôle, pas par l'apparence
  (`--danger`, pas `--rouge`).
- **Mixins avec parcimonie** : un mixin pour un motif répété
  et paramétré (media query de breakpoint, troncature,
  focus visible) ; pas de mixin pour trois lignes utilisées
  une fois, pas de `@extend` en cascade qui rend le CSS généré
  illisible. Fonctions pour les calculs de jetons seulement.
- **États et accessibilité dans le style** : `:focus-visible`
  toujours visible, `prefers-reduced-motion` respecté,
  contraste porté par les jetons, zones tactiles ≥ 44 px sur
  mobile ; jamais `outline: none` sans remplacement visible.
- **Pas de `!important`** sauf utilitaire assumé et documenté ;
  un conflit de spécificité se règle en simplifiant le
  sélecteur, pas en forçant.

## Vigilance en revue

Avant de livrer, vérifier : une responsabilité par fichier
touché ? une règle recopiée au lieu d'être référencée ? une
abstraction créée pour un seul usage ? une valeur SCSS en dur
déjà présente dans les jetons ? un sélecteur imbriqué au-delà
de trois niveaux ? Corriger ou documenter l'écart, jamais le
laisser silencieux.

## Mise en œuvre

- Architecture : `conventions/architecture/general/backend-structure.md`
  (couches, sens des dépendances).
- Langages : conventions PHP, TypeScript, JavaScript, Go —
  déclinaisons par langage.
- Frameworks : conventions Angular, Express, Symfony,
  WordPress — points d'extension propres à chaque stack.
- Vues et styles : `conventions/general/view-organization.md`
  (layouts/composants, SCSS par défaut), gabarits
  `templates/code/frontend/` (jetons, partials, nommage).
- Starters : rappel dans chaque README de starter web.

## Sources aérées et documentées (règle courte bloquante)

- **Aéré** : blocs logiques séparés par des lignes vides, une
  responsabilité par fichier, fonctions courtes, aucun mur de
  code compacté. Le formateur de la stack ne suffit pas : il ne
  crée pas les respirations logiques.
- **Documenté** : commentaire court en tête de chaque bloc
  logique (pourquoi, pas paraphrase du code), en-tête de fichier
  quand le rôle n'est pas évident. Ni commentaire absent partout,
  ni commentaire ligne à ligne.
- Contrôle par échantillon à la vérification : ouvrir quelques
  fichiers générés au hasard ; sources compactes ou non
  documentées = défaut bloquant, correction avant livraison.
