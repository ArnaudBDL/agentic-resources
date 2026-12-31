---
name: angular
description: Convention Angular
status: draft
maturity: experimental
---

# Convention Angular

## Objectif

Définir une organisation de référence pour les applications Angular :
un code découpé par domaine métier, un routage central qui charge
chaque domaine à la demande, et des composants autonomes dont chacun
porte une seule responsabilité.

Cette convention s'applique aux applications Angular de gestion,
c'est-à-dire aux interfaces qui manipulent plusieurs concepts métier
distincts (par exemple un catalogue, des commandes, des clients).
Elle ne s'impose pas à une page unique, à un prototype jetable ni à
une bibliothèque de composants publiée seule.

Elle est mise en œuvre par l'agent
`agents/development/angular-builder.md` et par le skill
`skills/frontend/angular/angular-feature/SKILL.md`.

## Structure de référence

Le code source est organisé en six répertoires, chacun avec un rôle
unique et identifiable :

```text
src/
├── configs/    configuration de l'application et routage central
├── core/       démarrage et mécanismes transversaux
├── features/   un répertoire par domaine métier
├── pages/      pages hors domaine métier
├── shared/     éléments partagés entre domaines
└── layouts/    habillage permanent (header, top bar, sidebar, footer…)
```

Cette structure remplace le découpage par défaut du générateur
Angular, qui regroupe tout au même niveau. Ici, la première question
à se poser devant un fichier est : de quel domaine métier relève-t-il,
et sinon, de quel mécanisme transversal ?

Ne créer un répertoire ou un sous-répertoire que lorsqu'une
responsabilité réelle l'occupe. Un répertoire vide n'apporte rien.

## Les six répertoires

### `configs/`

Regroupe la configuration de l'application et son routage central :

- `app.config.ts` : fournisseurs globaux de l'application
  (routeur, client HTTP, intercepteurs, langue) ;
- `routes.ts` : la table de routage centrale (voir « Routage ») ;
- `navigation.ts` : la structure de navigation affichée à
  l'utilisateur (menus, sections), déclarée en données ;
- le test de la table de routage, à côté d'elle
  (`routes.spec.ts`), qui vérifie que chaque entrée pointe vers
  une feature existante et que les redirections sont correctes.

`configs/` déclare ; il ne contient ni composant d'écran, ni logique
métier. Toute valeur qui décrit l'application dans son ensemble
y a sa place ; toute valeur propre à un domaine reste dans la
feature de ce domaine.

### `core/`

Regroupe le démarrage et les mécanismes transversaux, c'est-à-dire
ce qui sert à toute l'application sans appartenir à un domaine :

- `bootstrap/` : le point d'entrée (`main.ts`) qui démarre
  l'application avec la configuration de `configs/` ;
- `behaviors/` : les comportements transversaux du routage et de
  l'interface, par exemple un garde qui empêche de quitter un
  écran comportant des modifications non enregistrées ;
- `services/` : les services d'infrastructure partagés par toute
  l'application (état de session, brouillons non enregistrés,
  journalisation) ;
- `interfaces/` : les types transversaux utilisés par ces
  mécanismes.

`core/` ne connaît aucun domaine métier. Si un mécanisme ne sert
qu'à une seule feature, il vit dans cette feature, pas dans `core/`.

### `features/`

Le cœur de l'application : un répertoire par domaine métier.
Chaque feature est autonome : elle contient ses écrans, ses
services, ses types et ses routes, et peut être comprise, testée
et retirée sans toucher aux autres.

```text
features/
├── catalogue/
├── commandes/
└── clients/
```

Le nom d'une feature est le nom du domaine, dans le vocabulaire
du métier, au pluriel lorsque le domaine désigne une collection
d'éléments gérables. Deux concepts métier distincts font deux
features distinctes, même si leurs écrans se ressemblent.

### `pages/`

Regroupe les pages qui n'appartiennent à aucun domaine métier :
tableau de bord d'accueil, page « introuvable », page d'aide
générale. Une page qui manipule un concept métier n'est pas une
page hors domaine : elle appartient à la feature de ce concept.

### `shared/`

Regroupe ce qui est réellement partagé entre plusieurs features :

- `components/` : composants HTML réutilisables par plusieurs
  domaines (modal — posé par-dessus le layout, pas une partie du
  layout —, toast, barre d'alerte, accordéon, carousel, tableau
  triable, sélecteur générique) ;
- `directives/` : directives réutilisées par plusieurs domaines ;
- `services/` : services utilitaires sans domaine propre ;
- `interfaces/` : types partagés entre domaines ;
- `utils/` : fonctions pures réutilisées (tri, formatage).

Un élément n'entre dans `shared/` que lorsqu'un deuxième domaine
en a effectivement besoin. Tant qu'un seul domaine l'utilise, il
reste dans sa feature. `shared/` ne doit jamais devenir un
fourre-tout : chaque élément qui y entre doit pouvoir nommer les
domaines qui le consomment.

### `layouts/`

