# Template — Application web Express + EJS

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter serveur Express avec vues rendues côté serveur (**EJS ou HTML :
question à l'initialisation**, ce squelette montre EJS) : layout site
et admin séparés, composants partagés, messages flash affichés en
toast, sessions. Adapté aux applications simples où un framework
front serait excessif.

## Arborescence du squelette

```text
package.json  .env.dist
config/{config.js,routes.js}
database/migrations/          (hors src/)
assets/scss/main.scss         (sources, compilées vers public/)
src/{app.js,server.js}
views/components/<composant>/
views/pages/site/<page>/      (dont homepage/)
views/pages/admin/<page>/     views/pages/errors/
views/layouts/site/            views/layouts/admin/
  (header, offcanvas-menu, bottom-nav, footer / offcanvas admin)
assets/scripts/mobile-nav.js  (source, copié vers public/js/)
public/                       (servi/compilé uniquement)
```

## Architecture imposée

- `src/app.js` construit l'application (middlewares, vues),
  `src/server.js` ne fait que démarrer l'écoute : testable sans port.
  **Aucune configuration dans le fichier de démarrage** : elle vit
  dans `config/` (valeurs sensibles via `.env` + module `dotenv`).
- Routage dans **`config/routes.js`**, lisible pour vérifier toute la
  navigation ; chaque fonctionnalité porte le même nom de domaine
  d'une couche à l'autre pour rester localisable.
- Vues, découpage imposé : `views/components/<composant>/`,
  `views/pages/site/<page>/` (accueil dans `pages/site/homepage/`),
  `views/pages/admin/<page>/`, `views/pages/errors/`,
  `views/layouts/site/`, `views/layouts/admin/`. Pas de `partials/` :
  header/footer appartiennent au layout. Aucune logique métier dans
  les templates.
- **Navigation mobile** : responsive obligatoire, site et admin ;
  menu **offcanvas par défaut** (`views/layouts/site/offcanvas-menu.ejs`,
  idem admin : tiroir latéral, Échap et clic extérieur ferment,
  focus piégé puis rendu au bouton, `assets/scripts/mobile-nav.js`
  copié/compilé vers `public/js/`) et, selon l'application,
  **barre de navigation basse** (`bottom-nav.ejs`, actions
  principales au pouce, safe-area, contenu réservé via
  `has-bottom-nav`). Choix à l'initialisation ou selon le type
  d'application ; les deux peuvent coexister (barre = principal,
  offcanvas = reste) ; retirer `bottom-nav` si offcanvas seul.
- **Admin par défaut** : on part du principe qu'il en faut une,
  l'agent évalue et demande à l'initialisation si elle est
  nécessaire ; le squelette montre les deux espaces, retirer l'admin
  si la réponse est non (décision tracée).
- Migrations SQL dans `database/migrations/` (hors `src/`,
  `database/seeds/` si besoin), nommage générique provisoire en
  attendant la syntaxe maison du mainteneur.
- Code aéré et commenté simplement : sections séparées, commentaire
  court en tête de bloc logique, pas de paraphrase.
- Jamais de message d'infrastructure au visiteur, même en démo
  (SMTP non configuré…) : message public neutre, détail dans les
  logs et ce README. E-mails : SMTP configurable sans donnée d'accès
  dans le projet, transport simulé pour les tests.
- Fixtures/seeds obligatoires si base de données
  (`database/fixtures/`, `database/seeds/`) : catalogue et données
  métier en BDD, pas en dur dans le code ; commande documentée
  `npm run fixtures:load` ; comptes fictifs de dev `john@doe.com`
  (admin), `bob@doe.com` (user), `jane@doe.com` (contributrice),
  mot de passe de dev `dev-password` documenté, jamais en production.
- Projet généré complet : workflow CI/CD GitHub Actions présent dès
  la génération, `docker/` obligatoire rempli (base de données
  démarrable, compose par environnement) ; exception seulement si
  le brief tranche explicitement contre Docker ou la CI (décision
  tracée).
- Messages flash en session, rendus en toast par le partial dédié,
  consommés une seule fois puis effacés.
