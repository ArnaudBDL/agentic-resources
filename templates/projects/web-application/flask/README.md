# Application web Flask — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
Petite application web Python rendue côté serveur, assemblée à la main : blueprints par domaine, gabarits, formulaires.

## Transposition depuis la stack sœur
- Stack sœur de référence : FastAPI (API typée) ou Django (batteries incluses) selon le périmètre réel.
- Les principes (architecture imposée, contrats explicites, tests) se transposent ; la syntaxe et l'outillage, non.
- En cas de doute, aligner le comportement sur la stack sœur, pas sur les habitudes du framework.

## Racine de projet imposée
```text
.git/     historique Git (branche par feature -> dev -> main publication)
.ai/      dossier de travail de l'agent (contexte projet, décisions en cours)
app/     l'application, mono (apps/<nom>/ si multi justifié ; ou packages/ pour une bibliothèque)
docker/   environnements conteneurisés, obligatoire et rempli (compose fonctionnel base de données et services, jamais absent ni vide)
docs/     documentation légère : aide-mémoire des commandes, décisions MADR
```
- Ne pas ajouter de dossier racine sans décision tracée dans docs/.
- Le suivi des tâches se fait dans GitHub, visible depuis l'éditeur ; pas de fichier de tâches parallèle.

## Architecture imposée
- app/app/ : fabrique d'application, extensions, enregistrement des blueprints
- app/app/<domaine>/ : blueprint par domaine (routes, formulaires, services)
- app/app/templates/ : découpage imposé layouts/site/, layouts/admin/, components/<composant>/, pages/site/<page>/ (dont homepage/), pages/admin/<page>/, pages/errors/ ; pas de partials/
- app/app/static/ : SCSS compilé et scripts
- app/tests/ : tests par blueprint et transverses
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Layouts et composants partagés
- Layouts : header, top bar, sidebar, footer, breadcrumb, menu mobile offcanvas, barre de navigation basse, drawer, loader — dans layouts/site/ et layouts/admin/, jamais dans une feature. Admin par défaut : évaluer et demander à l'initialisation si elle est nécessaire. Admin et manager : un seul espace, deux niveaux de rôles (manager = métier du quotidien limité — commandes/statuts, catalogue courant, stocks, clients, rapports simples ; admin = CRUD complets toutes entités, workflows/transitions, rôles/permissions, fournisseurs/synchronisations, zones/frais, promotions, paramètres, journaux d'audit, imports/exports), menus filtrés par permission, contrôle serveur, jamais deux applications séparées ; question à l'initialisation si le brief est muet, défaut les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur (convention `conventions/general/admin-manager.md`).
- Navigation mobile : responsive obligatoire, site et admin ; menu offcanvas par défaut (app/app/templates/layouts/site/offcanvas-menu.html, idem layouts/admin/ : tiroir latéral, Échap et clic extérieur ferment, focus piégé puis rendu au bouton, app/assets/scripts/mobile-nav.js compilé/copié vers app/static/js/) et, selon l'application, barre de navigation basse (bottom-nav.html, actions principales au pouce, safe-area, contenu réservé via has-bottom-nav, styles dans app/assets/scss/main.scss). Choix à l'initialisation ou selon le type d'application ; les deux peuvent coexister (barre = principal, offcanvas = reste) ; retirer la barre basse si offcanvas seul. Base : app/templates/layouts/site/base.html.
- Icônes : question à l'initialisation si le brief est muet, Tabler Icons en principale par défaut (Remix Icon — licence propre depuis v4.9, usage logo interdit, ≤ 4.8 Apache 2.0 —, Lucide, Phosphor en alternatives selon le style) ; une seule bibliothèque principale, SVG plutôt que police, imports ciblés, jetons SCSS $icon-*, outline inactif / filled actif, décorative aria-hidden, action avec aria-label, jamais d'icône seule sans texte (convention librairie d'icônes). Déclinaison : templates serveur, mais interface web + SCSS compilé = compilateur front (Vite ou Webpack) et package.json fourni dans app/ (à côté de assets/), "@tabler/icons": "<version>" en dépendance installée (npm install, lockfile versionné), scripts build:css / watch:css (assets/scss/main.scss -> app/static/css/main.css, base sass ; le compilateur retenu s'ajoute en devDependency et prend le relais des scripts) ; SVG consommés depuis la dépendance installée (imports ciblés, seuls les SVG utilisés compilés/copiés vers app/static/), inclus en inline par le gabarit. Jamais de note README seule, jamais de CDN en production sans décision tracée.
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
- Variables d'environnement attendues : `DATABASE_URL`, `SECRET_KEY` (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
python -m venv .venv && .venv/bin/pip install -e .
flask --app app run --debug
<commande-test>
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : gabarit `templates/code/frontend/layouts/head.html` inclus par le layout site, paramétré par vue (title, description, canonical, image de partage, JSON-LD), valeurs par défaut du site dans la configuration ; routes `/sitemap.xml` et `/robots.txt` **générées** depuis les routes publiques et le catalogue, jamais maintenues à la main. Convention : `conventions/general/seo-geo.md`.

