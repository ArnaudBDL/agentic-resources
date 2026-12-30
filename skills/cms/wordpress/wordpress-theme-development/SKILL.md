---
name: wordpress-theme-development
description: "Créer ou étendre un thème WordPress : block theme (theme.json v3, templates, patterns, blocs, Interactivity API) en nouveau projet, thème hybride ou enfant en reprise. Présentation, accessibilité WCAG 2.2 AA, responsive, tests visuels. / Create or extend a WordPress theme: block theme (theme.json v3, templates, patterns, blocks, Interactivity API) for new projects, hybrid or child theme when taking over an existing site. Presentation, WCAG 2.2 AA accessibility, responsive design, visual tests."
---

# Développement de thème WordPress

## Objectif

Créer ou faire évoluer le thème d'un projet WordPress selon la
convention WordPress de la bibliothèque (`wordpress-convention`) :
le thème ne contient que de la présentation, jamais de logique
métier, et le cœur comme les thèmes tiers ne sont jamais modifiés.

## Entrées

- La convention WordPress ; charte graphique, maquettes ou design
  system du projet s'ils existent.
- Le thème existant et son type (block theme, hybride, classique),
  le profil d'installation (Bedrock ou classique) et les versions
  épinglées à l'interview.
- Types de contenu et taxonomies à afficher (fournis par le plugin
  maison), langues du site, exigences d'accessibilité et de
  performance.

## Instructions

### 1. Choisir l'approche — nouveau vs reprise

- **Nouveau projet : block theme.** Édition complète du site,
  `theme.json` **version 3** comme source unique des réglages de
  design, templates et patterns en blocs.
- **Reprise d'un existant**, deux voies officielles à trancher
  explicitement dans `docs/decisions.md` :
  - **thème hybride** : le thème classique adopte `theme.json`
    (voie officielle de migration vers les blocs) ;
  - **thème enfant** : surcharge d'un parent via `Template:` dans
    `style.css` — y compris d'un **block theme parent**, les thèmes
    enfants de block themes étant supportés.
- Ce qu'on ne fait pas : mélanger templates PHP et templates HTML
  pour un même rendu, ou déclarer un `theme.json` à moitié sans
  l'assumer. Une seule approche par projet.
- Partir d'un thème de démarrage minimal et maintenu ou d'un thème
  vierge maison, plutôt qu'un thème « tout-en-un » dont on désactive
  90 % des options : chaque option inutilisée est une surface de
  maintenance et de sécurité.
- Génération **non destructive** sur un existant : plan et diff avant
  application, aucun fichier écrasé en silence
  (`non-destructive-generation-policy`).

### 2. Structure d'un block theme

```text
mon-theme/
├── style.css        # en-tête complet : nom, version, text domain,
│                    # Requires at least, Requires PHP, licence
├── theme.json       # version 3 : réglages et styles globaux
├── functions.php    # amorçage minimal : supports, enqueues, patterns
├── templates/       # index.html, single.html, page.html, archive.html, 404.html…
├── parts/           # header.html, footer.html…
├── patterns/        # motifs réutilisables, slugs préfixés
├── styles/          # variations de style éventuelles (JSON)
├── assets/{css,js,fonts}/   # polices auto-hébergées de préférence
└── languages/       # .pot, traductions, .l10n.php si supporté
```

`functions.php` reste mince : `add_theme_support`, mise en file des
assets, enregistrement des patterns et tailles d'images. Toute
logique qui doit survivre à un changement de thème va dans le plugin
maison. Templates minimum : accueil/index, article, page, archive,
recherche, 404 — testés avec contenu réel et contenu limite (titre
très long, sans image, sans extrait).

### 3. theme.json : source de vérité du design

- Palette, typographies (familles, tailles fluides, `fontFace`
  auto-hébergées), espacements, `contentSize`/`wideSize`, styles
  d'éléments et de blocs vivent dans `theme.json`, pas dispersés en
  CSS codé en dur : éditeur et front partagent les mêmes jetons.
- Verrouiller ce qui ne doit pas être bricolé (pas de couleurs libres
  si la charte est stricte), ouvrir ce qui relève de l'autonomie
  éditoriale.
- Le CSS maison complète `theme.json` via les variables générées
  (`--wp--preset--color--…`), sans valeurs recopiées.
- `theme.json` est versionné comme du code : une modification faite
  dans l'éditeur de site en production est soit interdite, soit
  répercutée dans le fichier et redéployée — jamais laissée en base
  sans trace.

### 4. Templates, template parts, patterns

