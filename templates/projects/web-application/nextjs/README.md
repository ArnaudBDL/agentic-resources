# Application web Next.js — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
Application web full-stack React avec rendu serveur, routes fichier et API routes optionnelles, quand le référencement ou le premier affichage serveur comptent.

## Transposition depuis la stack sœur
- Stack sœur de référence : React + Vite (même modèle de composants, sans rendu serveur intégré).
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
- app/src/app/ : routes, layouts et pages (App Router), un dossier par segment d'URL
- app/src/features/ : fonctionnalités autonomes (composants, hooks, appels API du domaine)
- app/src/shared/ : composants partagés, utilitaires, types transverses
- app/src/server/ : code serveur uniquement (accès données, services), jamais importé côté client
- app/src/styles/ : SCSS global, variables, mixins
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Layouts et composants partagés
- Layouts : header, top bar, sidebar, footer, breadcrumb, menu mobile offcanvas, barre de navigation basse, drawer, loader — pièces autonomes du layout, jamais dans une feature.
- Navigation mobile : responsive obligatoire ; menu offcanvas par défaut (tiroir latéral, Échap et clic extérieur ferment, focus piégé puis rendu au bouton, défilement du fond bloqué) et, selon l'application, barre de navigation basse (actions principales au pouce, safe-area, contenu réservé via has-bottom-nav). Choix à l'initialisation ou selon le type d'application ; les deux peuvent coexister (barre = principal, offcanvas = reste) ; retirer la barre basse si offcanvas seul. Déclinaison : app/src/layouts/{Header,OffcanvasMenu,BottomNav,AppShell}.tsx (composants clients), navigation déclarée une fois dans layouts/navigation.ts, page courante via usePathname, styles dans src/styles/main.scss importés par app/layout.tsx.
- Icônes : question à l'initialisation si le brief est muet, Tabler Icons en principale par défaut (Remix Icon — licence propre depuis v4.9, usage logo interdit, ≤ 4.8 Apache 2.0 —, Lucide, Phosphor en alternatives selon le style) ; une seule bibliothèque principale, SVG plutôt que police, tree-shaking par imports ciblés par icône dans les composants clients comme serveur, décorative `aria-hidden`, libellé sur le contrôle, jetons SCSS $icon-*, outline inactif / filled actif, jamais d'icône seule sans texte ni aria-label (convention librairie d'icônes). Déclinaison : dépendance `@tabler/icons-react` en placeholder "<version>" dans package.json.
- Principes de code : SOLID et DRY sans dogme (règle de trois, source unique de vérité), bonnes pratiques SCSS (convention principes de code). SCSS source obligatoire dans `assets/scss/` (point d'entrée `assets/scss/main.scss`), compilé vers `public/css/` (ou le répertoire servi de la stack) par `build:css` exécuté ; jamais de CSS écrit à la main dans `public/` — le compilé est un artefact, `.gitignore` par défaut, commité avec en-tête « généré, ne pas éditer » seulement si hébergement sans build (décision tracée) ; exception petit projet statique décidé à l'initialisation.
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
- Variables d'environnement attendues : `DATABASE_URL`, `SESSION_SECRET`, `APP_URL` (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
<gestionnaire> install
<gestionnaire> run dev
<gestionnaire> run build
<gestionnaire> run test
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : API metadata du framework : `metadata` / `generateMetadata` par route (title, description, canonical, OpenGraph, Twitter Card), JSON-LD en composant serveur généré depuis les données de la page, valeurs par défaut du site dans le layout racine ; `app/sitemap.ts` et `app/robots.ts` **générés** depuis les routes et le catalogue, image de partage par défaut plus `opengraph-image` par page/produit quand le contenu s'y prête. Convention : `conventions/general/seo-geo.md`.

- **Admin et manager** : Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- **Docker obligatoire** : Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : routes boutique (catalogue, produit, panier, checkout, compte) et admin e-commerce séparées, logique prix/stock/paiement côté serveur (route handlers ou API), jamais dans le navigateur. Convention : `conventions/general/ecommerce.md`.

## Décisions à trancher à l'interview
- Navigation mobile : offcanvas seul (défaut), barre basse seule, ou les deux, selon le type d'application ?
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide ou Phosphor selon le style ? Une seule principale par projet.
- Rendu : serveur, statique ou mixte, route par route
- Base de données et ORM éventuel, ou API externe consommée
- Authentification : fournisseur, sessions, rôles
- Hébergement cible et contraintes de déploiement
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
