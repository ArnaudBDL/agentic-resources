# Application web React + Vite — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
Application monopage React servie en statique, quand aucun rendu serveur n'est requis et qu'une API séparée fournit les données.

## Transposition depuis la stack sœur
- Stack sœur de référence : Next.js (ajoute le rendu serveur) ou Angular (framework complet, architecture par features comparable).
- Les principes (architecture imposée, contrats explicites, tests) se transposent ; la syntaxe et l'outillage, non.
- En cas de doute, aligner le comportement sur la stack sœur, pas sur les habitudes du framework.

## Racine de projet imposée
```text
.git/     historique Git (branche par feature -> dev -> main publication)
.ai/      dossier de travail de l'agent (contexte projet, décisions en cours)
app/     l'application, mono (apps/<nom>/ si multi justifié ; ou packages/ pour une bibliothèque)
docker/   environnements conteneurisés du projet créé, obligatoire dès la génération, jamais absent ni vide
docs/     documentation légère : aide-mémoire des commandes, décisions MADR
```
- Ne pas ajouter de dossier racine sans décision tracée dans docs/.
- Le suivi des tâches se fait dans GitHub, visible depuis l'éditeur ; pas de fichier de tâches parallèle.

## Architecture imposée
- app/src/pages/ : écrans routés, un dossier par écran
- app/src/features/ : fonctionnalités autonomes par domaine métier
- app/src/shared/ : composants partagés, hooks et utilitaires transverses
- app/src/layouts/ : pièces de layout autonomes (header, sidebar, footer, offcanvas-menu, bottom-nav)
- app/src/styles/ : SCSS global, variables, mixins
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Layouts et composants partagés
- Layouts : header, top bar, sidebar, footer, breadcrumb, menu mobile offcanvas, barre de navigation basse, drawer, loader — pièces autonomes du layout, jamais dans une feature.
- Navigation mobile : responsive obligatoire ; menu offcanvas par défaut (tiroir latéral, Échap et clic extérieur ferment, focus piégé puis rendu au bouton, défilement du fond bloqué) et, selon l'application, barre de navigation basse (actions principales au pouce, safe-area, contenu réservé via has-bottom-nav). Choix à l'initialisation ou selon le type d'application ; les deux peuvent coexister (barre = principal, offcanvas = reste) ; retirer la barre basse si offcanvas seul. Déclinaison : app/src/layouts/{Header,OffcanvasMenu,BottomNav}.tsx, navigation déclarée une fois dans layouts/navigation.ts, état dans App.tsx, styles dans src/styles/main.scss.
- Icônes : question à l'initialisation si le brief est muet, Tabler Icons en principale par défaut (Remix Icon — licence propre depuis v4.9, usage logo interdit, ≤ 4.8 Apache 2.0 —, Lucide, Phosphor en alternatives selon le style) ; une seule bibliothèque principale, SVG plutôt que police, tree-shaking par imports ciblés par icône (`import { IconHome } from '@tabler/icons-react'`), décorative `aria-hidden`, libellé sur le contrôle, jetons SCSS $icon-*, outline inactif / filled actif, jamais d'icône seule sans texte ni aria-label (convention librairie d'icônes). Déclinaison : dépendance `@tabler/icons-react` en placeholder "<version>" dans package.json.
- Principes de code : SOLID et DRY sans dogme (règle de trois, source unique de vérité), bonnes pratiques SCSS (convention principes de code). SCSS source obligatoire (exception framework React/Vite) dans `app/src/styles/main.scss` + partials, compilé par Vite vers le répertoire servi ; jamais de CSS écrit à la main dans le servi — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
- Composants partagés : modal, toast, alerte, accordéon, carousel — dans shared/, réutilisés tels quels par toutes les features.
- Une feature ne redéfinit ni un layout ni un composant partagé ; elle compose.
- Chaque composant a une responsabilité, un fichier principal, ses styles SCSS associés.
- Les écrans restent autonomes : aucun écran n'importe l'intérieur d'un autre écran.

## Identité utilisateur (si comptes utilisateurs)
- Login = adresse e-mail unique, quelle que soit la stack ; aucun identifiant séparé.
- Champ mémo anti-phishing sur l'entité User : terme connu du seul utilisateur, retranscrit dans les e-mails de l'application (emplacement début/fin configurable par projet).
- Mémo renseigné dans l'espace profil ; barre d'alerte tant qu'il est vide ; inscription légère, sans friction inutile.
- Genre optionnel selon l'application : femme, homme, non-binaire, autre, je préfère ne pas répondre.
- Mots de passe hachés avec l'algorithme recommandé de la stack ; jamais journalisés.

## Styles
- SCSS par défaut : variables, mixins et partiels par composant ; question d'interview uniquement pour un petit site statique.
- Aucune valeur de couleur ou d'espacement codée en dur dans un composant : passer par les variables.

## Versions : placeholders, jamais figées
- Toutes les versions du squelette sont des `<version>` à remplacer pendant l'interview de cadrage.
- Choisir des versions supportées au moment de la création, puis les épingler dans le manifeste et le fichier de verrouillage.
- Noter les versions retenues dans `.ai/project-context.md` et l'aide-mémoire des commandes.
- Variables d'environnement attendues : `VITE_API_URL` (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
<gestionnaire> install
<gestionnaire> run dev
<gestionnaire> run build
<gestionnaire> run preview
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot autorisés, **robots d'entraînement refusés par défaut**, réversible ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : composant `shared/components/head/` paramétré par route (title, description, canonical, OpenGraph, Twitter Card, JSON-LD) via le gestionnaire de head retenu à l'interview, valeurs par défaut du site en un seul endroit ; **attention** : SPA seule = contenu absent du HTML servi, donc prérendu ou SSR des pages publiques dès qu'il y a un enjeu SEO/GEO (décision tracée sinon) ; `sitemap.xml` **généré au build** depuis les routes publiques, `robots.txt` à la racine servie. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : **Admin = administration globale, accès complet ; manager = accès métier limité.** Un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; **question regroupée obligatoire si le brief est muet** (BOOTSTRAP 6), défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- **Docker obligatoire** : Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : features catalogue / panier / checkout / compte séparées, admin e-commerce distincte, prix et totaux recalculés par l'API, le front affiche seulement. Convention : `conventions/general/ecommerce.md`.

- **Bootstrap SCSS, thème, consentement** : Bootstrap SCSS par
  défaut (Tailwind option déclarée, jamais les deux), import
  `app/src/styles/main.scss` surcharges avant import ;
  sélecteur dark/light/système header
  (`app/src/shared/components/ThemeSelector.tsx`, défaut
  système, `data-bs-theme`) ; cookie consent par défaut
  (`CookieConsent.tsx`, aucun pixel avant accord) ; sélecteur
  de langue FR/EN header. Conventions frontend-experience,
  scss-architecture, seo-geo.
- **CI/env/structure** : `.github/workflows/ci.yml` projetée à
  la racine (feature → dev → stage → main) ; `.env.dist`
  projeté en `app/.env.dist` séparé de `docker/.env.dist`
  (valeurs Vite non secrètes seulement) ; compose `.yml`
  uniquement ; `layouts/` pluriel ; `public/` plat
  (css/scripts/images/font/audio/video si nécessaire) ;
  config déclarative typée, routes domaine.action.
- **i18n/erreurs/données** : `translations/<domaine>.fr.yml` /
  `.en.yml` ; pages erreurs 401/403/404/405/500 (+CSRF si
  cookie) `app/src/pages/errors/` ; migrations/fixtures/seeds
  au backend (`app/database/` par domaine), sans objet si
  front seul tracé. SEO : prerender/SSR pages publiques ou
  décision tracée, sitemap/robots générés au build.

## Socle front / back / sécurité — checklist du starter

Prose et points de contrôle seulement : squelette draft, chaque
fonction se construit au projet. Détail dans les conventions,
jamais recopié : `conventions/general/frontend-experience.md`,
`conventions/general/backend-services.md`,
`conventions/general/security.md`,
`conventions/identity/authentication.md`,
`conventions/general/multilingual-application.md`.

- [ ] **Questions d'initialisation canoniques de `BOOTSTRAP.md`** si brief muet, ordre
  canonique `BOOTSTRAP.md` (dont admin global/manager limité
  question regroupée, recherche, notifications, PWA, protection
  des données, passkeys) — référencées, jamais recopiées.
- [ ] **Langue** FR/EN sélecteur header, URL préfixée, choix
  mémorisé, `hreflang` ; **recherche** question « Recherche »
  (autocomplétion, plein texte base d'abord).
- [ ] **Listes** pagination/filtres/tri dans l'URL ; états
  chargement/vide/erreur.
- [ ] **Upload** validation serveur, stockage isolé, miniatures/
  variantes, `srcset`.
- [ ] **Notifications** question « Notifications in-app », **PWA** question « PWA » :
  seulement si retenues.
- [ ] **Accessibilité** socle : contrastes deux thèmes, focus,
  labels/`aria-*`, cibles tactiles, `prefers-reduced-motion`.
- [ ] **Comptes** : login e-mail unique, champs un à un,
  indicateur de force, 2FA TOTP, Google/Apple d'office sans
  doublon silencieux, passkeys question « Passkeys », mémo anti-phishing
  dans les e-mails, mot de passe compromis k-anonymat, Argon2id
  là où la stack le permet (écart tracé sinon).
- [ ] **Données personnelles** question « Protection des données personnelles », défaut oui si
  comptes : chiffrement champ par champ clé hors base, index
  aveugle HMAC e-mail, minimisation.
- [ ] **Back** : file de tâches/cron, journal d'audit,
  sauvegardes chiffrées hors serveur testées, PDF à la volée
  données figées, API versionnée/webhooks signés si demandés
  (question « API publique et/ou API admin »), plein texte base d'abord.
- [ ] **Sécurité** : en-têtes, sessions durcies, CSRF/nonces,
  rate limit/anti-bot auth, tests IDOR/capacités, CI audit +
  scan secrets, SPF/DKIM/DMARC si e-mails, `security.txt` +
  procédure d'incident.
- [ ] **Inventaire front/back** validé une à une, revue
  d'interface après la technique, maquette inventoriée.

## Décisions à trancher à l'interview
- Navigation mobile : offcanvas seul (défaut), barre basse seule, ou les deux, selon le type d'application ?
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide ou Phosphor selon le style ? Une seule principale par projet.
- API consommée : URL, authentification, gestion du cache
- Routeur et stratégie de protection des écrans
- État global : bibliothèque ou état local par feature
- Hébergement statique et réécriture des routes
- Versions exactes de la stack et de l'outillage.
- Environnements (local, test, production) et mode de déploiement, avec feu vert humain avant publication.

## Git, qualité, sécurité
- GitFlow maison : branche par feature, fusion dans dev, main = publication ; Conventional Commits et Conventional Comments.
- SemVer + changelog dès la première publication ; décisions structurantes en MADR dans docs/.
- Génération non destructive : ne jamais écraser un fichier existant sans montrer le diff et obtenir le feu vert.
- Sécurité de base selon le projet (référentiels ASVS/NIST si pertinent) ; secrets hors dépôt, scan avant commit.
- Feu vert humain avant tout push, déploiement ou publication.

## Vérification du squelette
- Installer les dépendances avec les versions choisies, lancer le test de fumée fourni, puis le build.
- Vérifier que l'écran ou l'endpoint de démarrage répond, et que `.env.dist` ne contient aucune valeur.
- Consigner ce qui a dû être corrigé : c'est la matière pour faire mûrir ce starter.

## Limites
- Squelette minimal : pas d'authentification ni de persistance
  fonctionnelles fournies ; Docker et CI GitHub Actions sont générés
  dès la création du projet (voir ci-dessus), pas fournis tout faits
  dans le squelette.
- Non testé de bout en bout ; les commandes sont des points de départ, pas des garanties.
- Toute divergence avec l'architecture imposée se décide à l'interview et se trace, elle ne se glisse pas en silence.