L'habillage permanent qui entoure tous les écrans, découpé en
composants autonomes séparés, chacun visible dans `layouts/` :
conteneur principal, header, top bar, sidebar, footer,
breadcrumb, menu mobile offcanvas (`layouts/offcanvas-menu/`,
défaut mobile) et, selon l'application, barre de navigation basse
(`layouts/bottom-nav/`, actions principales au pouce ; les deux
peuvent coexister), drawer, loader global. Responsive obligatoire ;
choix offcanvas / barre basse à l'initialisation ou selon le type
d'application, comportement accessible (Échap, clic extérieur,
focus piégé puis rendu au déclencheur) : voir la section
« Navigation mobile » de la convention d'organisation des vues,
transverse à toutes les stacks. Le document HTML
d'accueil (`index.html`) vit avec le layout principal. On dit
**layouts**, pas « shell ». Le layout affiche la navigation
déclarée dans `configs/navigation.ts` ; il ne contient aucune
logique métier et aucun écran de domaine. Règle transversale :
toujours là, même place, toutes les pages = layout ;
apparaît/disparaît ou réutilisé dans une page = composant
partagé (`shared/`). Voir la convention d'organisation des vues :
cette répartition layouts/composants est transverse, elle couvre
aussi les vues rendues côté serveur (`views/layouts/site/`,
`views/layouts/admin/`, `views/pages/site/`, `views/pages/admin/`,
`views/components/<composant>/`) et les autres fronts ; en Angular
le répertoire garde le pluriel `layouts/`, en vues serveur le
singulier `layout/`, même responsabilité.

Les ressources statiques (styles globaux, images, polices) vivent
dans `src/assets/`, hors des six répertoires de code. Styles :
**SCSS par défaut** (petit projet statique type CV : question à
l'interview d'initialisation).

## Anatomie d'une feature

Chaque feature suit la même anatomie, adaptée à ce qu'elle contient
réellement :

```text
features/commandes/
├── routes.ts          routes de la feature
├── pages/             écrans du domaine
│   ├── commandes-page.ts
│   ├── commandes-page.html
│   ├── commandes-page.scss
│   └── commandes-page.spec.ts
├── services/          accès aux données et état du domaine
│   └── commandes-api.ts
├── interfaces/        types du domaine
│   └── commande.ts
├── components/        composants propres au domaine (si besoin)
└── directives/        directives propres au domaine (si besoin)
```

### `routes.ts`

Déclare les routes du domaine, et elles seules. Chaque route
associe un chemin à un écran de la feature et décrit son contexte
dans les données de route (`data`) : mode d'écran (voir
« Modes d'écran »), fil d'Ariane, section de navigation.

### `pages/`

Les écrans du domaine. Un écran est un composant autonome dont le
nom se termine par le suffixe `-page` (par exemple
`commandes-page`), avec son template et son style dans des fichiers
externes, et son test à côté de lui (voir « Composants » et
« Tests »).

Un écran orchestre : il lit les paramètres de route, appelle le
service du domaine, affiche le résultat. Il ne contient ni les
règles métier détaillées, ni les appels réseau directs.

### `services/`

L'accès aux données et l'état du domaine. Le service d'API du
domaine, nommé `<domaine>-api.ts`, concentre tous les appels vers
le serveur pour ce domaine : aucun écran ni composant ne parle
directement au client HTTP. Un service de contexte peut porter
l'état partagé entre les écrans du domaine (sélection courante,
filtres), lorsque ce partage est réel.

### `interfaces/`

Les types du domaine : la forme des données manipulées, les
paramètres d'appel, les réponses attendues. Un type propre au
domaine vit ici ; il ne remonte dans `shared/interfaces/` que
lorsqu'un autre domaine le consomme réellement.

### `components/` et `directives/`

Les composants et directives propres au domaine, créés seulement
lorsqu'un écran devient trop chargé ou qu'un élément se répète
dans le domaine. Un composant de feature ne sert que cette feature ;
dès qu'un second domaine en a besoin, il déménage dans `shared/`.

## Routage

Le routage est central et paresseux (*lazy*) : la table centrale
`configs/routes.ts` déclare une entrée par feature, et chaque
feature n'est chargée que lorsque l'utilisateur y entre.

```text
configs/routes.ts
├── ''            → redirection vers la page d'accueil
├── 'catalogue'   → charge features/catalogue/routes.ts
├── 'commandes'   → charge features/commandes/routes.ts
├── 'clients'     → charge features/clients/routes.ts
└── '**'          → page « introuvable » (pages/)
```

Règles :

- La table centrale ne déclare que le premier niveau : un chemin
  par feature, chargé avec `loadChildren`, accompagné d'un titre
  et de la section de navigation (`data.section`) à laquelle la
  feature appartient.
- Le détail des chemins d'un domaine (liste, création, lecture,
  édition…) est déclaré dans le `routes.ts` de la feature, jamais
  dans la table centrale.
- Aucune feature ne déclare de route en dehors de son `routes.ts`,
  et aucun écran n'est atteignable sans passer par la table
  centrale. Contourner le routage — afficher un écran par un autre
  moyen qu'une route — est interdit.
