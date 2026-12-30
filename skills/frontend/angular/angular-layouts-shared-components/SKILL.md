---
name: angular-layouts-shared-components
description: générer l'habillage permanent d'une application Angular (layouts découpés en composants autonomes, navigation mobile offcanvas par défaut et barre basse selon l'application) et ses composants partagés réutilisables (modal, toast, alert, accordion, carousel) avec contrats d'API typés, accessibilité et styles SCSS à tokens. utiliser pour créer ou compléter layouts/ et shared/components/ dans l'architecture en six répertoires, ou pour promouvoir un composant de feature vers shared/.
---

# Layouts et composants partagés Angular

> Statut : draft / experimental. Les versions (Angular, TypeScript,
> outillage de test) sont choisies à l'interview d'initialisation du
> projet ; ce skill ne fige aucune version et signale les points
> d'adaptation syntaxique.

## Objectif

Construire les deux couches transversales de l'interface :

1. **`layouts/`** — l'habillage permanent, toujours là, même place,
   toutes les pages : conteneur principal, header, top bar, sidebar,
   footer, breadcrumb, menu mobile (offcanvas par défaut, barre
   de navigation basse selon l'application), drawer, loader
   global. Chaque
   responsabilité est un composant autonome séparé, visible dans
   `layouts/`.
2. **`shared/components/`** — les composants réutilisables qui
   apparaissent/disparaissent ou sont réutilisés dans les pages :
   modal (posé **par-dessus** le layout, jamais une partie du
   layout), toast, alert, accordion, carousel.

Ce skill applique, sans les recopier :

- `conventions/general/view-organization.md` — règle de répartition
  layout / composant partagé, SCSS par défaut, navigation mobile
  et responsive (offcanvas par défaut, barre basse selon
  l'application, coexistence possible) ;
- `conventions/frameworks/angular.md` — architecture en six
  répertoires (`configs`, `core`, `features`, `pages`, `shared`,
  `layouts`), composants standalone, template/style externes,
  `inject()`, une responsabilité par composant.

Le gabarit de départ des cinq composants partagés vit dans
`templates/frontend/angular/shared-components/` ; ce skill dit
comment le poser, l'adapter et le faire évoluer.

Il ne décide ni de la charte graphique, ni des textes, ni des
règles métier : ils viennent du projet. Un composant partagé ne
connaît aucun domaine métier.

## Entrées

Selon le projet :

- l'état existant de `src/layouts/` et `src/shared/components/`
  (regarder d'abord ce qui existe et calquer sa forme) ;
- les espaces de l'application (public, compte, administration…)
  et le layout attendu pour chacun ;
- la navigation déclarée dans `configs/navigation.ts`, que le
  layout affiche sans la redéfinir ;
- les tokens de design du projet (couleurs, espacements, rayons,
  ombres, durées) ou, à défaut, la décision de les créer ;
- le préfixe de sélecteur du projet (`app-` par défaut) ;
- les versions choisies à l'interview d'initialisation, pour
  adapter la syntaxe (inputs/outputs en signaux ou décorateurs,
  syntaxe de contrôle de flux du template, `standalone: true`
  explicite ou implicite selon la version).

## Instructions

### 1. Trancher layout ou composant partagé

Pour chaque élément d'interface envisagé, appliquer le test de la
convention d'organisation des vues :

- toujours là, même place, toutes les pages → `layouts/` ;
- apparaît/disparaît, ou réutilisé dans une page →
  `shared/components/` (si plusieurs domaines le consomment) ou
  composant local de la feature (si un seul domaine l'utilise).

En cas de doute, appliquer ce test plutôt que l'habitude du
framework. Noter la décision si elle est discutable.

### 2. Générer l'arbre `layouts/`

Créer uniquement les composants dont le projet a réellement besoin
(pas de répertoire vide « au cas où »). Arbre type complet :

```text
src/layouts/
├── main-layout/          conteneur principal : assemble les pièces,
│   ├── main-layout.ts    point d'insertion du contenu de page
│   ├── main-layout.html  (<router-outlet> ou <ng-content>)
│   ├── main-layout.scss
│   └── main-layout.spec.ts
├── header/               identité, titre, actions globales
├── top-bar/              barre supérieure (recherche, compte, langue…)
├── sidebar/              navigation latérale (affiche configs/navigation.ts)
├── footer/               liens et mentions de pied de page
├── breadcrumb/           fil d'Ariane (lit les données de route)
├── offcanvas-menu/       menu mobile offcanvas, défaut mobile
│                         (tiroir latéral + service d'état)
├── bottom-nav/           barre de navigation basse mobile, selon
│                         l'application (actions au pouce)
├── drawer/               panneau latéral coulissant générique
└── global-loader/        indicateur de chargement global
```

Chaque pièce suit la même anatomie : un répertoire, quatre
fichiers (`<nom>.ts`, `<nom>.html`, `<nom>.scss`,
`<nom>.spec.ts`), composant standalone, sélecteur `app-<nom>`,
`templateUrl`/`styleUrl` externes, dépendances via `inject()`.

Règles de composition :

- Le conteneur principal **assemble**, il n'implémente pas : il
  place header, sidebar, breadcrumb, zone de contenu et footer,
  et gère la grille d'ensemble (zones, breakpoints). Jamais tout
  le layout dans un seul fichier.
- Si l'application a plusieurs espaces, un conteneur par espace
  (`public-layout/`, `admin-layout/`…) réutilisant les mêmes
  pièces quand elles sont identiques ; une pièce propre à un
  espace peut vivre dans un sous-répertoire de cet espace.
- La sidebar, l'offcanvas et la barre basse affichent la
  navigation déclarée dans `configs/navigation.ts` ; ils ne
  redéfinissent ni les entrées ni les chemins. L'état « section
  active » vient du routeur (`RouterLinkActive`,
  `aria-current="page"`), pas d'un état local recopié.
- **Navigation mobile** : responsive obligatoire ; menu
  **offcanvas par défaut** (`layouts/offcanvas-menu/`, état
  partagé par un service du layout quand le header et la barre
  basse doivent l'ouvrir) et, selon l'application, **barre de
  navigation basse** (`layouts/bottom-nav/`, 3 à 5 actions
  principales, icône et libellé, `safe-area-inset-bottom`,
  hauteur réservée dans le conteneur). Choix à l'initialisation
  ou selon le type d'application, enregistré au profil du
  projet ; les deux peuvent coexister (barre = principal,
  offcanvas = reste, entrée « Menu » de la barre ouvrant
  l'offcanvas). À défaut de réponse : offcanvas seul, pas de
  `bottom-nav/` créé « au cas où ». Gabarits de référence :
  starter Angular (`layouts/offcanvas-menu/`,
  `layouts/bottom-nav/`) et `templates/code/frontend/layouts/`.
- Le breadcrumb lit le fil d'Ariane déclaré dans les données de
  route (`data`) ; il ne reconstruit pas le chemin à la main.
- Le drawer est générique (ouvert/fermé, côté, contenu projeté) ;
  ce qu'on met dedans appartient à l'appelant. L'offcanvas de
  navigation reste une pièce de layout autonome (destinations,
  état actif), pas un drawer générique rempli au cas par cas.
- Le loader global reflète un état transversal (service dans
  `core/services/` si le partage est réel) ; il n'est pas piloté
  page par page.
- Aucune logique métier, aucun appel réseau direct dans
  `layouts/` : les données affichées (nom d'utilisateur, compteur)
  arrivent par des services transversaux ou des inputs.

### 3. Générer les composants partagés

Partir du gabarit `templates/frontend/angular/shared-components/`
(modal, toast, alert, accordion, carousel) : copier chaque
composant retenu dans `src/shared/components/<nom>/`, adapter le
préfixe et les tokens, puis écrire son test à côté
(`<nom>.spec.ts`). Ne copier que les composants réellement
utilisés ; les autres naîtront le jour du besoin.

Contrats d'API de référence (inputs/outputs typés, aucun texte
métier codé en dur, contenu projeté quand c'est pertinent) :

| Composant | Inputs | Outputs | Notes |
|---|---|---|---|
| `app-modal` | `open: boolean`, `title: string`, `closeOnBackdrop: boolean` | `closed: void` | contenu et pied projetés (`[modal-footer]`) ; posé par-dessus le layout |
| `app-toast` | `message: string`, `variant: 'info' \| 'success' \| 'warning' \| 'error'`, `dismissible: boolean`, `durationMs: number` | `dismissed: void` | notification éphémère ; `durationMs = 0` = pas de fermeture automatique |
| `app-alert` | `title: string`, `message: string`, `variant`, `dismissible: boolean` | `dismissed: void` | message persistant dans le flux de la page |
| `app-accordion` | `items: readonly { id, title, content }[]`, `allowMultiple: boolean` | `toggled: { id, open }` | panneau dépliable ; un seul ouvert par défaut |
| `app-carousel` | `slides: readonly { id, src, alt, caption? }[]`, `ariaLabel: string` | `slideChanged: number` | navigation précédent/suivant + indicateurs ; pas de défilement automatique par défaut |

Règles de contrat, pour ces cinq composants et les suivants :

- **Inputs typés et minimaux** : ce qui varie d'un usage à l'autre
  est un input ; le reste est interne. Valeurs par défaut sensées,
  documentées. Un type d'input complexe est exporté depuis le
  fichier du composant (ou `shared/interfaces/` s'il est consommé
  ailleurs).
- **Outputs = événements, pas des ordres** : le composant signale
  (`closed`, `dismissed`, `toggled`, `slideChanged`) ; l'appelant
  décide. Le composant ne modifie pas ses propres inputs : l'état
  « ouvert » du modal appartient à l'appelant, qui le referme en
  réponse à `closed`.
- **Contenu projeté plutôt que texte en dur** quand le contenu est
  riche (corps du modal) ; input texte quand il est simple
  (message d'un toast). Aucun libellé métier dans le composant ;
  les libellés d'interface génériques (« Fermer », « Précédent »)
  sont des inputs ou passent par le mécanisme de langue du projet.
- **Syntaxe selon la version choisie** : le gabarit utilise les
  inputs/outputs en signaux (`input()`, `output()`) et la syntaxe
  de contrôle de flux `@if`/`@for`. Si la version retenue à
  l'interview ne les connaît pas, convertir en décorateurs
  `@Input()`/`@Output()` et directives structurelles, sans changer
  le contrat.
- **Un composant, une responsabilité, quatre fichiers** comme
  partout : `.ts`, `.html`, `.scss`, `.spec.ts`. Pas de service
  caché dans un composant d'affichage ; si un pilotage global
  devient nécessaire (file de toasts, ouverture de modal depuis
  n'importe où), le service vit dans `shared/services/` et le
  composant reste présentational.

### 4. Accessibilité (non négociable, dès la génération)

- **Modal** : `role="dialog"`, `aria-modal="true"`,
  `aria-labelledby` vers le titre ; à l'ouverture, le focus entre
  dans le modal ; **focus trap** (Tab/Shift+Tab bouclent à
  l'intérieur) ; `Échap` ferme ; à la fermeture, le focus revient
  à l'élément déclencheur ; le fond est inerte visuellement et
  non cliquable (backdrop), fermeture au clic sur le backdrop
  seulement si `closeOnBackdrop`.
- **Toast / alert** : `role="status"` + `aria-live="polite"` pour
  info/succès, `role="alert"` pour erreur/avertissement ; le
  bouton de fermeture a un `aria-label` explicite ; un toast qui
  disparaît tout seul ne doit pas emporter une information
  indispensable (sinon, c'est une alert).
- **Accordion** : en-têtes en vrais `<button>`, `aria-expanded`,
  `aria-controls` vers le panneau, panneau en `role="region"` avec
  `aria-labelledby` ; clavier : flèches haut/bas entre en-têtes,
  `Home`/`End` pour premier/dernier (Entrée/Espace sont natifs au
  bouton).
- **Carousel** : `role="region"`, `aria-roledescription="carousel"`,
  `aria-label` décrivant l'ensemble ; chaque slide
  `role="group"`, `aria-roledescription="slide"`,
  `aria-label="n sur total"` ; boutons précédent/suivant étiquetés,
  indicateurs étiquetés (« Aller à la slide n ») avec
  `aria-current` sur l'actif ; flèches gauche/droite au clavier
  quand le carousel a le focus ; `alt` obligatoire sur les images
  (vide seulement si purement décorative) ; **pas de défilement
  automatique** sans bouton pause.
- **Layouts** : repères sémantiques (`header`, `nav` étiquetée,
  `main`, `footer`), un seul `h1` par page (dans la page, pas
  dans le layout), lien d'évitement (« aller au contenu ») en
  premier élément focusable, breadcrumb en `nav` +
  `aria-label="Fil d'Ariane"` + `aria-current="page"` sur le
  dernier élément.
- **Navigation mobile** : bouton d'ouverture réel avec
  `aria-expanded`, `aria-controls` et libellé explicite, visible
  seulement sous le breakpoint mobile ; panneau offcanvas en
  `role="dialog"` `aria-modal="true"`, fermeture par bouton,
  `Échap`, clic extérieur et navigation ; focus entrant dans le
  panneau, piégé tant qu'il est ouvert, rendu au bouton à la
  fermeture ; panneau fermé ni visible ni focusable ; fond
  bloqué, refermeture au retour desktop, `prefers-reduced-motion`
  respecté. Barre basse : `nav` étiquetée, icône et libellé,
  zones tactiles d'au moins 44 × 44 px, état actif et
  `aria-current="page"`, safe-area, empilement sous l'offcanvas
  et les modales.
- **Mouvement** : toute animation (ouverture modal/drawer,
  transition carousel, apparition toast) est neutralisée sous
  `@media (prefers-reduced-motion: reduce)`.
- **Focus visible** : jamais de `outline: none` sans remplacement
  visible ; l'indicateur de focus utilise un token dédié.
- Contrastes : les variantes (info/succès/avertissement/erreur)
  ne reposent jamais sur la seule couleur — icône ou libellé en
  plus, et contraste texte/fond vérifié sur les tokens.

### 5. Styles SCSS et tokens

SCSS par défaut (voir convention d'organisation des vues ;
exception petit statique tranchée à l'interview).

- **Tokens d'abord** : couleurs, espacements, rayons, ombres,
  durées et z-index vivent dans les variables du projet (fichier
  de tokens global, par exemple sous `src/assets/styles/` ou
  l'endroit retenu par le projet). Les composants consomment les
  tokens ; ils n'inventent pas de valeurs.
- **Pas de valeurs magiques** : aucun `13px`, `#3a7bd5` ou
  `z-index: 9999` en dur dans un composant. Toute valeur est un
  token, un multiple d'un token d'espacement, ou une variable CSS
  custom property avec repli sur le token
  (`var(--modal-radius, #{$radius-lg})`) pour permettre un
  ajustement local sans fork du composant.
- **Échelle de z-index déclarée** : contenu < barre basse <
  header/sidebar fixes < drawer/offcanvas < backdrop+modal <
  toast < loader
  global (ordre à adapter, mais écrit une fois dans les tokens,
  jamais improvisé composant par composant).
- Styles encapsulés par composant (`.scss` à côté du `.ts`),
  sélecteurs de classes préfixés par le nom du composant
  (`.modal__panel`, `.toast--error`…), pas de styles globaux
  fuyant depuis un composant partagé.
- Breakpoints partagés (mixin ou variables du projet) : le menu
  mobile, la barre basse et la sidebar basculent au même seuil,
  déclaré une fois ; le seuil JavaScript de refermeture de
  l'offcanvas reste aligné sur ce jeton.
- **Icônes** (convention librairie d'icônes) : une seule
  bibliothèque principale, **Tabler Icons par défaut** (question
  à l'initialisation si le brief est muet ; Remix Icon, Lucide,
  Phosphor en alternatives selon le style), SVG inline par
  imports ciblés plutôt que police d'icônes, composant autonome
  `shared/components/icon/`, jetons `$icon-*` (taille, trait,
  couleur héritée), outline inactif / filled actif, décorative
  `aria-hidden="true"` + `focusable="false"`, action avec
  `aria-label`, jamais d'icône seule sans texte — barre basse :
  icône et libellé.
- **SOLID, DRY, SCSS** (convention principes de code) :
  composant à responsabilité unique, logique dans les services
  injectés, entrées/sorties minimales, promotion vers `shared/`
  au deuxième usage réel seulement ; SCSS : partials par
  composant, imbrication limitée (élément/variante/état),
  nommage par rôle, pas de valeur en dur répétée, ordre des
  imports stable, pas de `!important`.

### 6. Tests de composants

Chaque composant de `layouts/` et `shared/components/` a son
`<nom>.spec.ts` à côté de lui, testant le comportement observable
et le contrat, pas les détails internes :

- rendu selon les inputs (variantes, ouvert/fermé, liste vide) ;
- émissions : clic fermeture → `closed`/`dismissed`, bascule
  d'accordéon → `toggled`, navigation carousel →
  `slideChanged` ;
- clavier : `Échap` ferme le modal, le drawer et l'offcanvas,
  flèches sur accordion et carousel, focus trap du modal et de
  l'offcanvas (Tab boucle, focus rendu au déclencheur) ;
- navigation mobile : ouverture/fermeture de l'offcanvas (bouton,
  Échap, clic extérieur, navigation, retour desktop), barre
  basse affichée seulement sous le breakpoint, entrée active ;
- accessibilité de base : rôles et attributs `aria-*` présents et
  cohérents avec l'état (`aria-expanded`, `aria-current`) ;
- layouts : la navigation affichée correspond aux données de
  `configs/navigation.ts` (simulées), le breadcrumb reflète les
  données de route, le conteneur projette bien le contenu.

Lancer les tests des composants touchés, puis la suite complète
et le build, avant de déclarer le travail terminé.

### 7. Promouvoir un composant de feature vers `shared/`

Un composant naît dans sa feature ; il ne déménage que lorsque le
partage devient réel. Critères de promotion (tous requis) :

1. **Un deuxième domaine consommateur existe** (pas « pourrait
   servir un jour ») et peut être nommé.
2. **Le contrat est générique** : aucun type, texte, endpoint ou
   règle du domaine d'origine ne subsiste ; les variations entre
   consommateurs passent par des inputs ou la projection.
3. **L'API est stabilisée** : inputs/outputs typés, valeurs par
   défaut, comportement clavier et aria complets, styles en
   tokens.
4. **Les tests suivent** : le `.spec.ts` déménage et couvre le
   contrat générique, pas l'usage d'origine.
5. **Les deux consommateurs sont migrés** dans le même geste, et
   l'ancien emplacement disparaît (pas de copie laissée derrière).

À l'inverse, un composant de `shared/` qui ne sert plus qu'un
domaine redescend dans ce domaine. `shared/` n'est jamais un
fourre-tout : chaque élément doit pouvoir nommer ses
consommateurs.

### 8. Vérifier

- Build et tests verts, y compris les tests des composants créés.
- Navigation au clavier complète sur une page réelle : ordre de
  tabulation logique, focus visible, modal piégeant le focus,
  `Échap` partout où il doit fermer.
- Rendu aux breakpoints du projet : sidebar/offcanvas/barre
  basse, aucun défilement horizontal sur mobile,
  breadcrumb long, modal sur petit écran.
- Aucun import de `features/` depuis `layouts/` ou `shared/`,
  aucun appel HTTP direct, aucune valeur de style magique.

## Contraintes

- Jamais tout le layout dans un seul fichier ; jamais un modal
  rangé dans `layouts/` — il se pose par-dessus.
- Aucun domaine métier dans `layouts/` ou `shared/` : pas de type,
  de texte ni de règle propre à une feature.
- Ne pas créer de pièce de layout ou de composant partagé sans
  besoin réel et immédiat ; l'arbre type est un menu, pas une
  obligation.
- Ne pas figer de version : adapter la syntaxe à la version
  choisie à l'interview d'initialisation, sans changer les
  contrats.
- Respecter la forme déjà en place dans l'application avant
  d'innover : homogénéité d'abord.
- Accessibilité et tokens ne sont pas des finitions optionnelles :
  un composant sans aria/clavier ni tokens est inachevé.

## Anti-patterns

- **Le layout monolithe** : header, sidebar, footer et logique de
  navigation dans un seul composant de 800 lignes.
- **Le modal dans le layout** : un modal « global » codé dans le
  conteneur, piloté par des booléens métier — le modal est un
  composant partagé, ouvert par l'appelant.
- **Le composant partagé métier** : `app-modal` qui connaît les
  commandes, ou un toast qui formate des montants.
- **L'input fourre-tout** : un seul input `config: any` au lieu
  d'inputs typés ; ou l'inverse, vingt inputs pour des variations
  que la projection de contenu réglerait.
- **L'état volé** : le composant modifie son input `open` ou se
  ferme sans émettre d'événement — l'appelant perd la main.
- **La div cliquable** : en-tête d'accordéon ou bouton de carousel
  en `<div (click)>` sans rôle, sans clavier, sans focus.
- **Les valeurs magiques** : couleurs, espacements et z-index en
  dur, différents d'un composant à l'autre.
- **Le `shared/` préventif** : promouvoir « au cas où », puis
  maintenir un composant générique que personne d'autre n'utilise.
- **Le carousel qui défile tout seul** sans pause, ou qui piège
  le clavier.
- **Le toast pour l'important** : une erreur bloquante annoncée
  par un message qui disparaît en trois secondes.

## Résultat attendu

- Un `src/layouts/` découpé en composants autonomes (conteneur,
  header, top bar, sidebar, footer, breadcrumb, offcanvas-menu,
  bottom-nav selon l'application, drawer, loader global —
  seulement ceux dont le projet a besoin),
  affichant la navigation déclarée dans `configs/`, sans logique
  métier.
- Un `src/shared/components/` contenant les composants partagés
  réellement utilisés (modal, toast, alert, accordion, carousel),
  à contrats d'API typés, accessibles au clavier et aux lecteurs
  d'écran, stylés en SCSS à tokens.
- Un test par composant, à côté de lui ; build et tests verts.
- Aucun mélange layout/composant partagé, aucun domaine métier
  dans les couches transversales, aucune valeur magique.