- Sessions : cookie `httpOnly`, `sameSite=lax`, `secure` en production,
  secret lu depuis l'environnement, jamais commité.
- **CSRF — TODO explicite, bloquant avant production** : brancher une
  protection CSRF sur tous les formulaires POST/PUT/DELETE (jeton par
  session vérifié par middleware) et ajouter le champ caché dans chaque
  formulaire. Le squelette ne l'implémente pas : ne pas déployer sans.
- Assets sources dans `assets/` (`scss/`, `images/`, `fonts/`,
  `video/`, `audio/`, `scripts/` si nécessaire), au même niveau que
  `public/` et `src/`, compilés/copiés vers `public/` par **Vite ou
  Webpack (choix à l'initialisation)** ; aucun CSS inline dans les vues.
- Erreurs : page d'erreur générique, détail journalisé côté serveur
  seulement, jamais de stack trace dans la réponse.
- Validation des entrées côté serveur systématique, échappement EJS
  (`<%= %>`) par défaut, `<%- %>` réservé aux partials de confiance.

## Règles communes imposées

- Racine du projet créé : `.git/`, `.ai/`, `app/` en mono-application (par défaut) ou `apps/<nom>/` en multi justifié, `docker/`, `docs/`.
  Ce starter se place dans `app/` (mono) ou `apps/<nom>/` (multi justifié) sauf décision contraire
  consignée à l'interview de cadrage.
- Versions : choisies pendant l'interview, jamais figées ici. Remplacer
  chaque `<version>` par la version retenue, puis verrouiller (lockfile).
- Layouts (header, top bar, sidebar, footer, breadcrumb, menu mobile
  offcanvas, barre de navigation basse, drawer, loader) séparés des
  composants partagés (modal, toast, alerte, accordéon, carousel)
  quand l'application a une interface. Responsive obligatoire.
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
Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).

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
  Déclinaison : dépendance `@tabler/icons` en placeholder
  `<version>` dans `package.json` ; SVG utilisés copiés dans
  `assets/icons/`, inclus en inline par un composant
  `views/components/icon/` (jamais de police d'icônes complète).

## Commandes (à adapter après choix des versions)

```bash
npm install
npm run dev        # développement avec rechargement
npm start          # production
npm run build:css  # compilation SCSS
```

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant `views/components/head/` inclus par `views/layouts/site/`, paramétré par page (title, description, canonical, image de partage, JSON-LD passés par le contrôleur), valeurs par défaut du site dans `config/` ; routes `GET /sitemap.xml` et `GET /robots.txt` **générées** depuis `config/routes.js` et le catalogue en base, jamais de fichier statique qui vieillit. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- **SCSS source obligatoire** : SCSS source obligatoire dans `assets/scss/` (point d'entrée `assets/scss/main.scss`), compilé vers `public/css/` (ou le répertoire servi de la stack) par `build:css` exécuté ; jamais de CSS écrit à la main dans `public/` — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : domaines catalogue / panier / checkout / commandes / paiement séparés dans `src/`, pages site et admin e-commerce dans le découpage de vues imposé, fixtures catalogue en base. Convention : `conventions/general/ecommerce.md`.

## Décisions à trancher à l'interview

- Versions Node / Express / EJS : `<version>` à remplacer.
- Admin nécessaire ? EJS ou HTML ? Vite ou Webpack ?
- Navigation mobile : offcanvas seul (défaut), barre basse seule,
  ou les deux, selon le type d'application ?
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide
  ou Phosphor selon le style ? Une seule principale par projet.
- Champs du formulaire de création de compte (si comptes).
- Version API de la partie publique et de l'admin, documentation
  OpenAPI (upload multipart si fichiers) ?
- Stockage de session (mémoire en dev seulement, magasin partagé en prod).
- Base de données éventuelle et ORM/query builder.
- Protection CSRF : bibliothèque retenue, à brancher avant production.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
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

EJS ou HTML : question d'initialisation, réponse respectée et vérifiée ; **défaut HTML** si brief muet et aucune décision contraire tracée.
