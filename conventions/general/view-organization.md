---
name: view-organization
description: View Organization Convention
status: draft
maturity: experimental
---

# View Organization Convention

## Objectif

Définir une organisation claire et évolutive des vues d'une application,
indépendamment du framework, du moteur de rendu ou du langage utilisé.

Cette règle layouts/composants est **transverse et indépendante du
framework** : elle couvre explicitement les **vues rendues côté
serveur** (EJS, Twig, Blade, gabarits PHP, Django, Flask…), **Angular**
et les autres fronts (React, Vue, Svelte…). Seule la racine change
selon la stack (`views/`, `templates/`, `src/app/`) ; le découpage
site/admin, layout et composants, lui, ne change pas. Un framework qui
impose un autre nom de racine le garde ; l'écart est documenté, jamais
silencieux.

## Structure de référence

```text
<view-root>/                  (views/ en rendu serveur)
├── components/
│   ├── <composant>/          un répertoire par composant partagé
│   └── …
├── pages/
│   ├── site/
│   │   ├── homepage/         la page d'accueil vit ici
│   │   └── <page>/           un répertoire par page publique
│   ├── admin/
│   │   └── <page>/           un répertoire par page d'administration
│   └── errors/               pages d'erreur communes
├── layouts/
│   ├── site/                 habillage de la partie publique
│   └── admin/                habillage de l'administration
└── emails/                   gabarits d'e-mails, si même moteur
```

`site/` et `admin/` représentent des espaces de l'application, pas des
pages individuelles. Les vues publiques et d'administration sont
regroupées séparément afin que chacune puisse avoir ses propres pages
et son propre layout. La page d'accueil est une page comme les autres :
`pages/site/homepage/`, jamais à la racine des vues.

**Admin par défaut.** On part du principe qu'un projet a besoin d'une
administration : l'agent évalue le projet et **demande à
l'initialisation si une admin est nécessaire** (question obligatoire
si le brief est muet). Si oui, `pages/admin/` et `layouts/admin/`
existent dès la génération ; si non, la décision est tracée et les
répertoires admin ne sont pas créés vides « au cas où ».

**Singulier/pluriel harmonisé.** En vues serveur, le répertoire
d'habillage s'écrit `layouts/` au pluriel (`layouts/site/`,
`layouts/admin/`). Dans un front à composants où la convention déjà
établie est `layouts/` au pluriel (Angular), on garde `layouts/` :
même responsabilité, même découpage interne, seul le nom du
répertoire suit la stack. Ne jamais mélanger les deux formes dans un
même projet.

## Responsabilités

### `layout/` (vues serveur) — `layouts/` (front à composants)

Contient les structures générales partagées par plusieurs pages, par exemple
le cadre du site, de l'administration ou d'un espace de compte.
Cette répartition vaut pour **n'importe quel type de projet**, pas
seulement un framework donné ; on parle de **layouts**, pas de
« shell ».

Un layout définit la structure commune et le point d'insertion du contenu
de la page. Les layouts peuvent être séparés par espace, par exemple
`layouts/site/` et `layouts/admin/` (vues serveur). Il ne doit pas contenir la logique
métier des pages.