- Parts pour les zones récurrentes, patterns pour les compositions
  éditoriales réutilisables (héros, grille de cartes, appel à
  l'action). Un pattern est autonome, responsive et accessible dès
  sa création : ses défauts se multiplieront chez les éditeurs.
- Patterns enregistrés avec catégorie, mots-clés et aperçu parlants,
  slugs préfixés par le préfixe du projet.
- Les données dynamiques passent par les blocs de requête du cœur ou
  les blocs maison du plugin, pas par du PHP de requête dans le thème.

### 5. Blocs maison côté thème et Interactivity API

- Un bloc qui relève de la présentation pure peut vivre dans le
  thème ; un bloc métier (données, règles) vit dans le plugin maison.
  En cas de doute : plugin.
- Scaffolding **`@wordpress/create-block`**, sources dans `src/`,
  build dans `build/` via `@wordpress/scripts`. **Un seul choix**
  documenté : `build/` versionné et livré tel quel, ou généré au
  déploiement — jamais un mélange des deux. `block.json`
  `apiVersion: 3`, source de vérité du bloc (attributs, supports,
  assets).
- **Dépréciations** : dès qu'un attribut, un markup ou un rendu
  change, déclarer l'ancienne version dans `deprecated` (avec
  `migrate` si besoin) pour ne pas invalider le contenu déjà publié.
  Tester avec un contenu créé par l'ancienne version du bloc.
- **Interactivity API** du cœur (standard depuis WordPress 6.5) pour
  l'interactivité déclarative côté front (`data-wp-*`, store,
  directives) : c'est la voie par défaut avant d'embarquer un
  framework JS ou du JS impératif maison pour un effet mineur.
  État minimal, dégradation propre sans JS quand le contenu le permet.

### 6. Styles et assets

- CSS principal mis en file via `wp_enqueue_style`, versionné par la
  version du thème ou un hash ; pas de CSS inline dispersé.
- JavaScript minimal, différé, mis en file proprement ; pour chaque
  script, se demander si un bloc du cœur, l'Interactivity API ou du
  CSS suffit.
- Polices auto-hébergées déclarées dans `theme.json` : pas d'appel
  tiers à chaque page (performance et vie privée).
- Images : tailles déclarées selon les usages réels
  (`add_image_size`), `srcset`/`sizes` laissés au cœur, dimensions
  toujours présentes.

### 7. Accessibilité et responsive — WCAG 2.2 AA

- Hiérarchie de titres sans saut, landmarks, lien d'évitement, focus
  visible jamais supprimé sans remplacement, contrastes vérifiés sur
  la palette `theme.json`.
- Navigation clavier complète, menus compris ; ordre de tabulation
  logique ; rien d'accessible uniquement au survol ;
  `prefers-reduced-motion` respecté.
- Responsive par conception : mises en page fluides, points de
  rupture dictés par le contenu, du petit mobile au grand écran,
  pas de défilement horizontal, cibles tactiles suffisantes.
- Textes alternatifs : le thème prévoit l'emplacement, les éditeurs
  fournissent le texte, le décoratif est marqué comme tel.

### 8. Internationalisation

Text domain unique = slug du thème ; toutes les chaînes via les
fonctions de traduction ; `.pot` régénéré par `wp i18n make-pot`
avant livraison ; `.l10n.php` quand la version épinglée le supporte ;
mise en page testée avec une langue à textes longs, RTL si le
périmètre l'exige.

### 9. Tests et vérifications

- **Tests visuels** : captures des templates principaux aux largeurs
  de référence (mobile, tablette, desktop), comparées avant/après ;
  régressions examinées par un humain.
- **Playwright** sur les parcours critiques qui traversent le thème
  (navigation, recherche, formulaire), en CI.
- Audit d'accessibilité automatisé (axe ou équivalent) + parcours
  clavier manuel ; validation HTML des pages types ; performance
  (poids, requêtes, temps de réponse) sur les pages principales.
- Test dans l'éditeur : ce que l'éditeur voit ressemble à ce que le
  visiteur voit ; les patterns s'insèrent sans casse ; un contenu
  ancien de bloc déprécié s'ouvre sans erreur de validation.
- Aucune erreur PHP ni avertissement JS en console, `WP_DEBUG` actif
  en local (wp-env). Plugin Check passé sur le thème avant livraison.

## Critères de fin

- Le thème s'active sur une installation vierge sans erreur ni
  dépendance cachée à un plugin non documenté.
- Changer de thème ne perd aucune donnée ni fonctionnalité métier.
- Templates, patterns, `theme.json` et styles sont versionnés ; rien
  d'essentiel ne vit uniquement en base.
- Accessibilité, responsive et performance vérifiés et consignés.

## Limites

Ce skill ne crée ni types de contenu, ni réglages métier, ni blocs
dynamiques métier (skill plugin). Il ne décide pas de la charte
graphique ; il l'implémente.
