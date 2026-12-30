# Template — Application web Angular

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'application web Angular selon l'architecture imposée :
`configs / core / features / pages / shared / layouts` sous `src/app/`.
Ce n'est pas le layout par défaut du framework : chaque feature est un
ensemble autonome, chargé en lazy loading, une responsabilité par fichier,
jamais tout dans un seul fichier. Le routing racine ne connaît que les
pages et les entrées de features.

## Arborescence du squelette

```text
src/
  main.ts
  styles.scss
  app/
    app.config.ts  app.routes.ts  app.component.ts
    configs/  core/  pages/home/
    layouts/{header,top-bar,sidebar,footer,offcanvas-menu,bottom-nav}/
    shared/components/toast/
    features/catalogue/  (routes lazy + liste)
```

## Architecture imposée

- `configs/` : configuration applicative typée (URLs d'API lues depuis
  l'environnement, constantes d'affichage), aucun secret.
- `core/` : services singleton transverses (auth, intercepteurs HTTP,
  gardes de route), importés une seule fois.
- `features/` : une feature = un dossier autonome (routes lazy, composants,
  services, modèles). Exemple fourni : `catalogue`, générique.
- `pages/` : pages d'assemblage (home, erreurs), minces, sans logique métier.
- `shared/` : composants partagés réutilisables (toast fourni, modal,
  alerte, accordéon, carousel à ajouter selon besoin) et utilitaires purs.
- `layouts/` : header, top-bar, sidebar et footer, chacun autonome
  (composant + template + SCSS propres), composés par le shell racine.
- **Navigation mobile** : responsive obligatoire ; menu
  **offcanvas par défaut** (`layouts/offcanvas-menu/` : tiroir
  latéral, Échap et clic extérieur ferment, focus piégé puis rendu
  au bouton, état partagé par `OffcanvasMenuService`) et, selon
  l'application, **barre de navigation basse**
  (`layouts/bottom-nav/` : actions principales au pouce, safe-area,
  hauteur réservée dans le shell). Choix à l'initialisation ou
  selon le type d'application ; les deux peuvent coexister (barre
  = principal, offcanvas = reste) ; retirer `bottom-nav` si
  offcanvas seul. Syntaxe signaux à adapter à la version choisie.
- **Icônes** : question à l'initialisation si le brief est muet,
  **Tabler Icons en principale par défaut** (Remix Icon — licence
  propre depuis v4.9, usage logo interdit, ≤ 4.8 Apache 2.0 —,
  Lucide, Phosphor en alternatives selon le style). Une seule
  bibliothèque principale, SVG plutôt que police, imports ciblés,
  jetons SCSS `$icon-*`, outline inactif / filled actif,
  décorative `aria-hidden`, action avec `aria-label`, jamais
  d'icône seule sans texte. Déclinaison : dépendance
  `@tabler/icons` en placeholder `<version>` dans `package.json`,
  composant autonome `shared/components/icon/` chargeant le SVG
  ciblé en inline. Convention :
  `conventions/general/icon-library.md`.
- **Principes de code** : SOLID et DRY sans dogme (règle de
  trois, source unique de vérité), bonnes pratiques SCSS —
  `conventions/general/code-principles.md`.
- SCSS par composant, variables partagées dans `src/styles/`.
- Toast : service `shared/components/toast/toast.service.ts`, file de
  messages, types succès/erreur/info, fermeture automatique configurable.
- Les appels API passent par des services de feature, jamais depuis un
  composant. Les modèles d'API sont typés, pas de `any` silencieux.
- Accessibilité : landmarks header/nav/main/footer, focus visible,
  libellés explicites sur les boutons d'icônes.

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
- Aucun secret dans le dépôt : `.env.example` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker : un fichier compose complet par environnement (dev, test, prod),
  pas de compose de base bricolé par surcharges successives.
Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.example` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).

## Commandes (à adapter après choix des versions)

```bash
npm install
npm start          # serveur de développement
npm run build      # build de production
npm test           # tests unitaires (runner choisi à l'interview)
```

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant `shared/components/head/` ou service dédié posant title/meta/canonical/OpenGraph/Twitter/JSON-LD par route (services Title/Meta de la plateforme ou équivalent de la version retenue), valeurs par défaut du site en un seul endroit ; contenu indexable = SSR ou prerender des routes publiques, SPA seule seulement si aucun enjeu SEO/GEO (décision tracée) ; `robots.txt` servi à la racine et `sitemap.xml` **généré au build** depuis les routes publiques (script documenté dans l'aide-mémoire des commandes), jamais maintenu à la main. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- **SCSS source obligatoire** : SCSS source obligatoire dans `assets/scss/` (point d'entrée `assets/scss/main.scss`), compilé vers `public/css/` (ou le répertoire servi de la stack) par `build:css` exécuté ; jamais de CSS écrit à la main dans `public/` — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : domaines catalogue / panier / checkout / commandes en features séparées, admin e-commerce dans l'espace admin, prix et totaux toujours recalculés côté serveur (l'API décide, le front affiche). Convention : `conventions/general/ecommerce.md`.

## Décisions à trancher à l'interview

- Version Angular / TypeScript / Node : `<version>` à remplacer.
- Rendu : SPA seule, SSR ou prerender selon le besoin SEO.
- Bibliothèque UI éventuelle, ou composants maison uniquement.
- Stratégie d'authentification côté API (session, jeton) et garde de route.
- Langues de l'interface et outil i18n si multilingue.
- Navigation mobile : offcanvas seul (défaut), barre basse seule,
  ou les deux, selon le type d'application.
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide
  ou Phosphor selon le style ? Une seule principale par projet.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.example` clés vides seulement.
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
dans `layout/site/` et `layout/admin/`, pages
`pages/site/<page>/`, `pages/admin/<page>/`, `pages/errors/`
nommage exact, jamais `views/layout/page.*` unique ; multilingue
FR/EN imposé, langue par défaut configurable (question si brief
muet), textes externalisés, aucun texte en dur, sélecteur de
langue, `hreflang`/SEO aligné.
