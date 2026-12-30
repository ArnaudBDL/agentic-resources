---
name: css
description: Écrire les styles d'un projet créé en SCSS par défaut (tokens, layouts, composants partagés, responsive, thèmes) ou en CSS moderne si l'interview le retient pour un petit statique. À utiliser pour toute mise en forme, tout composant visuel ou toute correction de style. / Write a created project's styles in SCSS by default: tokens, layouts, shared components, responsive design and theming.
---

# Skill CSS / SCSS

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire des styles maintenables et cohérents : des tokens comme source
unique des valeurs, une séparation nette entre layouts et composants
partagés, un responsive pensé mobile d'abord, et aucune valeur magique
recopiée dans les fichiers.

**SCSS est le défaut de tout projet créé.** Le CSS moderne sans
préprocesseur n'est retenu que si l'interview le décide pour un petit
statique sans étape de build ; les règles ci-dessous s'y transposent
(variables CSS à la place des variables SCSS).

## Entrées

- La maquette ou la description visuelle, les écrans concernés.
- Les tokens existants du projet (couleurs, espacements, typographie) ou
  l'identité visuelle à traduire en tokens.
- Le contexte : framework front ou templates serveur, layouts et composants
  partagés déjà en place, thèmes (clair/sombre) demandés ou non.

## Instructions

### Organisation des fichiers

```text
styles/
  tokens/        _colors.scss, _spacing.scss, _typography.scss, _breakpoints.scss
  base/          _reset.scss, _elements.scss (styles des balises nues)
  layouts/       _header.scss, _top-bar.scss, _sidebar.scss, _footer.scss,
                 _breadcrumb.scss, _drawer.scss, _loader.scss
  components/    _modal.scss, _toast.scss, _alert.scss, _accordion.scss,
                 _carousel.scss, _button.scss, _card.scss, _form.scss
  pages/ ou features/   styles propres à un écran ou une fonctionnalité
  main.scss      point d'entrée unique, ordre d'import explicite
```

1. **Layouts** = la structure récurrente des écrans (header, top bar,
   sidebar, footer, breadcrumb, drawer, loader). **Composants partagés** =
   les pièces réutilisables (modal, toast, alerte, accordéon, carousel,
   bouton, carte, formulaire). Cette répartition vaut pour tout projet,
   pas seulement Angular.
2. Un fichier par layout/composant, nommé comme lui ; aucun fichier
   « divers » ou « custom » qui grossit sans règle.
3. Ordre de cascade maîtrisé par l'ordre d'import du point d'entrée :
   tokens → base → layouts → composants → pages. Pas de guerre de
   spécificité pour corriger un ordre d'import.
4. Le style d'une fonctionnalité vit avec elle quand le framework le
   permet (styles de composant encapsulés) ; seuls les tokens, la base,
   les layouts et les composants partagés sont globaux.

### Tokens : source unique des valeurs

1. Toute couleur, espacement, taille de texte, rayon, ombre et durée
   d'animation vient d'un token nommé par son rôle (`$color-primary`,
   `$space-md`, `$radius-card`), jamais d'une valeur brute recopiée.
2. Échelle d'espacement régulière (multiples d'une base), échelle
   typographique limitée, palette courte : si une valeur n'entre pas dans
   l'échelle, c'est un signal à discuter, pas à contourner en douce.
3. Tokens exposés en variables CSS (`--color-primary`) quand un thème
   dynamique ou un mode sombre est demandé : SCSS définit les valeurs,
   les variables CSS les portent à l'exécution.
4. Points de rupture nommés (`$bp-sm`, `$bp-md`, `$bp-lg`) définis une
   fois ; aucune media query avec un nombre magique dans un composant.

### Écriture des règles

1. Sélecteurs par classes, un niveau d'imbrication SCSS au maximum pour
   les états et variantes (`&:hover`, `&--primary`, `&.is-open`) ;
   jamais d'imbrication qui mime tout le DOM.
2. Nommage prévisible : bloc, élément, modificateur (type BEM) ou
   convention du framework, tenue partout ; classes d'état préfixées
   (`is-`, `has-`) posées par le JavaScript ou le serveur.
3. `!important` interdit sauf utilitaire assumé et documenté ; un
   `!important` pour gagner une guerre de spécificité est un défaut à
   corriger à la racine.
4. Mixins pour les motifs répétés (focus visible, troncature, media query),
   fonctions pour les calculs d'échelle ; pas de mixin qui génère des
   centaines de lignes pour un usage unique.
5. Unités : `rem` pour les tailles de texte et espacements, `%`/`fr`/`vw`
   avec prudence pour les largeurs, `px` réservé aux bordures fines et
   aux ombres. Jamais de hauteur fixe sur du contenu textuel.
6. Mise en page par Flexbox et Grid natifs ; pas de flottants de mise en
   page, pas de positionnement absolu pour la structure principale.

### Responsive et thèmes

1. Mobile d'abord : styles de base pour petit écran, enrichissements par
   `min-width` aux points de rupture nommés.
2. Aucun défilement horizontal parasite ; images et médias fluides
   (`max-width: 100%`), tableaux larges dans un conteneur défilant.
3. Zones tactiles suffisantes (cibles d'au moins ~44 px), texte lisible
   sans zoom, zoom navigateur à 200 % sans perte.
4. Mode sombre, si demandé : mêmes tokens sémantiques, valeurs
   redéfinies sous le sélecteur de thème ; aucun composant ne code sa
   propre variante sombre en dur.
5. `prefers-reduced-motion` respecté : animations réduites ou supprimées ;
   les animations servent la compréhension, pas la décoration gratuite.

### Accessibilité visuelle

1. Contrastes suffisants texte/fond (viser le seuil tranché à
   l'interview) ; l'information n'est jamais portée par la seule couleur.
2. Focus visible partout : anneau de focus défini par un token et un
   mixin, jamais supprimé sans remplacement équivalent.
3. États interactifs distinguables : survol, focus, actif, désactivé —
   le désactivé reste lisible et ne repose pas que sur l'opacité.

### Performance

1. CSS livré minifié par le build du projet ; pas de feuille géante
   chargée sur toutes les pages si le découpage par fonctionnalité existe.
2. Sélecteurs simples ; éviter les sélecteurs universels coûteux et les
   chaînes descendantes profondes.
3. Polices : formats modernes, `font-display: swap`, sous-ensembles si
   pertinent ; pas de police chargée « au cas où ».

## Vérification

- Rendu contrôlé aux points de rupture (petit mobile, tablette, bureau)
  et au zoom 200 % ; pas de débordement, pas de texte tronqué.
- Parcours clavier : focus visible sur chaque élément interactif.
- Recherche dans le diff : valeurs brutes hors tokens, `!important`,
  media queries à nombre magique, hauteurs fixes sur du texte.
- Thème sombre vérifié si le projet en a un ; `prefers-reduced-motion`
  testé si des animations sont ajoutées.

## Limites

- Skill draft : bibliothèque de composants, utilitaires type Tailwind ou
  design system externe sont des choix d'interview qui peuvent remplacer
  une partie de cette organisation — les tokens et la répartition
  layouts/composants restent alors la grille de lecture.
- Le CSS ne corrige pas un HTML non sémantique : signaler le balisage
  fautif plutôt que le compenser en styles.