Chaque responsabilité du layout est un composant autonome séparé,
visible dans le répertoire de layout : conteneur principal, header, top bar,
sidebar, footer, breadcrumb, menu mobile (offcanvas, et barre de
navigation basse selon l'application — voir « Navigation mobile »),
drawer, loader global.
Jamais tout le layout dans un seul fichier.

### `pages/`

Contient les vues correspondant aux pages accessibles dans
l'application, **un répertoire par page** : `pages/site/<page>/` pour
la partie publique (dont `pages/site/homepage/`), `pages/admin/<page>/`
pour l'administration, `pages/errors/` pour les erreurs communes.
Les vues d'une page (gabarit, fragments propres, styles associés)
restent ensemble dans son répertoire. Une organisation par action —
liste, détail, création, modification — peut être utilisée à
l'intérieur du répertoire de la page ou du domaine lorsque cela
améliore la compréhension.

### `components/`

Contient les composants HTML réutilisables par plusieurs pages
ou domaines, **un répertoire par composant** :
`components/<composant>/` (modal, toast, barre d'alerte, accordéon,
carousel, cartes, formulaires partagés, messages d'état). Le header
et le footer ne sont pas des composants : ils appartiennent au
layout. Dans une architecture à `shared/`, ils vivent dans
`shared/components/<composant>/`.
Le modal se pose **par-dessus** le layout : ce n'est pas une
partie prenante du layout.

Un élément utilisé par une seule page doit rester local à cette page,
sauf si une extraction améliore clairement sa lisibilité ou sa maintenance.

Les composants sont regroupés par domaine ou par type lorsque leur nombre
le justifie.

### Fragments propres à une page

Les fragments utilisés uniquement par une page ou une fonctionnalité restent
à proximité de cette page, dans un sous-répertoire explicite si nécessaire.

Pas de répertoire `partials/` : un fragment partagé est soit un
composant (`components/<composant>/`), soit une pièce du layout
(`layouts/site/`, `layouts/admin/`). `partials/` ne réapparaît que si le
framework l'impose, écart documenté.

### `pages/errors/`

Contient les vues d'erreur communes, sous `pages/`, pas à la
racine des vues. **Un fichier par type d'erreur, imposé dès la
génération** :

- **401** (authentification requise), **403** (accès refusé),
  **404** (introuvable), **405** (méthode non autorisée),
  **500** (erreur serveur) — partout, sans exception.
- **CSRF** : page d'erreur dédiée dès qu'il y a un formulaire.
- Selon le projet : 503 (maintenance) et autres statuts réels.

Le handler d'erreurs **mappe le statut vers la bonne vue** ; une
page générique ne sert qu'en repli pour les statuts non prévus.
Messages publics **neutres et multilingues** (textes dans
`app/translations/`, domaine erreurs), **aucune stack trace ni
détail technique** affichés ; le détail va dans les logs. Une
erreur propre à une fonctionnalité peut rester dans le domaine
concerné, en plus du socle ci-dessus.

### `emails/`

Peut contenir les modèles de courriels HTML ou texte lorsqu'ils sont rendus
par le même mécanisme que les autres vues.

Les modèles de courriels doivent être séparés des pages web lorsqu'ils ont
des contraintes de présentation ou de rendu différentes.

## Règle de répartition layout / composant partagé

- **Toujours là, même place, toutes les pages = layout**
  (conteneur principal, header, top bar, sidebar, footer,
  breadcrumb, menu mobile offcanvas, barre de navigation basse,
  drawer, loader global).
- **Apparaît/disparaît, ou réutilisé dans une page = composant
  partagé** (modal, toast, barre d'alerte, accordéon, carousel).

En cas de doute, appliquer ce test plutôt que l'habitude du
framework.

## Navigation mobile et responsive

**Responsive obligatoire**, quelle que soit la stack front ou de
vues serveur, pour la partie publique comme pour l'administration :
aucune page ne doit exiger un défilement horizontal sur mobile, la
navigation desktop ne doit jamais être simplement écrasée ou coupée,
et les points de rupture (breakpoints) sont des jetons partagés
(SCSS/CSS), pas des valeurs recopiées écran par écran. La balise
`viewport` est présente dans chaque layout. Zones tactiles d'au
moins 44 × 44 px (2,75 rem), libellés visibles — jamais une icône
seule sans nom accessible —, page courante marquée
(`aria-current="page"`), focus toujours visible au clavier.

### Menu mobile en offcanvas, par défaut

Défaut maison pour la navigation mobile : un **menu offcanvas**
(tiroir latéral) appartenant au layout — `layouts/site/` et
`layouts/admin/` en vues serveur, `layouts/offcanvas-menu/` dans un
front à composants. Jamais un menu replié dans le flux de la page,
jamais la sidebar desktop affichée telle quelle sur mobile.

Comportement exigé, quelle que soit l'implémentation :

- bouton d'ouverture réel (`<button>`), visible seulement sous le
  breakpoint mobile, avec `aria-expanded`, `aria-controls` vers le
  panneau et un libellé explicite (« Ouvrir le menu ») ;
- panneau latéral avec bouton de fermeture, navigation étiquetée
  (`aria-label`), liens en zones tactiles pleine largeur ;
- fermeture par le bouton, par **Échap**, par **clic extérieur**
  (fond assombri cliquable) et à la navigation vers une autre page ;
- **focus géré** : à l'ouverture, le focus entre dans le panneau
  (bouton de fermeture ou premier lien) et y reste piégé tant qu'il
  est ouvert ; à la fermeture, il revient au bouton d'ouverture ;
  panneau fermé = ni visible, ni focusable, ni lu par les
  technologies d'assistance ;
- défilement du fond bloqué pendant l'ouverture ; retour au
  breakpoint desktop = menu refermé proprement, navigation desktop
  inchangée ;
- transition d'ouverture respectant `prefers-reduced-motion` ;
- une seule source de navigation : les mêmes destinations que la
  navigation desktop, déclarées une fois (données de navigation du
  projet), pas deux listes recopiées qui divergent.

### Barre de navigation basse, selon l'application

Selon le type d'application — usage fréquent au pouce, actions
principales peu nombreuses et stables (accueil, recherche, compte…)
— on ajoute, ou on substitue, une **barre de navigation basse**
fixe en bas d'écran, pièce de layout elle aussi
(`layouts/bottom-nav/`, ou le fichier équivalent du layout serveur).

- 3 à 5 destinations principales maximum, icône **et** libellé
  court, zone tactile pleine hauteur de la barre, accès pouce ;
- `padding-bottom: env(safe-area-inset-bottom)` pour les écrans à
  encoche/barre gestuelle, et marge basse équivalente sur le
  contenu pour que la barre ne masque ni le pied de page, ni un
  formulaire, ni un bouton d'action ;
- état actif visible et `aria-current="page"` ; barre masquée au
  breakpoint desktop sauf si le type d'application la justifie
  partout (décision tracée) ;
- empilement (z-index) sous l'offcanvas et les modales : un panneau
  ouvert passe au-dessus de la barre.

### Choix et coexistence

Le choix — offcanvas seul, barre basse seule, ou les deux — se fait
**à l'initialisation** (question si le brief est muet) ou découle du
**type d'application** ; il est enregistré dans le profil du projet.
À défaut de réponse : offcanvas seul. Les deux **peuvent coexister** :
la barre basse porte les actions principales, l'offcanvas le reste
(navigation complète, compte, aide) — jamais deux menus concurrents
au même niveau reprenant les mêmes entrées sans hiérarchie. Pour
l'administration, offcanvas par défaut ; barre basse seulement si
l'usage mobile de l'admin le justifie (terrain, saisie fréquente).

## Icônes

Une seule librairie d'icônes principale par projet, choisie à
l'initialisation (question si le brief est muet) : **Tabler Icons
par défaut**, Remix Icon, Lucide ou Phosphor en alternatives
selon le style. SVG plutôt que police quand le build le permet,
imports ciblés, tailles/traits/couleurs en jetons SCSS, outline
inactif / filled actif quand la bibliothèque le permet, icône
décorative `aria-hidden`, icône d'action avec libellé accessible,
jamais d'icône seule sans texte ni `aria-label` — y compris en
barre de navigation basse (icône et libellé). Détail et licences :
`conventions/general/icon-library.md`.

## Styles : SCSS par défaut

Pour les projets avec styles, **SCSS est le défaut maison**,
quelle que soit la stack front. **SCSS source obligatoire** : les styles s'écrivent en SCSS dans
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
Ne pas mélanger CSS et SCSS sans raison écrite.

Bonnes pratiques SCSS obligatoires
(`conventions/general/code-principles.md`, section SCSS) :
jetons/variables partagés pour couleurs, espacements,
breakpoints, icônes et z-index — pas de valeurs en dur
répétées ; partials par responsabilité (miroir layouts/
composants) ; ordre des imports stable via `@use`/`@forward`
(jetons → base → layouts → composants → pages) ; imbrication
limitée à 2–3 niveaux (élément, variante, état) ; nommage par
rôle (`layout-*`, `c-*`, `__element`, `--variante`) ; mixins
avec parcimonie pour les motifs réellement répétés ; pas de
`!important` de rattrapage.

## Assets sources et ressources statiques

Les **sources** vivent dans `assets/`, au même niveau que `public/`
et `src/` à la racine de l'application :

```text
assets/
├── scss/       sources SCSS (jamais dans public/)
├── images/     images sources
├── fonts/      polices sources
├── video/      vidéos sources, si besoin
├── audio/      audios sources, si besoin
└── scripts/    scripts sources, si nécessaire
```

Elles sont compilées ou copiées vers `public/` (le répertoire servi)
par **Vite ou Webpack — choix fait à l'initialisation**, pas en
silence ; les SCSS de `assets/scss/` compilent vers `public/css/`
(script `build:css`, exécuté et vérifié en fin d'exécution).

**`public/` plat, dossiers nécessaires seulement** — mêmes noms
que les sources `assets/` :

```text
public/
├── css/       compilé depuis assets/scss/
├── scripts/   compilé/copié depuis assets/scripts/ (jamais js/)
├── images/    copié depuis assets/images/
├── fonts/     copié depuis assets/fonts/
├── audio/     copié depuis assets/audio/, si besoin
└── video/     copié depuis assets/video/, si besoin
```

Aucun `public/assets/` imbriqué (pas de `public/assets/css/` en
double de `public/css/`) sauf contrainte de framework
documentée. Le **mapping source → servi est explicite** dans la
configuration du bundler, dossier par dossier. Aucun dossier
vide de complaisance : un dossier servi n'existe que si le
projet sert réellement ce type de ressource.
`public/` ne contient que du servi/compilé : aucune source SCSS,
aucune image source à retoucher, et **aucun CSS écrit à la main**
n'y vit — le CSS de `public/css/` est un artefact régénérable
(`.gitignore` par défaut, commité avec en-tête « généré » seulement
si l'hébergement n'a pas de build, décision tracée). Quand le framework
impose son propre emplacement d'assets (par exemple `assets/styles/`
ou `src/assets/`), on garde son mécanisme mais la même séparation
sources/servi, et l'écart est documenté.

## Référence graphique fournie

Une maquette ou référence graphique fournie au brief est une
**contrainte vérifiable**, pas une inspiration lointaine : relever
avant de coder sa structure (blocs, navigation, hiérarchie), ses
couleurs et sa typographie, les écrire dans le cadrage (tokens SCSS),
puis comparer le rendu à la référence. Tout écart — volontaire ou
subi — est signalé explicitement ; jamais de ressemblance de loin
présentée comme un respect de la maquette.

## Règles d'adaptation

- Préserver l'organisation déjà établie dans un projet existant.
- Ne pas déplacer ou renommer les vues en dehors du périmètre demandé.
- Utiliser les noms conventionnels du framework lorsque celui-ci en impose.
- Choisir l'extension des fichiers selon le moteur de rendu et les conventions
  du projet ; aucune extension unique n'est imposée par cette convention.
- Enregistrer ou configurer explicitement le moteur si l'extension choisie
  diffère de son extension par défaut.
- Distinguer les templates rendus côté serveur des fichiers statiques, même
  lorsqu'ils utilisent tous deux l'extension `.html`.
- Configurer explicitement la racine des vues si elle ne correspond pas
  à la convention du framework.
- Éviter les répertoires vides et les niveaux de sous-dossiers sans bénéfice.
- Faire évoluer le découpage avec les domaines fonctionnels réels du projet.

## Principe fondamental

L'organisation doit rendre la responsabilité et le périmètre d'une vue
faciles à identifier. Les vues de page, les structures partagées,
les composants réutilisables et les ressources statiques ne doivent pas
être mélangés.

## Mise en œuvre

Pour Angular, cette convention est mise en œuvre par le skill
`skills/frontend/angular/angular-layouts-shared-components/SKILL.md`
(arbre `layouts/`, contrats d'API, accessibilité, tokens SCSS,
tests, critères de promotion vers `shared/`), à partir du gabarit
`templates/frontend/angular/shared-components/` (modal, toast,
alert, accordion, carousel de référence, à copier dans
`shared/components/` et adapter au projet).

Icônes : convention dédiée `conventions/general/icon-library.md`
(Tabler par défaut), composant icône de référence dans
`templates/code/frontend/components/`, dépendance placeholder et
usage de base dans les starters web.

Navigation mobile : gabarits hors framework dans
`templates/code/frontend/layouts/` (`offcanvas-menu`,
`bottom-nav`), déclinés dans tous les starters web de
`templates/projects/` : vues serveur (Express-EJS, PHP vanilla,
Laravel, Symfony, Django, Flask : pièces de layout site/admin +
script d'ouverture/fermeture ; WordPress : parties de block
theme + script mis en file) et fronts à composants (Angular,
React, Next.js, Nuxt/Vue, SvelteKit : composants de layout
natifs autonomes, état et focus gérés par le framework).

## Découpage imposé, nommage exact (complément bloquant)

- Layouts découpés en fichiers séparés — **header, footer, sidebar,
  topbar, offcanvas, bottom-nav** (ceux retenus au cadrage) — dans
  **`layouts/site/`** et **`layouts/admin/`**. Jamais un
  `views/layouts/page.*` unique, jamais un layout monolithique.
- Pages : **`pages/site/<page>/`**, **`pages/admin/<page>/`**,
  **`pages/errors/`** — exactement ces noms, aucun écart de
  nommage (`pages/error/`, `pages/homepage/` à la racine des
  pages, `components/component-a/`… sont des défauts bloquants).
- **Aucune bannière ni message de démonstration ou
  d'infrastructure** dans les vues, même en démo, sur aucune page.
- **Aucun texte en dur** : textes externalisés FR/EN, sélecteur de
  langue dans le layout, `hreflang` aligné (convention
  multilingue).
- **Maquette fournie** : structure, mise en page et composants
  repris, écart documenté et justifié, jamais ressemblance de
  loin (convention fidélité graphique).
- **EJS ou HTML** (vues serveur Node) : question d'initialisation,
  réponse respectée et vérifiée au profil ; **défaut HTML** si le
  brief est muet et qu'aucune décision contraire n'est tracée.