- **Docker obligatoire** : Docker obligatoire dès la génération : `docker/` à la racine, jamais absent ni vide, compose fonctionnel pour la base de données et les services du projet (et l'application si pertinent selon la stack), `.env.dist` aligné, commande de démarrage documentée dans le README du projet généré, vérification que la base démarre ; pas de question d'initialisation, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée).
- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : blueprints ou modules par domaine (catalogue, commandes, paiement, livraison), admin e-commerce dans l'espace admin, fixtures catalogue. Convention : `conventions/general/ecommerce.md`.

## Décisions à trancher à l'interview
- Persistance : ORM ou requêtes directes, migrations
- Authentification : session, bibliothèque retenue
- Gabarits serveur ou API + front séparé
- Navigation mobile : offcanvas seul (défaut), barre basse seule, ou les deux, selon le type d'application ?
- Librairie d'icônes : Tabler Icons (défaut), Remix Icon, Lucide ou Phosphor selon le style ? Une seule principale par projet, dépendance installée dans le `package.json` front fourni ; compilateur front Vite ou Webpack ?
- Déploiement : serveur WSGI et reverse-proxy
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
- **Bloquant** : icônes installées — librairie présente dans `app/package.json`, `npm install` fait (lockfile généré), `npm run build:css` passe, icône de contrôle rendue ; sinon initialisation non terminée.
- Vérifier que l'écran ou l'endpoint de démarrage répond, et que `.env.dist` ne contient aucune valeur.
- Consigner ce qui a dû être corrigé : c'est la matière pour faire mûrir ce starter.

## Limites
- Squelette minimal : pas d'authentification ni de persistance
  fonctionnelles fournies ; Docker et CI GitHub Actions sont générés
  dès la création du projet (voir ci-dessus), pas fournis tout faits
  dans le squelette.
- Non testé de bout en bout ; les commandes sont des points de départ, pas des garanties.
- Toute divergence avec l'architecture imposée se décide à l'interview et se trace, elle ne se glisse pas en silence.

## Projet généré complet
- Workflow CI/CD GitHub Actions présent dès la génération ; exception
  seulement si le brief tranche explicitement contre la CI (décision tracée).
- Assets sources dans assets/ (scss/, images/, fonts/, video/, audio/, scripts/ si nécessaire), compilés/copiés vers le répertoire servi par Vite ou Webpack (choix à l'initialisation) ; migrations hors du code applicatif (emplacement du framework documenté).
- Code aéré et commenté simplement ; jamais de message d'infrastructure au visiteur, même en démo.

## Alignement (étape starters, 2026-12-31)
- Workflows CI dès la génération (.github/workflows/), branches feature -> dev -> stage -> main, déploiement par environnement.
- Admin = administration globale ; manager = accès métier limité ; question regroupée obligatoire si le brief est muet.
- Bibliothèque CSS : Bootstrap en SCSS par défaut (sources compilées Vite/Webpack, variables surchargées, jamais CDN ni précompilé) ; Tailwind seulement si client/maquette l'impose, jamais les deux.
- Thème front : sélecteur dark / light / comme le système, défaut système, persisté, sans flash, data-bs-theme, layouts site et admin.
- Cookie consent par défaut (site public) : refus aussi simple qu'accepter, catégories mesure/publicité, aucun traceur avant consentement, modifiable depuis le footer.
- Indicateur de force de mot de passe (inscription, recréation) : évaluation côté client type zxcvbn, jauge + libellé, jamais d'envoi à un tiers.
- SEO/GEO de base, robots d'entraînement IA refusés par défaut, emplacements mesure/publicité préparés sans code mort.
- Erreurs 401/403/404/405/500 + CSRF, un fichier par type ; config déclarative ; traductions par domaine et langue ; fixtures/seeds/migrations séparés ; env séparés app/.env.dist et docker/.env.dist.
