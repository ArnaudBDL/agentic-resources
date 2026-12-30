---
name: wordpress-theme-development
description: créer ou étendre un thème WordPress, de préférence un block theme avec theme.json, templates, template parts et patterns. utiliser pour tout travail de présentation WordPress : mise en page, styles, accessibilité, responsive et tests visuels.
---

# Développement de thème WordPress

## Objectif

Créer ou faire évoluer le thème d'un projet WordPress en respectant
la convention WordPress de la bibliothèque (`wordpress-convention`) :
le thème ne contient que de la présentation, jamais de logique
métier, et le cœur comme les thèmes tiers ne sont jamais modifiés.

## Entrées

Selon leur disponibilité :

- la convention WordPress et, le cas échéant, la charte graphique,
  les maquettes ou le design system du projet ;
- le thème existant et son type (block theme ou thème classique) ;
- les types de contenu et taxonomies à afficher (fournis par le
  plugin maison) ;
- les exigences d'accessibilité, de responsive et de performance ;
- les langues du site.

## Instructions

### 1. Choisir l'approche

- **Nouveau projet : block theme.** C'est la direction du cœur :
  édition complète du site, `theme.json` comme source unique des
  réglages de design, templates et patterns en blocs.
- **Reprise d'un thème classique existant** : thème enfant
  (`Template:` dans l'en-tête de `style.css`), surcharges limitées
  aux fichiers nécessaires. Ne jamais éditer le thème parent.
- Ne pas mélanger : un block theme n'a pas de thème enfant classique,
  un thème classique ne déclare pas de `theme.json` à moitié.
- Partir d'un thème de démarrage minimal et maintenu, ou d'un thème
  vierge maison, plutôt que d'un thème « tout-en-un » dont on
  désactive 90 % des options : chaque option inutilisée est une
  surface de maintenance et de sécurité.

### 2. Structure d'un block theme

```text
mon-theme/
├── style.css              # en-tête du thème (nom, version, text domain)
├── theme.json             # réglages et styles globaux
├── functions.php          # amorçage minimal : supports, enqueues, patterns
├── templates/             # index.html, single.html, page.html, archive.html, 404.html…
├── parts/                 # header.html, footer.html, sidebar.html…
├── patterns/              # motifs de blocs réutilisables (PHP ou HTML)
├── styles/                # variations de style éventuelles (JSON)
├── assets/
│   ├── css/
│   ├── js/
│   └── fonts/             # polices auto-hébergées de préférence
└── languages/             # .pot et traductions
```

- `functions.php` reste mince : déclaration des supports
  (`add_theme_support`), mise en file des assets, enregistrement des
  patterns et des tailles d'images. Toute logique qui doit survivre
  à un changement de thème va dans le plugin maison.
- Les templates couvrent au minimum : accueil/index, article,
  page, archive, recherche, 404. Chaque template est testé avec du
  contenu réel et avec du contenu limite (titre très long, sans
  image, sans extrait).

### 3. theme.json : la source de vérité du design

- Déclarer dans `theme.json` : palette de couleurs, typographies
  (familles, tailles fluides), espacements, largeurs de contenu
  (`contentSize`, `wideSize`), styles des éléments et des blocs.
- Les valeurs de design vivent là, pas dispersées en CSS codé en
  dur : les blocs, l'éditeur et le front partagent les mêmes jetons.
- Verrouiller ce qui ne doit pas être bricolé par les éditeurs
  (`settings` restrictifs : pas de couleurs libres si la charte est
  stricte), ouvrir ce qui relève de l'autonomie éditoriale.
- Le CSS maison complète `theme.json` pour ce qu'il ne sait pas
  exprimer ; il utilise les variables générées
  (`--wp--preset--color--…`) plutôt que des valeurs recopiées.
- Versionner `theme.json` comme du code : toute modification faite
  dans l'éditeur de site en production est soit interdite, soit
  répercutée dans le fichier et redéployée, jamais laissée en base
  sans trace.

### 4. Templates, template parts et patterns

- Template parts pour les zones récurrentes (en-tête, pied de page,
  barre latérale) ; patterns pour les compositions éditoriales
  réutilisables (héros, grille de cartes, appel à l'action…).
- Un pattern est autonome, responsive et accessible dès sa création :
  c'est lui que les éditeurs réutiliseront, ses défauts se
  multiplieront.
- Enregistrer les patterns avec catégorie, mots-clés et aperçu
  parlants ; préfixer les slugs par le préfixe du projet.
- Les patterns qui affichent des données dynamiques (derniers
  articles, contenus liés) utilisent les blocs de requête du cœur
  ou des blocs maison du plugin, pas du PHP de requête dans le thème.

### 5. Styles et assets

- CSS : une feuille principale mise en file via `wp_enqueue_style`,
  versionnée par la version du thème ou un hash ; pas de CSS inline
  dispersé dans les templates.
- JavaScript : minimal, différé, mis en file proprement ; se
  demander pour chaque script si un bloc du cœur ou du CSS ne suffit
  pas. Aucune bibliothèque lourde pour un effet mineur.
- Polices auto-hébergées (déclarées dans `theme.json`,
  `fontFace`) : pas d'appel à un service tiers à chaque page,
  pour la performance comme pour la vie privée.
- Images : tailles déclarées selon les usages réels du design
  (`add_image_size`), attributs `srcset`/`sizes` laissés au cœur,
  dimensions toujours présentes pour éviter les décalages.

### 6. Accessibilité et responsive

- Viser WCAG 2.2 AA : hiérarchie de titres sans saut, landmarks
  (`header`, `main`, `nav`, `footer`), lien d'évitement, focus
  visible et jamais supprimé sans remplacement, contrastes vérifiés
  sur la palette de `theme.json`.
- Navigation complète au clavier, menus compris ; ordre de tabulation
  logique ; aucun contenu accessible uniquement au survol.
- Responsive par conception : mises en page fluides, points de
  rupture dictés par le contenu, testés du petit mobile au grand
  écran ; pas de défilement horizontal, cibles tactiles suffisantes.
- Respecter `prefers-reduced-motion` pour les animations.
- Textes alternatifs : le thème prévoit l'emplacement, les éditeurs
  fournissent le texte ; les images décoratives sont marquées comme
  telles.

### 7. Internationalisation

- Text domain unique, égal au slug du thème ; toutes les chaînes du
  thème passent par les fonctions de traduction.
- `.pot` régénéré avant livraison ; mise en page testée avec une
  langue à textes longs, et RTL si le périmètre l'exige.

### 8. Tests et vérifications

- **Tests visuels** : captures des templates principaux aux largeurs
  de référence (mobile, tablette, desktop), comparées avant/après
  chaque changement significatif ; régressions examinées par un
  humain.
- Contenu de démonstration réaliste et cas limites : titres longs,
  listes longues, tableaux, citations, images portrait/paysage,
  contenu sans image à la une.
- Vérifications automatiques : validation HTML des pages types,
  audit d'accessibilité (axe ou équivalent), performance (poids,
  requêtes, temps de réponse) sur les pages principales.
- Test dans l'éditeur : ce que l'éditeur voit ressemble à ce que le
  visiteur voit ; les patterns s'insèrent sans casse.
- Aucune erreur PHP ni avertissement JavaScript en console sur les
  pages types, `WP_DEBUG` actif en local.

## Critères de fin

- Le thème s'active sur une installation vierge sans erreur et sans
  dépendance cachée à un plugin non documenté.
- Changer de thème ne perd aucune donnée ni fonctionnalité métier.
- Templates, patterns et styles sont versionnés ; rien d'essentiel
  ne vit uniquement en base de données.
- Accessibilité, responsive et performance vérifiés et consignés.

## Limites

Ce skill ne crée ni types de contenu, ni réglages métier, ni blocs
dynamiques : c'est le rôle du skill développement de plugin. Il ne
décide pas de la charte graphique ; il l'implémente.
