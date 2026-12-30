# Gabarits de code frontend (hors framework)

> Statut : draft / experimental — snippets non testés en conditions réelles.
> Famille : `templates`. Ressource : `frontend-code-templates-template`.

## Usage

Snippets HTML + SCSS, sans framework, qui matérialisent la
séparation imposée pour tout projet créé : les **layouts**
organisent la page, les **composants partagés** sont réutilisés
partout. Ils servent de point de départ à adapter dans la stack
choisie à l'interview (versions `<version>`, jamais figées ici),
ou tels quels pour un petit site statique si l'interview le décide.

SCSS est le défaut ; la question d'un CSS simple ne se pose qu'à
l'interview pour les petits statiques. Dans ce cas, compiler ou
transcrire les snippets sans changer les noms de classes.

## Contenu

```text
frontend/
  README.md
  styles/
    _variables.scss   # jetons : couleurs, espacements, rayons
    main.scss         # point d'entrée, importe layouts/composants
  layouts/
    header.html / header.scss      # bouton menu mobile inclus
    head.html                      # meta/OG/Twitter/JSON-LD par page
    top-bar.html / top-bar.scss
    sidebar.html / sidebar.scss
    offcanvas-menu.html / .scss    # menu mobile, défaut
    bottom-nav.html / .scss        # barre basse, selon l'app
    footer.html / footer.scss
  components/
    toast.html / toast.scss
    alert.html / alert.scss
    modal.html / modal.scss
    accordion.html / accordion.scss
    icon.html / icon.scss          # icône décorative/action/active
```

Breadcrumb, drawer, loader et carousel relèvent de la même
séparation (layouts pour les trois premiers, composant partagé
pour le carousel) mais ne sont pas fournis ici : les créer en
suivant les mêmes conventions quand le projet en a besoin.

**Navigation mobile** (convention d'organisation des vues) :
responsive obligatoire ; menu **offcanvas par défaut** (tiroir
latéral, bouton dans le header, Échap et clic extérieur ferment,
focus piégé puis rendu au bouton) et, selon l'application,
**barre de navigation basse** (actions principales au pouce,
safe-area, marge basse du contenu). Choix à l'initialisation ou
selon le type d'application ; les deux peuvent coexister (barre
basse = principal, offcanvas = reste).

**Icônes** (convention librairie d'icônes) : une seule
bibliothèque principale par projet, **Tabler Icons par défaut**
(Remix Icon, Lucide, Phosphor en alternatives selon le style),
SVG plutôt que police quand le build le permet, imports ciblés.
Composant de référence `components/icon.html` / `icon.scss` :
décorative `aria-hidden`, action avec `aria-label`, jamais
d'icône seule sans texte, filled pour l'état actif quand la
librairie le permet, tailles/trait en jetons `$icon-*`.

**SEO/GEO et partage** (convention SEO/GEO) : composant
`layouts/head.html` paramétré par page (title et description
uniques, canonical, OpenGraph complet image 1200 × 630,
Twitter Card `summary_large_image`, favicon/manifest, JSON-LD
généré depuis les données de la page, jamais mensonger) ; valeurs
par défaut du site en un seul endroit, image de partage par défaut
plus image par page/produit quand le contenu s'y prête. Aucun pixel
ni outil de mesure en dur dans le head : consentement UE avant tout
chargement, identifiants par l'environnement. Convention :
`conventions/general/seo-geo.md`.

**Principes de code** : SOLID et DRY sans dogme, bonnes
pratiques SCSS (jetons, partials, imbrication limitée, nommage
par rôle, pas de valeurs en dur répétées, ordre des imports) —
`conventions/general/code-principles.md`.

## Conventions des snippets

- Classes préfixées par le rôle : `layout-header`, `layout-top-bar`,
  `layout-sidebar`, `layout-offcanvas`, `layout-bottom-nav`,
  `layout-footer` pour les layouts ;
  `c-toast`, `c-alert`, `c-modal`, `c-accordion` pour les
  composants. Éléments en suffixe `__element`, variantes en
  `--variante` (esprit BEM, sans dogme).
- Un layout ne contient aucune logique métier : il accueille du
  contenu et des composants, il ne décide rien.
- Un composant est autonome : son HTML, son SCSS, ses variantes,
  sans dépendre de la page qui l'accueille. Une responsabilité
  par fichier.
- Jetons partagés dans `_variables.scss` : aucune couleur ni
  espacement en dur dans les snippets, tout passe par les variables.
- Accessibilité de base intégrée : rôles ARIA quand ils apportent
  quelque chose, libellés explicites, focus visible, boutons
  réels plutôt que zones cliquables muettes.
- Aucun JavaScript fourni : les comportements (ouvrir la modal,
  fermer le toast, déplier l'accordéon, ouvrir/fermer
  l'offcanvas) sont branchés par la stack du projet ; les
  snippets marquent les crochets prévus (`data-*`, classes
  d'état `is-open`, `is-visible`). Pour l'offcanvas, brancher :
  `data-offcanvas-open` / `data-offcanvas-close`, synchronisation
  d'`aria-expanded`, Échap, clic extérieur, focus piégé puis
  rendu au déclencheur, blocage du défilement du fond.

## Intégration dans un projet créé

1. Copier `styles/`, `layouts/`, `components/` dans
   l'application frontend du projet (racine imposée : `.git`,
   `.ai`, `apps`, `docker`, `docs`), à l'emplacement prévu par
   l'architecture imposée de la stack.
2. Adapter `_variables.scss` à l'identité visuelle arbitrée ;
   ne pas modifier les snippets pour des choix de couleur.
3. Transcrire le HTML dans le moteur de gabarits ou les
   composants de la stack, en gardant classes et structure.
4. Brancher les comportements sur les crochets `data-*` et les
   classes d'état ; tester au clavier.
5. Documenter toute variante ajoutée dans l'aide-mémoire ou la
   doc légère du projet.

## Décisions d'interview qui influencent ces gabarits

- Stack et version (`<version>`) : transcription éventuelle en
  composants du framework.
- SCSS par défaut, ou CSS simple pour un petit statique.
- Layouts réellement nécessaires (sidebar ou non, top bar ou
  header seul) : retirer proprement ce qui ne sert pas plutôt
  que le laisser mort.
- Navigation mobile : offcanvas seul (défaut), barre basse
  seule, ou les deux, selon le type d'application.
- Librairie d'icônes : Tabler (défaut), Remix Icon, Lucide ou
  Phosphor selon le style ; version choisie à l'interview.
- Niveau SEO/GEO (base par défaut), robots IA recherche vs
  entraînement, publicité Meta/TikTok/Google, mesure GA4 et
  consentement, si pages publiques.
- Identité visuelle : jetons de `_variables.scss`.
- Niveau d'accessibilité visé dans les exigences non
  fonctionnelles du projet.

## Commandes

Aucune commande n'est imposée par ces gabarits : la compilation
SCSS suit l'outillage de la stack choisie, et la commande exacte
vit dans l'aide-mémoire des commandes du projet (`docs/`).

## Limites

- Snippets de départ, pas un système de design complet : pas de
  grille, pas de typographie imposée, pas de JavaScript.
- Non testés dans un navigateur dans le cadre de cette ressource
  draft : vérifier rendu, responsive et clavier à l'intégration,
  sur mobile comme sur desktop.