- La navigation affichée (`configs/navigation.ts`) est déclarée en
  données, alignée sur les sections de la table centrale : ajouter
  une feature, c'est ajouter son entrée de route et son entrée de
  navigation, rien d'autre au niveau central.
- La route `**` (introuvable) et la redirection d'accueil ferment
  la table ; elles pointent vers `pages/`, pas vers une feature.
- Le test `configs/routes.spec.ts` couvre la table centrale :
  chaque entrée charge bien sa feature, les titres et sections
  sont présents, la redirection et la route introuvable existent.

### Modes d'écran

Les écrans de gestion d'un domaine suivent des modes déclarés dans
les données de route (`data.mode`) plutôt que devinés par le
composant : `index` (liste), `archives` (éléments archivés),
`create` (création), `read` (lecture), `edit` (édition),
`delete` (suppression). Un même écran peut servir plusieurs modes
lorsque son comportement ne diffère que par le mode ; le mode vient
alors de la route, pas d'un état interne bricolé.

Les gardes transversaux (par exemple empêcher de quitter un écran
avec des modifications non enregistrées) sont déclarés sur les
routes concernées et implémentés dans `core/behaviors/`.

## Composants

- Composants autonomes (*standalone*) : chaque composant déclare
  ses propres imports dans son décorateur. Pas de module fourre-tout
  qui regrouperait les écrans d'un domaine.
- Template et style externes : `templateUrl` et `styleUrl`
  pointent vers des fichiers `.html` et `.scss` séparés. Pas de
  template ni de style en ligne dans le fichier TypeScript, sauf
  composant minuscule et sans style propre.
- Sélecteur préfixé : `app-<nom>` pour un composant,
  `app-<nom>-page` pour un écran.
- Dépendances injectées avec `inject()` plutôt que par le
  constructeur, de façon homogène dans tout le code.
- Une responsabilité par composant : un écran orchestre, un
  composant affiche ou saisit une chose, un service accède aux
  données. Dès qu'un composant fait deux métiers, on le découpe.
- Jamais tout dans un seul fichier : un écran, son template, son
  style et son test sont quatre fichiers ; les types, le service
  d'API et les routes du domaine sont des fichiers distincts.
  Un fichier qui grandit au point de mélanger plusieurs
  responsabilités est un signal de découpage, pas une fatalité.

## Séparation des concepts métier

- Un domaine métier, une feature. Les concepts ne se mélangent pas :
  les écrans des commandes ne manipulent pas directement les
  données du catalogue ; ils passent par les types et services
  exposés, ou par une navigation vers la feature concernée.
- Une feature ne dépend pas des entrailles d'une autre : pas
  d'import d'un écran ou d'un composant interne d'une feature
  voisine. Ce qui doit être partagé remonte dans `shared/` ou
  `core/`, au moment où le partage devient réel.
- Le vocabulaire du métier fait foi pour nommer features, écrans,
  services et types. Si deux noms désignent le même concept, c'est
  le vocabulaire qu'il faut trancher avant le code.

## SOLID, DRY et SCSS

`conventions/general/code-principles.md` : composant = une
responsabilité d'affichage, logique dans les services injectés
(inversion de dépendance native Angular), entrées/sorties
typées et minimales, promotion vers `shared/` seulement au
deuxième usage réel (DRY sans abstraction prématurée, source
unique pour navigation, constantes et jetons). Styles SCSS des
composants : jetons partagés, imbrication limitée à
l'élément/variante/état, pas de valeur en dur répétée, pas de
`!important`.

## Tests

- Chaque écran a son test à côté de lui : `commandes-page.spec.ts`
  à côté de `commandes-page.ts`. Un écran sans test est un écran
  inachevé.
- La table de routage centrale a son test dans `configs/`.
- Les services d'API et les fonctions pures de `shared/utils/`
  sont testés là où ils vivent.
- Le test vérifie le comportement observable de l'écran ou du
  service, pas ses détails internes.

## Règles d'adaptation

- Préserver l'organisation cohérente déjà utilisée par une
  application existante : cette convention décrit la cible, elle
  ne justifie pas de tout déplacer d'un bloc sans raison.
- Ne pas créer tous les sous-répertoires d'une feature par défaut :
  `components/` et `directives/` n'existent que s'ils contiennent
  quelque chose.
- Séparer une responsabilité lorsque cela améliore réellement la
  lisibilité, les tests ou la maintenance ; ne pas découper pour
  le principe.
- Adapter les noms au vocabulaire du domaine et aux conventions
  du projet (langue des noms, suffixes), en restant homogène.
- Ne pas ajouter de couche ou d'abstraction sans besoin
  identifiable : un service de contexte, un composant partagé ou
  une directive se justifient par un usage réel.
- Respecter les conventions du framework pour tout ce que la
  présente convention ne tranche pas.

## Principe fondamental

La structure doit rendre chaque domaine métier identifiable et
autonome : on doit pouvoir dire, pour chaque fichier, à quel
domaine il appartient et quelle unique responsabilité il porte.
Le routage central charge les domaines un par un ; aucun écran,
aucun concept, aucun fichier ne mélange deux métiers.
