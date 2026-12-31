# Exemple WordPress — thème Bedrock, layouts header / footer / sidebar

> **Statut : draft / experimental — non testé.**
> Thème d'illustration, jamais activé sur un site réel. Versions
> WordPress / PHP `<version>` choisies à l'interview ; vérifier avant usage.

## Ce que cet exemple illustre

Un thème WordPress dans un projet **Bedrock** (Composer, racine web
séparée, configuration par environnement) : le thème vit sous
`web/app/themes/<theme>/`, jamais dans un `wp-content` commité en vrac.

La feature complète démontrée : la page d'accueil listant les articles,
découpée selon la répartition imposée par la bibliothèque :

- **layouts** — `header.php`, `footer.php`, `sidebar.php` et les
  template-parts de layout (top bar, breadcrumb) : la structure de page ;
- **composants partagés** — `template-parts/components/` (ici la carte
  d'article ; modal, toast, alerte, accordéon, carousel y vivraient
  aussi) : réutilisables, sans logique de page ;
- **templates** — `index.php`, `single.php`, `page.php` : ils assemblent
  layouts et composants, ils ne contiennent pas le markup répété.

Points démontrés : échappement systématique (`esc_html`, `esc_url`,
`esc_attr`), internationalisation (text domain `example-theme`), menus
et zone de widgets déclarés proprement, lien d'évitement et repères
ARIA, SCSS compilé par le projet (jamais de CSS édité à la main dans
le thème livré), aucun secret ni réglage d'environnement dans le thème.

## Arborescence

```text
web/app/themes/example-theme/
├── style.css                       # en-tête du thème (obligatoire)
├── functions.php                   # amorçage : charge inc/ seulement
├── index.php                       # liste d'articles (feature)
├── single.php                      # article seul
├── page.php                        # page statique
├── header.php / footer.php / sidebar.php
├── inc/
│   ├── setup.php                   # supports, menus, widgets
│   └── enqueue.php                 # styles/scripts versionnés
├── template-parts/
│   ├── layouts/top-bar.php
│   ├── layouts/breadcrumb.php
│   └── components/article-card.php
└── assets/scss/main.scss           # source SCSS, compilée par le projet
```

Le reste du projet Bedrock (composer.json, `config/`, `.env`) relève du
starter : l'exemple ne montre que le thème et son point d'ancrage.

## Comment lire cet exemple

1. `style.css` puis `functions.php` — comment WordPress reconnaît et
   amorce le thème.
2. `inc/setup.php`, `inc/enqueue.php` — déclarations, rien d'autre.
3. `header.php`, `footer.php`, `sidebar.php` — les layouts.
4. `index.php` + `template-parts/components/article-card.php` — la
   feature : la boucle WordPress délègue l'affichage au composant.
5. `assets/scss/main.scss` — styles des layouts et du composant.

## Points de vigilance

- Tout affichage de donnée est échappé au plus près de la sortie ;
  jamais de `echo $_GET[...]` ni de HTML non filtré venu d'un champ.
- Le thème ne contient ni identifiant, ni clé, ni URL d'environnement :
  la configuration Bedrock vit dans `.env` (clés vides dans l'exemple
  du starter), hors du thème.
- Pas d'appel direct à la base de données dans les templates : la
  boucle et les fonctions WordPress suffisent ici ; une requête
  spécifique passerait par `inc/` avec préparation des paramètres.
- Accessibilité : un seul `h1` par page, repères `header/nav/main/
  aside/footer`, lien d'évitement, focus visible en SCSS.

## Limites

- Pas de bloc Gutenberg, pas de Customizer, pas de plugin : le thème
  illustre les layouts, pas l'édition.
- La compilation SCSS est supposée fournie par le projet créé
  (placeholder de chemin dans `inc/enqueue.php`).
- Exemple non testé : activer sur un environnement de développement,
  vérifier avec les outils de revue de thème et un lecteur d'écran.

## Renvois

- Convention : `wordpress-convention`
- Skills : `wordpress-theme-development-skill`,
  `wordpress-security-maintenance-skill`
- Starter : `wordpress-web-application-template`
