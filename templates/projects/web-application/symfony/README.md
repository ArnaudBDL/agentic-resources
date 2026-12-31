# Template — Application web Symfony

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'application web Symfony rendu côté serveur (Twig) : layouts
et composants partagés séparés, SCSS, entité User imposée, contrôleurs
fins et logique en services. README réécrit aligné sur les règles
communes ; l'entrée registry existante `symfony-web-application-template`
reste inchangée, aucune nouvelle entrée pour cette réécriture.

## Arborescence du squelette

```text
README.md (ce fichier, réécrit aligné)
src/Controller/HomeController.php
templates/layouts/base.html.twig
templates/layouts/site/{header,offcanvas-menu,bottom-nav}.html.twig
templates/layouts/admin/offcanvas-menu.html.twig
assets/styles/app.scss  assets/scripts/mobile-nav.js
package.json  (manifeste front : compilateur, @tabler/icons)
```

## Architecture imposée

- Racine du projet créé imposée : `.git/`, `.ai/`, `app/` en
  mono-application (par défaut) ou `apps/<nom>/` en multi justifié,
  `docker/`, `docs/` ; l'application Symfony vit dans `app/` (mono)
  ou `apps/<nom>/` (multi).
- Contrôleurs fins : valider l'entrée, appeler un service, rendre un
  template. Aucune règle métier, aucune requête Doctrine dedans.
- Templates Twig, découpage imposé : `templates/layouts/site/` et
  `templates/layouts/admin/` (base, header, top bar, sidebar, footer,
  breadcrumb, drawer, loader selon besoin), composants partagés
  `templates/components/<composant>/` (modal, toast, alerte,
  accordéon, carousel), pages `templates/pages/site/<page>/` (dont
  `homepage/`), `templates/pages/admin/<page>/`,
  `templates/pages/errors/`. Pas de `partials/`. Admin par défaut :
  évaluer et demander à l'initialisation si elle est nécessaire. Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
  Une responsabilité par fichier.
- **Navigation mobile** : responsive obligatoire, site et admin ;
  menu **offcanvas par défaut** (`templates/layouts/site/offcanvas-menu.html.twig`, idem admin : tiroir
  latéral, Échap et clic extérieur ferment, focus piégé puis rendu
  au bouton, `assets/scripts/mobile-nav.js` compilé/copié vers `public/js/`) et, selon l'application,
  **barre de navigation basse** (`bottom-nav.html.twig`, actions principales
  au pouce, safe-area, contenu réservé via `has-bottom-nav`).
  Choix à l'initialisation ou selon le type d'application ; les
  deux peuvent coexister (barre = principal, offcanvas = reste) ;
  retirer la barre basse si offcanvas seul.
- Messages flash rendus en toast par le composant dédié.
- Assets sources dans `assets/` (`scss/`, `images/`, `fonts/`,
  `video/`, `audio/`, `scripts/` si nécessaire), compilés/copiés
  vers `public/` par Vite ou Webpack (choix à l'initialisation) ;
  écart documenté si l'outil du framework impose `assets/styles/`.
  CSS simple seulement pour un petit statique validé. Migrations
  hors `src/` (emplacement du framework documenté) ; projet généré
  complet : CI/CD GitHub Actions présent dès la génération,
  `docker/` obligatoire rempli ; exception seulement si le brief
  tranche explicitement contre Docker ou la CI (décision tracée) ; jamais de message d'infrastructure au visiteur.
- User : login = adresse e-mail unique, mot de passe haché par le
  composant Security, mémo anti-phishing (champ User, terme connu du
  seul utilisateur, retranscrit dans les e-mails de l'application,
  emplacement début/fin configurable par projet, renseigné dans
  l'espace profil, barre d'alerte tant qu'il est vide, inscription
  légère), genre optionnel nullable parmi femme / homme / non-binaire /
  autre / je préfère ne pas répondre selon l'application.
- Routes nommées, formulaires Symfony avec protection CSRF du framework,
  validation côté serveur systématique.
- Docker : un fichier compose complet par environnement (dev, test,
  prod) sous `docker/`, pas de surcharges empilées.
Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).
- Versions choisies à l'interview : `<version>` partout, jamais figées
  dans ce starter ; lockfiles commités après choix.
- GitFlow maison : branche par feature, merge dans `dev`, `main` =
  publication ; Conventional Commits/Comments, SemVer + changelog,
  décisions MADR, ASVS/NIST selon le projet, suivi GitHub.

## Règles communes imposées

- Racine du projet créé : `.git/`, `.ai/`, `app/` en mono-application (par défaut) ou `apps/<nom>/` en multi justifié, `docker/`, `docs/`.
  Ce starter se place dans `app/` (mono) ou `apps/<nom>/` (multi justifié) sauf décision contraire
  consignée à l'interview de cadrage.
