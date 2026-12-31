# Template — Application web PHP sans framework

> Statut : draft / experimental. Squelette non testé en production :
> le vérifier sur le projet créé avant tout usage réel.

## Ce que c'est

Point de départ d'une application web PHP **sans framework**, avec
front controller unique, routeur à routes nommées, contrôleurs,
vues PHP, layouts et composants partagés, et SCSS par défaut.
L'architecture est imposée par la bibliothèque ; l'interview de
cadrage choisit les versions et les options, pas la structure.

## Où va ce squelette

Le contenu de ce dossier (hors ce README) **est le contenu de
`app/`** dans la racine de projet imposée :

```text
<projet>/
  .git/
  .ai/            dossier de travail de l'agent
  app/
    web/          <-- tout le squelette ci-dessous
      public/     seul dossier exposé par le serveur web
      src/
      views/
      assets/scss/
      config/
      composer.json
      package.json    manifeste front (compilateur, icônes)
      .env.dist
  docker/
  docs/           <-- y copier docs/commandes.md du squelette
```

Ne jamais exposer la racine du projet ni `app/` : le document
root du serveur (ou du conteneur) pointe sur `app/public/`.

## Placeholders à trancher à l'interview

| Placeholder | Signification |
|---|---|
| `<version-php>` | Version PHP choisie à l'interview (ex. dans `composer.json`, `platform` / `require.php`) |
| `<nom-du-projet>` | Nom Composer `vendor/projet`, namespace racine `App\` à adapter si besoin |
| `<version-sass>` / `<version>` (Tabler) | Versions du manifeste front `package.json` (sass, `@tabler/icons`, compilateur Vite/Webpack retenu) |
| `<url-de-base>` | URL publique, sans slash final, dans `.env` (`APP_URL`) |

Aucune version n'est figée dans ce template : les remplacer au
moment de la création, puis les verrouiller dans le projet créé
(`composer.lock`, image Docker épinglée).

## Structure du squelette

- `public/index.php` — front controller : charge l'autoload,
  la configuration et les routes, dispatch, émet la réponse.
- `src/Router.php` — routes nommées, paramètres typés
  (`{id:int}`, `{slug:slug}`, `{nom}`), génération d'URL par nom,
  réponses 404 et 405 (avec en-tête `Allow`) distinctes.
- `src/Request.php`, `src/Response.php` — objets requête/réponse
  minimaux, sans superglobales dans les contrôleurs.
- `src/Controller/` — contrôleur de base (rendu de vue, redirection)
  et contrôleur d'exemple `HomeController`.
- `src/View/View.php` — rendu de vues avec layout, échappement
  `e()`, génération d'URL `url()` depuis les routes nommées.
- `views/layout/site/` — `main.php` assemble `header.php`,
  `offcanvas-menu.php`, `bottom-nav.php` et `footer.php` (top bar,
  sidebar, breadcrumb, drawer, loader : ajouter ici, jamais dans
  les pages) ; `views/layout/admin/` pour l'administration
  (singulier `layout/` en vues serveur).
- **Navigation mobile** : responsive obligatoire ; menu
  **offcanvas par défaut** (tiroir latéral, bouton dans le header,
  Échap et clic extérieur ferment, focus piégé puis rendu au
  bouton ; `assets/scripts/mobile-nav.js` copié/compilé vers
  `public/js/`, styles `assets/scss/layouts/_mobile-nav.scss`) et,
  selon l'application, **barre de navigation basse** (actions
  principales au pouce, safe-area, contenu réservé via
  `has-bottom-nav`). Choix à l'initialisation ou selon le type
  d'application ; les deux peuvent coexister (barre = principal,
  offcanvas = reste) ; retirer `bottom-nav.php` si offcanvas seul.
- `views/pages/site/<page>/` — un répertoire par page publique,
  accueil dans `pages/site/homepage/` ; `views/pages/admin/<page>/`
  pour l'administration ; `views/pages/errors/` — pages 404 et 405.
- `views/components/<composant>/` — un répertoire par composant
  partagé : `alert/`, `toast/` (modal, accordéon, carousel : même
  endroit). Pas de `partials/`.
- **Admin par défaut** : on part du principe qu'il en faut une,
  l'agent évalue et demande à l'initialisation si elle est
  nécessaire ; ne créer `pages/admin/` + `layout/admin/` que si oui.
- `assets/` — sources (`scss/`, `images/`, `fonts/`, `video/`,
  `audio/`, `scripts/` si nécessaire), au même niveau que `public/`
  et `src/`, compilées/copiées vers `public/` par le compilateur
  front (Vite ou Webpack, choix à l'initialisation) : interface
  web + SCSS compilé = **`package.json` fourni** dans le
  squelette, scripts `build:css` / `watch:css`
  (`assets/scss/main.scss` → `public/css/main.css`, base sass
  fonctionnelle ; le compilateur retenu s'ajoute en
  devDependency et prend le relais des scripts).
- `database/fixtures/` et `database/seeds/` — fixtures/seeds
  obligatoires si base de données : catalogue et données métier en
  BDD, pas en dur dans le code, commande de chargement documentée ;
  comptes fictifs de dev `john@doe.com` (admin), `bob@doe.com`
  (user), `jane@doe.com` (contributrice), mot de passe de dev
  documenté, jamais en production.
- `database/migrations/` — migrations SQL hors de `src/`
  (`database/seeds/` si besoin), nommage générique provisoire en
  attendant la syntaxe maison du mainteneur.
- `config/` — `config.php` (lecture de l'environnement) et
  `routes.php` (déclaration des routes nommées).
- `.env.dist` — clés **vides** uniquement ; le vrai `.env`
  reste hors dépôt.

- **Icônes** : question à l'initialisation si le brief est muet,
  **Tabler Icons en principale par défaut** (Remix Icon, Lucide,
  Phosphor en alternatives selon le style ; note licence Remix :
  licence propre depuis v4.9, usage logo interdit, ≤ 4.8 Apache
  2.0). Une seule bibliothèque principale, SVG plutôt que police
  quand le build le permet, imports ciblés, jetons SCSS
  `$icon-*`, outline inactif / filled actif, décorative
  `aria-hidden`, action avec `aria-label`, jamais d'icône seule
  sans texte. Convention : `conventions/general/icon-library.md`.
- **Principes de code** : SOLID et DRY sans dogme (règle de
  trois, source unique de vérité), bonnes pratiques SCSS —
  `conventions/general/code-principles.md`.
  Déclinaison : **voie normale** — `"@tabler/icons": "<version>"`
  en dépendance du `package.json` **fourni** dans le squelette,
  installée (`npm install`, lockfile versionné), SVG consommés
  depuis la dépendance installée (imports ciblés, seuls les SVG
  utilisés compilés/copiés vers `public/`), inclus en inline par
  un composant `views/components/icon/` ; jamais de CDN en
  production sans décision tracée. **Repli** seulement si le
  build est refusé explicitement : ressource téléchargée en
  local dans `assets/icons/`, version et licence tracées, mise
  à jour manuelle assumée. `composer.json` inchangé.

## Règles non négociables

1. Toute URL interne est générée par le nom de route
   (`url('home')`), jamais écrite en dur dans une vue.
2. Tout affichage de donnée passe par `e()` (échappement HTML).
3. Un contrôleur ne lit ni `$_GET`/`$_POST` ni `$_SERVER`
   directement : il reçoit une `Request`.
4. Aucun secret dans le dépôt : `.env` ignoré par Git,
   `.env.dist` ne contient que des clés vides.
5. SCSS par défaut ; pour un petit site statique, l'interview
   peut arbitrer CSS simple — le noter dans les décisions (MADR).
6. Une responsabilité par fichier ; pas de logique métier dans
   les vues ni dans le front controller.

## Démarrage (après copie dans `app/`)

Voir `docs/commandes.md` (aide-mémoire à copier dans `docs/` du
projet) : installation Composer, serveur de développement PHP,
compilation SCSS, vérifications. En résumé : copier `.env.dist`
en `.env`, remplir les valeurs localement, `composer install`,
`npm install` puis `npm run build:css`, servir `public/`.

**Vérification bloquante avant premier commit** : icônes
installées — `@tabler/icons` (ou librairie retenue) présente
dans `package.json`, lockfile généré, `npm run build:css` passe,
icône de contrôle rendue (ou repli local `assets/icons/` vérifié
si build refusé). Sinon l'initialisation n'est pas terminée.

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant `views/components/head/head.php` paramétré par un tableau par page (title, description, canonical, image de partage, JSON-LD), valeurs par défaut du site dans `config/` ; `sitemap.xml` **généré** par un script ou une route depuis les pages publiques et le catalogue, `robots.txt` à la racine servie avec les règles robots IA décidées. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- **Docker obligatoire** : Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).
- **SCSS source obligatoire** : SCSS source obligatoire dans `assets/scss/` (point d'entrée `assets/scss/main.scss`), compilé vers `public/css/` (ou le répertoire servi de la stack) par `build:css` exécuté ; jamais de CSS écrit à la main dans `public/` — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : domaines catalogue / commandes / paiement / livraison séparés dans `src/`, pages site et admin e-commerce dans le découpage de vues imposé, fixtures catalogue en base. Convention : `conventions/general/ecommerce.md`.

## Décisions d'interview à enregistrer

Réponses aux questions d'initialisation de la liste canonique
numérotée 1 à 14 de `BOOTSTRAP.md` (qui fait foi), dont pour ce
starter : version PHP, outil SCSS (ou CSS simple), Vite ou Webpack, base de
données éventuelle, hébergement (Docker obligatoire dès la génération sous `docker/`,
rempli, base de données démarrable, compose par environnement ;
workflow CI/CD GitHub Actions présent dès la génération ;
exception seulement si le brief tranche explicitement contre
Docker ou la CI, décision tracée), admin
nécessaire ou non, navigation mobile (offcanvas seul par défaut,
barre basse seule, ou les deux selon le type d'application),
librairie d'icônes (Tabler Icons par défaut, Remix Icon / Lucide /
Phosphor en alternatives selon le style),
compte utilisateur ou non et champs du formulaire
de création de compte (voir le template compagnon `user-account/`),
version API publique/admin avec documentation OpenAPI (upload
multipart si fichiers), langue(s) des vues. Code aéré et commenté
simplement ; jamais de message d'infrastructure au visiteur, même
en démo.
Chaque arbitrage structurant donne lieu à un ADR (format MADR).

## Limites

Pas d'ORM, pas de moteur de templates externe, pas d'injection de
dépendances : si le projet grandit au-delà (API riche, files
d'attente, admin complexe), réévaluer un framework plutôt
qu'empiler des couches maison. Génération non destructive :
ne jamais écraser un `app/` existant sans feu vert humain.

## Structure de base et corrections bloquantes (projection)

Ce starter se projette dans la racine imposée : `docs/`,
`docker/` (rempli), `.database/` (données de la base à la
racine, volume ignoré par Git, au niveau de `app/`, `.github/`,
`.ai/` ; aucune source versionnée dedans, jamais buildée dans le
fichier de démarrage ni dans `app/` — migrations/fixtures/seeds
à l'emplacement natif de la stack ou dans `database/` racine), `.github/` (`workflows/` CI/CD obligatoire dès la
génération, agents et skills Copilot copiés en local dans
`.github/agents/` et `.github/skills/`), `.ai/`, `app/` (ce
starter, différent à chaque projet) avec `app/assets/` (scss en
partials découpés tokens/base/layouts/composants/pages, jamais un
seul `styles.scss` monolithique ; entries par zone, images, fonts, videos, audios,
scripts).

Bloquant à la checklist verifier : aucune bannière ni message de
démonstration/infrastructure dans l'interface même en démo ;
maquette fournie reprise (structure, mise en page, composants),
écart documenté et justifié ; architecture de rendu demandée
(SSR seul / SSR + API défaut si API demandée, front SSR ne
consommant pas l'API / SPA + API / API seule) tracée au profil ;
routes uniquement dans `config/routes`, jamais `src/Routes` ;
`config/` déclaratif uniquement, aucune exécution ni connexion
BDD, exécution dans `src/` ; `src/` structuré
controllers/services/models ou équivalent, jamais plat ; tests
découpés par domaine en miroir du code, jamais un seul fichier ;
vues header/footer/sidebar/topbar/offcanvas/bottom-nav découpées
dans `layout/site/` et `layout/admin/`, pages
`pages/site/<page>/`, `pages/admin/<page>/`, `pages/errors/`
nommage exact, jamais `views/layout/page.*` unique ; multilingue
FR/EN imposé, langue par défaut configurable (question si brief
muet), textes externalisés, aucun texte en dur, sélecteur de
langue, `hreflang`/SEO aligné.
