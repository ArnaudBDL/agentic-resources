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
  feu vert humain. Brief complet : push de `dev` et création des
  issues sans feu vert séparé ; publication `stage`/`main` et
  déploiement de production sur feu vert humain explicite.
- Aucun secret dans le dépôt : `.env.dist` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker : un fichier compose complet par environnement (dev, test, prod),
  pas de compose de base bricolé par surcharges successives.
Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).

## Commandes (à adapter après choix des versions)

```bash
npm install
npm start          # serveur de développement
npm run build      # build de production
npm test           # tests unitaires (runner choisi à l'interview)
```

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot autorisés, **robots d'entraînement refusés par défaut** si le client n'a pas décidé, réversible ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant `shared/components/head/` ou service dédié posant title/meta/canonical/OpenGraph/Twitter/JSON-LD par route (services Title/Meta de la plateforme ou équivalent de la version retenue), valeurs par défaut du site en un seul endroit ; contenu indexable = SSR ou prerender des routes publiques, SPA seule seulement si aucun enjeu SEO/GEO (décision tracée) ; `robots.txt` servi à la racine et `sitemap.xml` **généré au build** depuis les routes publiques (script documenté dans l'aide-mémoire des commandes), jamais maintenu à la main. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; **question regroupée obligatoire si le brief est muet** (BOOTSTRAP question « Admin / admin + manager » : admin seule ou admin + manager), défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur ; **admin = administration globale, accès complet ; manager = accès métier limité** (convention `conventions/general/admin-manager.md`).
- **SCSS source obligatoire (exception framework Angular)** : sources SCSS dans `src/styles.scss` + partials `src/styles/` et SCSS par composant, compilées par le build Angular vers le répertoire servi ; jamais de CSS écrit à la main dans le répertoire servi — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : domaines catalogue / panier / checkout / commandes en features séparées, admin e-commerce dans l'espace admin, prix et totaux toujours recalculés côté serveur (l'API décide, le front affiche). Convention : `conventions/general/ecommerce.md`.

- **Bootstrap SCSS, thème, consentement** : Bootstrap SCSS par
  défaut (Tailwind = option déclarée à l'initialisation, jamais
  les deux), dépendance `bootstrap` en placeholder `<version>`,
  import dans `src/styles.scss` surcharges avant import ;
  **sélecteur de thème dark/light/système** dans le header
  (`shared/components/theme-selector/`, défaut système, choix
  mémorisé, `data-bs-theme` sur `<html>`) ; **consentement
  cookies par défaut** (`shared/components/cookie-consent/`) :
  aucun pixel ni mesure avant accord, refus aussi simple et
  mémorisé, identifiants par l'environnement. Conventions
  `conventions/general/frontend-experience.md`,
  `conventions/general/scss-architecture.md`,
  `conventions/general/seo-geo.md`.
- **CI, environnement, structure projetée** : workflow
  `.github/workflows/ci.yml` du squelette projeté à la racine du
  projet créé (branches feature → `dev` → `stage` → `main`,
  install reproductible, lint, tests par domaine, audit de
  dépendances, scan de secrets à brancher ; publication
  seulement sur feu vert humain) ; `.env.dist` du squelette
  projeté en `app/.env.dist`, **séparé de `docker/.env.dist`**
  (une variable, un fichier ; Angular ne lit que des valeurs de
  build non secrètes, aucun secret côté navigateur) ; compose
  `.yml` uniquement (global + dev/staging/production dès le
  départ, les anciens `.yaml` vidés restent à supprimer par le
  mainteneur) ; `layouts/` pluriel partout ; `public/` plat
  (`css/`, `scripts/`, `images/`, `font/`, `audio/`, `video/`
  seulement si nécessaire, servi/compilé uniquement) ;
  configuration déclarative typée dans `src/app/configs/`,
  routes dans `app.routes.ts` + routes lazy par feature,
  aucun secret ni connexion dans la configuration.
