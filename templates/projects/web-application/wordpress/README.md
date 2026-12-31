# Starter WordPress — Composer + Bedrock (défaut), layout classique (repli)

Starter minimal qui **démarre**, selon la convention WordPress de la
bibliothèque (`wordpress-convention`) : **Composer + Bedrock par
défaut**, layout classique seulement si l'hébergement l'impose,
block theme maison, plugin maison namespacé, configuration par
environnement (`.env`), versions choisies à l'interview puis épinglées.

Aucun secret réel ne figure ici : `.env.dist` ne contient que des
placeholders évidents. Aucune version précise n'est inventée : les
contraintes sont larges et marquées `TODO`, à resserrer à l'interview
de cadrage puis à épingler par les lockfiles.

## Où va chaque fichier de ce gabarit

| Fichier du gabarit | Destination dans le projet | Rôle |
|---|---|---|
| `README.md` (celui-ci) | racine, adapté en README du projet | démarrage, décisions, commandes |
| `composer.json` | racine | cœur, plugins, thèmes, autoload PSR-4 — versions `TODO` à épingler |
| `.wp-env.json` | racine | environnement local wp-env, versions `TODO` à épingler |
| `phpcs.xml.dist` | racine | WordPress Coding Standards (WPCS) |
| `.env.dist` | racine, copié en `.env` par environnement (hors Git) | placeholders évidents uniquement |
| `web/app/themes/mon-theme/parts/{header,offcanvas-menu,bottom-nav}.html` | même chemin dans le projet | navigation mobile du thème : offcanvas par défaut, barre basse selon l'application |
| `web/app/themes/mon-theme/assets/scripts/mobile-nav.js` | même chemin | comportement offcanvas accessible (Échap, clic extérieur, focus piégé puis rendu) |
| `web/app/themes/mon-theme/assets/scss/_mobile-nav.scss` | même chemin | styles navigation mobile, compilés vers `assets/css/` |
| `web/app/themes/mon-theme/functions.php` | même chemin | amorce : mise en file du script et des styles de navigation mobile |
| `web/app/themes/mon-theme/package.json` | même chemin | manifeste front du thème : compilateur (Vite/Webpack), sass, `@tabler/icons` en dépendance installée |