- Versions : choisies pendant l'interview, jamais figées ici. Remplacer
  chaque `<version>` par la version retenue, puis verrouiller (lockfile).
- Layouts (header, top bar, sidebar, footer, breadcrumb, menu mobile
  offcanvas, barre de navigation basse, drawer, loader)
  séparés des composants partagés (modal, toast, alerte, accordéon,
  carousel) quand l'application a une interface.
- SCSS par défaut ; CSS simple seulement si l'interview le retient pour un
  petit site statique.
- GitFlow maison : une branche par feature, merge dans `dev`, `main` =
  publication. Conventional Commits et Conventional Comments, SemVer et
  changelog, décisions en MADR, niveau ASVS/NIST selon le projet.
- Suivi des tâches sur GitHub, visible dans l'éditeur. Documentation légère :
  aide-mémoire des commandes dans `docs/`, pas de prose superflue.
- Génération non destructive : ne jamais écraser un fichier existant sans
  feu vert humain. Aucune publication, aucun déploiement, aucun push sans
  feu vert humain explicite.
- Aucun secret dans le dépôt : `.env.dist` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker : un fichier compose complet par environnement (dev, test, prod),
  pas de compose de base bricolé par surcharges successives.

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
  Déclinaison : interface web + SCSS compilé = compilateur
  front (Vite ou Webpack) et **`package.json` fourni** à la
  racine de l'application, `"@tabler/icons": "<version>"` en
  dépendance **installée** (`npm install`, lockfile versionné),
  scripts `build:css` / `watch:css`
  (`assets/styles/app.scss` → `public/css/app.css`, base sass ;
  le compilateur retenu s'ajoute en devDependency et prend le
  relais des scripts) ; SVG consommés depuis la dépendance
  installée (imports ciblés), inclus en inline depuis
  `templates/components/icon/` (Twig). Jamais de note README
  seule, jamais de CDN en production sans décision tracée.

## Commandes (à adapter après choix des versions)

```bash
composer install
npm install && npm run build:css   # manifeste front : sass, @tabler/icons
php bin/console doctrine:migrations:migrate
symfony serve          # ou stack Docker de l'environnement dev
php bin/phpunit        # tests
```

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant Twig `templates/components/head.html.twig` (ou bloc du layout site) paramétré par page (title, description, canonical, image de partage, JSON-LD passés par le contrôleur), valeurs par défaut du site en configuration ; `sitemap.xml` **généré** (contrôleur dédié ou bundle sitemap retenu à l'interview, depuis les routes et le catalogue), `robots.txt` servi avec les règles robots IA décidées. Convention : `conventions/general/seo-geo.md`.

- **SCSS source obligatoire** : SCSS source obligatoire dans `assets/scss/` (point d'entrée `assets/scss/main.scss`), compilé vers `public/css/` (ou le répertoire servi de la stack) par `build:css` exécuté ; jamais de CSS écrit à la main dans `public/` — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : domaines catalogue / commandes / paiement / livraison séparés (entités, services, contrôleurs fins), admin e-commerce dans l'espace admin, fixtures catalogue. Convention : `conventions/general/ecommerce.md`.

## Décisions à trancher à l'interview

- Versions PHP / Symfony / base de données : `<version>` à remplacer.
- Compilateur front (Vite ou Webpack) ajouté au `package.json`
  fourni, version de la librairie d'icônes, bibliothèque UI éventuelle.
- Navigation mobile : offcanvas seul (défaut), barre basse seule,
  ou les deux, selon le type d'application ?
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide
  ou Phosphor selon le style ? Une seule principale par projet.
- Genre demandé ou non ; emplacement du mémo dans les e-mails.
- Envoi d'e-mails, file d'attente et stockage de fichiers selon besoin.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfiles générés et commités.
- [ ] **Bloquant** : icônes installées — librairie présente dans
      `package.json`, `npm install` fait, build SCSS passe, icône
      de contrôle rendue ; sinon initialisation non terminée.
- [ ] `.env` réel hors dépôt, `.env.dist` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.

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
dans `layouts/site/` et `layouts/admin/`, pages
`pages/site/<page>/`, `pages/admin/<page>/`, `pages/errors/`
nommage exact, jamais `views/layouts/page.*` unique ; multilingue
FR/EN imposé, langue par défaut configurable (question si brief
muet), textes externalisés, aucun texte en dur, sélecteur de
langue, `hreflang`/SEO aligné.

Entités : une classe par entité `src/Entity/`, mapping attributs, repository dédié `src/Repository/`, logique `src/Service/`, contrôleurs minces ; `app/assets/` comme ci-dessus.