- **Multilingue, erreurs** : FR/EN par domaine
  (`translations/<domaine>.fr.yml` / `.en.yml`, français par
  défaut configurable, sélecteur de langue dans le header, URL
  préfixée, choix mémorisé, `hreflang` aligné en SSR/prerender ;
  outil i18n retenu à l'initialisation, aucun texte en dur) ;
  pages d'erreur `pages/errors/` pour 401/403/404/405/500
  (+ CSRF si authentification par cookie et formulaires),
  détail journalisé côté serveur seulement. Convention
  `conventions/general/multilingual-application.md`.
- **Données** : Angular seul ne porte ni migrations ni
  fixtures/seeds — ils vivent dans le backend/API du projet
  (`app/database/` migrations/fixtures/seeds, un fichier par
  domaine métier, comptes fictifs de dev documentés, jamais en
  production) ; si aucun backend, clause « sans objet » tracée.

## Socle front / back / sécurité — checklist du starter

Prose et points de contrôle seulement : le starter reste un
squelette draft, chaque fonction se construit au projet selon le
brief et les réponses d'initialisation. Détail qui fait foi dans
les conventions, jamais recopié ici :
`conventions/general/frontend-experience.md`,
`conventions/general/backend-services.md`,
`conventions/general/security.md`,
`conventions/identity/authentication.md`,
`conventions/general/multilingual-application.md`. Clause
« sans objet » du type de projet applicable (BOOTSTRAP).

- [ ] **Questions d'initialisation canoniques de `BOOTSTRAP.md`** posées si le brief est
  muet, dans l'ordre canonique de `BOOTSTRAP.md` (dont rendu
  SPA/SSR/prerender, admin/manager question regroupée,
  recherche, notifications, PWA, protection des données,
  passkeys) — liste référencée, jamais recopiée ici.
- [ ] **SEO/GEO si pages publiques** : SSR ou prerender des
  routes publiques (question de rendu), head par route,
  sitemap/robots générés, robots d'entraînement refusés par
  défaut ; SPA seule seulement si aucun enjeu SEO (tracé).
- [ ] **Sélecteur de langue** FR/EN dans le header, **recherche**
  si contenu cherchable (question « Recherche », autocomplétion, plein
  texte par l'index de la base du backend d'abord).
- [ ] **Listes** : pagination, filtres et tri dans l'URL,
  partageables et rejouables ; états chargement / vide / erreur
  sur chaque liste et formulaire.
- [ ] **Upload** si fichiers : validation type/taille côté
  serveur, stockage isolé hors webroot exécutable, miniatures
  et variantes générées au backend, `srcset` responsive,
  jamais le fichier d'origine servi tel quel.
- [ ] **Notifications in-app** si comptes (question « Notifications in-app ») et
  **PWA** (question « PWA ») : seulement si retenues, jamais imposées.
- [ ] **Accessibilité** socle non optionnel : contrastes des deux
  thèmes, focus visible et piégé dans les tiroirs/modales,
  labels et `aria-*`, cibles tactiles, `prefers-reduced-motion`.
- [ ] **Comptes** si retenus (backend/API) : login = e-mail
  unique, champs demandés un à un (question « Champs du compte »), indicateur de
  force du mot de passe, **2FA TOTP**, **connexion Google et
  Apple d'office** (pas de doublon silencieux), **passkeys**
  selon question « Passkeys », mémo anti-phishing repris dans les
  e-mails, mot de passe compromis vérifié en k-anonymat,
  Argon2id pour les secrets.
- [ ] **Protection des données personnelles** (question « Protection des données personnelles »,
  défaut oui si comptes) : secrets hachés Argon2id, données
  relues chiffrées champ par champ clé hors base, index aveugle
  HMAC pour la recherche par e-mail, minimisation.
- [ ] **Back** (API associée) : file de tâches et cron si
  traitements longs/périodiques, journal d'audit, sauvegardes
  chiffrées hors serveur (Dropbox/FTP/Google Drive) testées en
  restauration, PDF à la volée depuis des données figées à
  l'émission, API publique versionnée et webhooks sortants
  signés seulement si demandés (question « API publique et/ou API admin »), plein texte par
  la base d'abord.
- [ ] **Sécurité** : en-têtes (CSP, anti-iframe, referrer,
  nosniff, HSTS) posés par le serveur/reverse-proxy ou le SSR,
  sessions durcies côté backend si cookie (httpOnly,
  sameSite, secure, régénération à la connexion, appareils
  révocables, alerte nouvelle connexion), CSRF si cookie,
  rate limit / anti-bot sur connexion/inscription/reset,
  tests d'autorisation IDOR, CI audit + scan de secrets,
  SPF/DKIM/DMARC si e-mails, `security.txt` et procédure
  d'incident avant production.
- [ ] **Inventaire front/back** validé une à une à
  l'initialisation, revue d'interface après la partie
  technique ; maquette fournie inventoriée avant le front.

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