À créer dans le projet (non fournis tels quels, ils dépendent du
cadrage) : le thème maison, le plugin maison, `config/` Bedrock,
`docs/decisions.md`, `docs/plugins.md`, `docs/deploiement.md`,
`docs/maintenance.md`, `.gitignore` (gabarit de référence + exclusions
WordPress), `.github/agents/wordpress-builder.agent.md` (copie de
l'agent `wordpress-builder`), CI du projet.

## Arborescence par défaut — Bedrock

```text
projet/
├── composer.json / composer.lock   # épinglé après interview
├── package.json / package-lock.json # build blocs, si JS maison (le manifeste front du thème vit dans le thème)
├── .env                            # hors Git, par environnement
├── .env.dist                       # placeholders, versionné
├── .wp-env.json                    # local wp-env
├── phpcs.xml.dist                  # WPCS
├── config/
│   ├── application.php
│   └── environments/{development,staging,production}.php
├── web/                            # seule racine exposée
│   ├── index.php
│   ├── wp-config.php               # charge config/ + .env
│   ├── wp/                         # cœur, installé par Composer, hors Git
│   └── app/                        # wp-content renommé
│       ├── themes/mon-theme/       # block theme maison, versionné
│       │   ├── style.css           # en-tête complet
│       │   ├── theme.json          # version 3
│       │   ├── functions.php
│       │   ├── templates/  parts/  patterns/
│       │   ├── assets/  languages/
│       ├── plugins/mon-plugin-metier/  # versionné, namespace PSR-4
│       │   ├── mon-plugin-metier.php
│       │   ├── src/                # classes namespacées
│       │   ├── blocks/             # src/ → build/ (create-block)
│       │   ├── languages/  tests/  uninstall.php
│       ├── mu-plugins/             # versionnés
│       └── uploads/                # médias, hors Git
├── docs/{decisions,plugins,deploiement,maintenance}.md
├── .github/agents/wordpress-builder.agent.md
├── .gitignore
└── README.md
```

## Repli — hébergement contraint (layout classique)

Si l'hébergement impose la racine web = racine du projet :

```text
projet/
├── composer.json / composer.lock   # quand même, si possible
├── wp-admin/  wp-includes/         # cœur installé, hors Git
├── wp-content/{themes/mon-theme,plugins/mon-plugin-metier,mu-plugins,uploads/}
├── wp-config.php                   # hors Git, permissions restreintes,
│                                   # un niveau au-dessus de la racine web si possible
├── .env.dist                       # si .env utilisable ; sinon wp-config par env.
├── .wp-env.json  phpcs.xml.dist  docs/  README.md
```

Le repli, ses contraintes et ce qui changerait avec un meilleur
hébergement sont écrits dans `docs/decisions.md`. Sans Composer
possible : versions épinglées dans `docs/plugins.md`, installation
par WP-CLI — exception documentée, pas un défaut.

## Navigation mobile

Responsive obligatoire. Menu mobile **offcanvas par défaut**
(partie de thème `parts/offcanvas-menu.html`, bouton d'ouverture
dans `parts/header.html` : tiroir latéral, Échap et clic extérieur
ferment, focus piégé puis rendu au bouton,
`assets/scripts/mobile-nav.js` mis en file par `functions.php`) et,
selon l'application, **barre de navigation basse**
(`parts/bottom-nav.html` : actions principales au pouce, safe-area,
contenu réservé via `has-bottom-nav` sur le body). Choix à
l'initialisation ou selon le type d'application ; les deux peuvent
coexister (barre = principal, offcanvas = reste) ; retirer la
partie barre basse si offcanvas seul. Styles :
`assets/scss/_mobile-nav.scss`, compilés vers `assets/css/`.
Administration WordPress : navigation native du cœur, pas de barre
basse ajoutée.

## Icônes et principes de code

Question à l'initialisation si le brief est muet : **Tabler
Icons en principale par défaut** (Remix Icon — licence propre
depuis v4.9, usage logo interdit, ≤ 4.8 Apache 2.0 —, Lucide,
Phosphor en alternatives selon le style). Une seule
bibliothèque principale pour le thème, SVG plutôt que police
quand le build le permet, imports ciblés, jetons SCSS
`$icon-*`, outline inactif / filled actif, décorative
`aria-hidden`, action avec `aria-label`, jamais d'icône seule
sans texte ; logos de marques : droits vérifiés, jamais comme
logo du produit. Déclinaison : **voie normale** — interface web
+ SCSS compilé = compilateur front (Vite ou Webpack) et
**`package.json` fourni** à la racine du thème
(`web/app/themes/mon-theme/package.json`),
`"@tabler/icons": "<version>"` en dépendance **installée**
(`npm install` dans le thème, lockfile versionné), scripts
`build:css` / `watch:css`
(`assets/scss/_mobile-nav.scss` → `assets/css/mobile-nav.css`,
base sass ; le compilateur retenu s'ajoute en devDependency et
prend le relais des scripts) ; SVG consommés depuis la
dépendance installée (imports ciblés), inclus en inline dans
les parties de thème. Jamais de CDN en production sans décision
tracée. **Repli** seulement si le build est refusé
explicitement : ressource téléchargée en local dans
`web/app/themes/mon-theme/assets/icons/`, version et licence
tracées, mise à jour manuelle assumée. Conventions :
`conventions/general/icon-library.md`, et SOLID/DRY/SCSS sans
dogme : `conventions/general/code-principles.md`.

## SEO/GEO et partage

- **SEO/GEO et partage** : question à l'initialisation si le brief est muet et pages publiques (niveau SEO/GEO, **base par défaut** ; robots IA recherche type OAI-SearchBot/PerplexityBot autorisés, **robots d'entraînement refusés par défaut**, réversible ; publicité Meta/TikTok/Google, mesure GA4, consentement UE avant tout pixel, refus mémorisé ; sans préférence, base sans mesure ni publicité, identifiants par l'environnement). Socle toujours : title/description uniques par page, canonical, OpenGraph complet image 1200 × 630 (par défaut + par page/produit), Twitter Card `summary_large_image`, JSON-LD Organization/WebSite/BreadcrumbList puis par type de page, jamais mensonger, favicon/manifest, contenu dans le HTML servi. Déclinaison : head du thème via les hooks du cœur (`wp_head`, filtres title/meta) ou plugin SEO retenu à l'interview — jamais les deux en concurrence, décision tracée ; OpenGraph/Twitter/JSON-LD paramétrés par contenu, image de partage par défaut du site plus image mise en avant par article/produit ; sitemaps du cœur (`wp-sitemaps`) activés et vérifiés (ou ceux du plugin SEO retenu), `robots.txt` virtuel filtré avec les règles robots IA décidées ; aucun doublon de canonical entre thème et plugin. Convention : `conventions/general/seo-geo.md`.

## E-commerce (si le projet est un e-commerce)

- **E-commerce (si le projet est un e-commerce)** : question à l'initialisation si le brief est muet ; si oui, cadrage stock propre ou dropshipping, fournisseurs/API fournisseur, prestataire de paiement, livraison, TVA/pays, puis socle complet (catalogue/variantes/prix TTC/promotions, stocks et réservations, panier, checkout, paiement 3D Secure sans carte stockée, commandes, facturation et avoirs, retours et rétractation UE, comptes clients, e-mails transactionnels avec mémo anti-phishing, admin e-commerce, recherche/filtres, avis réels, SEO produit et catalogues Meta/TikTok/Google Merchant, CGV/RGPD, fraude de base, métriques). Déclinaison : extension e-commerce retenue à l'interview ou développement maison selon le cadrage, jamais les deux en concurrence ; thème pour la présentation, logique boutique hors thème, catalogue et commandes en base. Convention : `conventions/general/ecommerce.md`.

## Versions : contraintes larges, épinglage à l'interview

Le `composer.json` et le `.wp-env.json` de ce gabarit portent des
contraintes **larges marquées `TODO`** (par exemple une plage majeure
de PHP ou de WordPress), **pas** de fausse version précise inventée.
À l'interview de cadrage :

1. Choisir WordPress, PHP, MySQL/MariaDB, Node selon l'hébergement et
   le support en cours ; consigner le choix dans `docs/decisions.md`.
2. Resserrer les contraintes `TODO` du `composer.json` et du
   `.wp-env.json` sur les versions choisies, et y ajouter les paquets
   du cœur WordPress, de l'ossature Bedrock et des plugins tiers
   retenus (dont Two Factor pour la 2FA) : le gabarit ne les fige pas,
   car leurs noms et leur source de distribution doivent être
   vérifiés au moment du cadrage (point 4 ci-dessous) plutôt
   qu'inventés ici.
3. `composer update` une fois, puis **versionner `composer.lock`**
   (et `package-lock.json`) : ensuite, `composer install` partout,
   aucune version flottante en production.
4. Vérifier la source des plugins Composer au moment de figer le
   gabarit : le mécanisme de distribution des plugins/thèmes via
   Composer a déjà changé par le passé ; confirmer le dépôt et les
   noms de paquets en vigueur avant le premier `composer update`,
   et consigner la source retenue dans `docs/decisions.md`.

## Démarrage local (wp-env)

Prérequis : Docker, Node, Composer, PHP de la version choisie.

```bash
# 1. Configuration locale (placeholders à remplacer, hors Git)
cp .env.dist .env
#    Éditer .env : valeurs locales uniquement, jamais de secret réel partagé.

# 2. Dépendances (après épinglage des versions, voir ci-dessus)
composer install
(cd web/app/themes/mon-theme && npm install && npm run build:css)

# 3. Environnement local
npx @wordpress/env start
#    Site local sur le port défini dans .wp-env.json.
#    Identifiants wp-env par défaut : les changer dès qu'un
#    environnement est partagé ; en local jetable, les documenter ici.

# 4. Qualité
vendor/bin/phpcs            # WPCS selon phpcs.xml.dist
#    Plugin Check sur le plugin maison, PHPUnit/Brain Monkey,
#    Playwright sur les parcours critiques : voir docs/maintenance.md
```

Compte administrateur du projet : nominatif, **login = adresse
e-mail unique**, 2FA (plugin Two Factor) dès la préproduction. Jamais
de mot de passe en clair dans une commande versionnée : variable
d'environnement ou saisie interactive.

## Configuration par environnement

Un `.env` par environnement (local, préproduction, production),
jamais versionné ; `.env.dist` versionné ne contient que des
placeholders évidents. Constantes attendues : base de données, clés
et salts propres à chaque environnement, `WP_ENVIRONMENT_TYPE`,
`WP_DEBUG` (local uniquement), `DISALLOW_FILE_EDIT=true`, préfixe de
tables propre au projet, secrets d'intégrations. Arbitrages écrits
dans `docs/maintenance.md` : `DISALLOW_FILE_MODS` + déploiement
Composer **ou** mises à jour automatiques du cœur (pas les deux en
aveugle) ; `DISABLE_WP_CRON=true` + cron système en production ;
préproduction en `noindex`.

## Ce qui est versionné, ce qui ne l'est pas

Versionné : thème et plugin maison, mu-plugins, traductions maison,
`composer.json` + `composer.lock`, `.env.dist`, `.wp-env.json`,
`phpcs.xml.dist`, documentation, ressources agentiques installées.

Hors Git, toujours : `.env` réel, `wp-config.php` réel, cœur
installé, `uploads/`, code des thèmes/plugins tiers (leur version est
épinglée par Composer), caches, journaux, sauvegardes.

Le `.gitignore` part du gabarit de référence de la bibliothèque,
complété des exclusions WordPress du profil retenu, et vérifié par
`git check-ignore` sur un fichier de chaque catégorie exclue.

## Alignement socle récent

- **Rôles** : **admin = administration globale, accès complet**
  (administrator) ; **manager = accès métier limité** (rôle
  maison ou shop_manager/editor selon le besoin, capacités
  minimales vérifiées côté serveur) ; **question regroupée
  obligatoire si le brief est muet** (BOOTSTRAP 6). Convention
  `conventions/general/admin-manager.md`.
- **Bootstrap SCSS ou équivalent thème** : Bootstrap SCSS par
  défaut dans le thème (`assets/scss/main.scss`, surcharges
  avant import, Tailwind option déclarée jamais les deux) ou
  équivalent natif tracé (theme.json + SCSS) ; sélecteur
  dark/light/système header (`assets/scripts/theme.js`,
  `data-bs-theme`) ; cookie consent par défaut (composant thème
  ou plugin retenu, aucun pixel avant accord) ; sélecteur de
  langue FR/EN header.
- **CI/env/structure** : `.github/workflows/ci.yml` projetée à
  la racine (feature → dev → stage → main, composer install,
  phpcs, tests, audit, scan secrets à brancher) ; `.env.dist`
  application séparé de `docker/.env.dist` ; compose `.yml`
  uniquement ; `parts/` du thème = layouts (header/footer/
  offcanvas/bottom-nav), composants partagés séparés ;
  `web/app/uploads/` isolé, jamais d'exécution PHP dedans ;
  config déclarative Bedrock `config/`, aucun secret versionné.
- **i18n/erreurs/données** : traductions FR/EN par domaine
  (fichiers `.po/.mo` du thème/plugin maison, domaine de texte
  par domaine métier, français par défaut configurable,
  `hreflang`) ; erreurs 401/403/404/405/500 (+ nonce/CSRF des
  formulaires) via templates du thème et pages dédiées ;
  migrations = routines de mise à jour versionnées du plugin
  maison (dbDelta), fixtures/seeds = scripts WP-CLI
  `database/fixtures/` et `database/seeds/` un fichier par
  domaine, comptes fictifs de dev documentés, jamais en prod.
- **Sécurité** : en-têtes via mu-plugin maison (CSP, anti-iframe,
  referrer, nosniff, HSTS prod), sessions/cookies durcis,
  nonces partout, capacités vérifiées (IDOR), rate limit login,
  mises à jour cœur/plugins par Composer, sauvegardes chiffrées
  hors serveur testées, `security.txt`, SPF/DKIM/DMARC.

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

## Checklist de démarrage

Cadrage et décisions :

- [ ] Besoin cadré ; WordPress confirmé comme bon choix (convention,
      « quand éviter WordPress »)
- [ ] Profil tranché : Bedrock par défaut, classique seulement si
      hébergement contraint — raisons dans `docs/decisions.md`
- [ ] Versions choisies à l'interview (WordPress, PHP, base, Node),
      contraintes `TODO` resserrées, lockfiles générés et versionnés
- [ ] Niveau ASVS cible selon le projet, RPO/RTO chiffrés,
      responsable de maintenance nommé

Dépôt et environnements :

- [ ] Dépôt créé depuis ce starter, `.gitignore` vérifié
- [ ] Local wp-env qui démarre depuis zéro ; préproduction `noindex`
      fonctionnelle ; production préparée
- [ ] `.env` de chaque environnement créé hors Git, secrets propres
- [ ] Sauvegardes 3-2-1 en place, première restauration testée,
      durée comparée au RTO

Site :

- [ ] Thème maison activé (block theme `theme.json` v3 en nouveau ;
      hybride ou enfant en reprise), templates principaux présents
- [ ] Plugin maison activé (namespace PSR-4), activation/
      désinstallation propres vérifiées, Plugin Check passé
- [ ] Plugins tiers minimaux, justifiés, épinglés ; inactifs supprimés
- [ ] Comptes nominatifs, login e-mail unique, moindre privilège,
      2FA administrateurs, Application Passwords inventoriés
- [ ] Inscription (si ouverte) légère ; genre optionnel seulement si
      finalité (femme / homme / non-binaire / autre / je préfère ne
      pas répondre) ; mémo anti-phishing du champ User référencé
      dans les e-mails du site
- [ ] HTTPS, `DISALLOW_FILE_EDIT`, arbitrage mises à jour écrit,
      permissions minimales, PHP désactivé dans `uploads/`

Avant production :

- [ ] PHPCS, PHPUnit/Brain Monkey, Playwright parcours critiques en CI
- [ ] Navigation mobile tranchée à l'initialisation (offcanvas
      seul par défaut, barre basse seule, ou les deux) et parties
      de thème incluses en conséquence
- [ ] **Bloquant** : librairie d'icônes tranchée à
      l'initialisation (Tabler par défaut) et **installée** —
      présente dans le `package.json` du thème, lockfile généré,
      build SCSS du thème qui passe, icône de contrôle rendue
      (ou repli local `assets/icons/` vérifié si build refusé) ;
      une seule bibliothèque principale, sinon initialisation
      non terminée
- [ ] Templates testés (mobile/tablette/desktop), clavier WCAG 2.2 AA,
      cas limites de contenu
- [ ] Procédure de déploiement écrite, retour arrière possible,
      cron système en place
- [ ] Validation humaine de la mise en production obtenue

## Ressources liées

- `wordpress-convention` — la convention complète
- `wordpress-theme-development`, `wordpress-plugin-development`,
  `wordpress-security-maintenance` — les skills
- `wordpress-builder` — l'agent (à installer en
  `.github/agents/wordpress-builder.agent.md`)
- `application-security-baseline-policy`, `authentication-convention`,
  `secrets-hygiene-policy`, `human-in-the-loop-policy`,
  `non-destructive-generation-policy`, convention et gabarit gitignore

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
