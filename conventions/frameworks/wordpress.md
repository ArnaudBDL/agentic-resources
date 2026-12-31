---
name: wordpress
description: WordPress
status: draft
maturity: experimental
---

# WordPress

Convention de développement et d'exploitation d'un projet WordPress :
choix de la stack, profils d'installation, architecture, sécurité,
performance, déploiement et maintenance.

Elle décline pour WordPress la convention PHP de la bibliothèque
(`php-convention`). Là où les deux se contredisent dans du code
WordPress, les WordPress Coding Standards (WPCS) priment et l'écart
est documenté (voir le skill plugin, § standards). Le socle de
sécurité transverse est `application-security-baseline-policy` ;
l'identité est `authentication-convention`. La convention gitignore
et le gabarit `.gitignore` de référence s'appliquent, complétés par
les exclusions propres à WordPress ci-dessous.

> **Décisions maison qui priment sur tout défaut de gabarit**
>
> - **Composer + Bedrock par défaut** ; layout classique seulement
>   en repli d'hébergement contraint (§2).
> - **Login = adresse e-mail unique**, quelle que soit la stack (§9).
> - **Versions choisies à l'interview de cadrage, épinglées ensuite**
>   (§3) : aucun gabarit n'impose une version figée en silence.
> - **Génération non destructive** : appliquer cette convention à un
>   projet existant ne réécrit ni n'écrase rien sans validation
>   explicite de l'écrasement (`non-destructive-generation-policy`) ;
>   le plan présenté n'est pas un point d'arrêt pour ce qui crée
>   sans détruire.
> - **Niveau d'exigence ASVS/NIST selon le projet** (§10) : on ne
>   colle pas un régime L2/L3 sur un site vitrine statique.

## 1. Quand choisir WordPress, quand l'éviter

Choisir WordPress quand le besoin principal est publier et
administrer du contenu (pages, articles, médias, formulaires
simples) par des non-développeurs, quand le délai impose un socle
existant (administration, rôles, médias, écosystème de plugins), ou
quand l'hébergement disponible est du PHP/MySQL classique.

Éviter WordPress quand le cœur du produit est une application
métier (règles complexes, workflows, calculs, API publique riche,
modèle relationnel contraint) : un framework applicatif donne une
architecture plus saine. L'éviter aussi si personne ne peut assurer
la maintenance : un WordPress non mis à jour est une cible ; sans
responsable nommé, préférer un site statique ou un service hébergé.

La décision, ses raisons et les alternatives écartées sont consignées
dans la documentation du projet avant l'installation.

## 2. Deux profils d'installation

Composer est **le défaut dans les deux profils** : sans lui, rien
n'est épinglé de façon reproductible (cœur, plugins, thèmes,
dépendances PHP). « Composer optionnel » n'est plus une option de
cette convention ; un projet sans Composer est une exception écrite
et datée.

### 2.1 Profil par défaut — serveur maîtrisé (Bedrock)

Structure type Bedrock (Roots) : seul `web/` est exposé par le
serveur web, la configuration et les dépendances vivent hors racine
web.

```text
projet/
├── composer.json / composer.lock   # cœur, plugins, thèmes épinglés
├── .env                            # hors Git, par environnement
├── .env.dist                       # placeholders évidents, versionné
├── config/
│   ├── application.php             # configuration commune
│   └── environments/
│       ├── development.php
│       ├── staging.php
│       └── production.php
├── web/                            # seule racine exposée
│   ├── index.php
│   ├── wp-config.php               # charge config/ + .env, rien d'autre
│   ├── wp/                        # cœur, installé par Composer
│   └── app/                        # = wp-content renommé
│       ├── themes/mon-theme/       # thème maison (versionné)
│       ├── plugins/mon-plugin/     # plugin maison (versionné)
│       ├── mu-plugins/             # must-use plugins (versionnés)
│       └── uploads/                # médias, hors Git
├── .wp-env.json                    # environnement local (wp-env)
├── phpcs.xml.dist                  # WPCS
└── docs/
```

Avantages recherchés : secrets et code hors racine web, versions
reproductibles par `composer.lock`, déploiement par artefact,
configuration twelve-factor (§4).

### 2.2 Profil repli — hébergement contraint (layout classique)

Quand l'hébergement impose le layout classique (mutualisé, racine
web = racine du projet, pas d'accès hors racine) :

```text
projet/
├── composer.json / composer.lock   # quand même, si l'hébergeur le permet
├── wp-admin/  wp-includes/         # cœur, installé, jamais versionné comme code maison
├── wp-content/
│   ├── themes/mon-theme/
│   ├── plugins/mon-plugin/
│   ├── mu-plugins/
│   └── uploads/                    # hors Git
├── wp-config.php                   # hors Git, permissions restreintes
├── .env.dist                       # si .env est utilisable, sinon wp-config par env.
└── docs/
```

Dans ce profil : `wp-config.php` hors Git et, si l'hébergeur le
permet, un niveau au-dessus de la racine web ; permissions fichiers
minimales ; exécution PHP désactivée dans `uploads/` ; le repli et
ses contraintes sont écrits dans `docs/decisions.md`, avec ce qui
changerait si l'hébergement évoluait. Si Composer est impossible sur
l'hébergement, les versions sont épinglées dans `docs/plugins.md`
et installées par WP-CLI — exception documentée, pas un défaut.

### 2.3 Hors Git, toujours

- `.env` réel, `wp-config.php` réel, tout fichier de secrets
  (`secrets-hygiene-policy`).
- `uploads/` : les médias vivent sur les environnements et se
  synchronisent par les outils de déploiement, pas par Git.
- Caches, journaux, sauvegardes, fichiers temporaires de mise à jour.
- Le code des thèmes/plugins tiers : leur **version** est épinglée
  par Composer (ou documentée dans le profil repli sans Composer),
  pas leur code recopié dans le dépôt.
- Le cœur : installé par Composer/WP-CLI à la version épinglée.

Le `.gitignore` part du gabarit de référence ; les exclusions
WordPress sont simples et vérifiées (`git check-ignore` sur un
fichier de chaque catégorie), jamais des motifs fragiles du type
« tout exclure puis ré-inclure » dont l'effet réel est incertain.

## 3. Versions : choisies à l'interview, épinglées ensuite

- À l'interview de cadrage, on choisit et on consigne : version
  WordPress cible, version PHP, MySQL/MariaDB, Node (build des
  blocs/assets), et les versions minimales supportées
  (`Requires at least`, `Requires PHP` dans les en-têtes thème/plugin).
- Ensuite, tout est épinglé : `composer.lock` versionné,
  `package-lock.json` versionné, versions des plugins tiers dans
  Composer. Aucune version « latest » flottante en production.
- Les gabarits de la bibliothèque donnent des **contraintes larges
  marquées TODO** ; l'interview les resserre. Un agent ne doit pas
  inventer une version précise plausible : il propose, l'humain
  tranche, puis on épingle.
- Montée de version PHP ou WordPress majeure : testée en
  préproduction, sauvegarde avant, compatibilité du code maison
  vérifiée par les tests (§11) et Plugin Check (§8).

## 4. Environnements et configuration (twelve-factor)

- Au minimum : **local**, **préproduction** (staging), **production**.
  Aucune modification de code ou de réglage directement en production
  sans passage en préproduction, sauf urgence documentée.
- La configuration vient de l'**environnement** : `.env` par
  environnement (profil Bedrock) ou variables du serveur, jamais de
  valeurs réelles dans le dépôt. `.env.dist` versionné ne contient
  que des placeholders évidents. On ne multiplie plus les
  `wp-config-<env>.php.example` contenant des secrets en puissance :
  un seul mécanisme, des valeurs par environnement.
- Constantes par environnement : `WP_ENVIRONMENT_TYPE`
  (`local|development|staging|production`), `WP_DEBUG` (local
  uniquement), `WP_DEBUG_LOG`, `WP_DEBUG_DISPLAY=false` partout hors
  local, `DISALLOW_FILE_EDIT=true` partout, préfixe de tables propre
  au projet (pas le prévisible `wp_` par défaut sur une nouvelle
  installation), clés et salts propres à chaque environnement,
  régénérés en cas de doute (invalide toutes les sessions).
- **Préproduction en `noindex`** : en-tête `X-Robots-Tag: noindex`
  et/ou authentification d'accès, et option « décourager les moteurs
  de recherche » — une préproduction indexée est un doublon public,
  parfois avec des données réelles. Vérifier après chaque
  synchronisation de base (l'option voyage avec la base).
- Les secrets d'intégrations externes sont des variables
  d'environnement lues par le code maison, jamais des options en base
  affichées dans l'administration quand on peut l'éviter.

## 5. Trois couches, jamais mélangées

1. **Le cœur** : jamais modifié, jamais versionné comme code maison.
   Toute modification du cœur est perdue à la mise à jour.
2. **Le thème** : présentation uniquement. Ni logique métier, ni
   types de contenu, ni règles de sécurité : changer de thème ne doit
   casser que l'apparence.
3. **Le plugin maison** : toute la logique métier (types de contenu,
   taxonomies, réglages, blocs, endpoints REST, tâches planifiées,
   intégrations). Un plugin par domaine fonctionnel cohérent.

Ne jamais éditer un thème ou un plugin tiers : étendre par les hooks,
un plugin maison, ou un thème enfant (§6). Chaque plugin tiers est
une dépendance assumée : pourquoi il est là, qui le maintient, ce qui
le remplacerait, sa version épinglée. Moins de plugins, mieux
maintenus.

## 6. Thème : block theme en nouveau, hybride ou enfant en reprise

- **Nouveau projet : block theme.** `theme.json` **version 3** comme
  source unique des réglages de design (palette, typographies,
  espacements, largeurs, styles d'éléments et de blocs), templates
  et template parts en HTML de blocs, patterns versionnés.
- **Reprise d'un existant** : deux voies officielles, à choisir
  explicitement —
  - **thème hybride** : thème classique qui adopte `theme.json`
    (voie de migration officielle vers les blocs) ;
  - **thème enfant** : surcharge d'un thème parent, y compris
    d'un block theme parent (les thèmes enfants de block themes sont
    supportés ; déclarer `Template:` dans `style.css`).
- La règle n'est donc pas « pas de thème enfant en blocs » (erreur
  corrigée) mais : **ne pas mélanger templates PHP et templates HTML
  pour un même rendu**, et ne pas déclarer un `theme.json` à moitié
  sans l'assumer. Une seule approche par projet, écrite dans
  `docs/decisions.md`.
- En-tête `style.css` complet : nom, version, text domain,
  `Requires at least`, `Requires PHP`, licence. `functions.php`
  mince : supports, enqueues, patterns, tailles d'images.
- Ce qui est modifié dans l'éditeur de site en production est soit
  interdit par les réglages, soit répercuté dans les fichiers et
  redéployé : rien d'essentiel ne vit uniquement en base.
- Détail d'exécution : skill `wordpress-theme-development`.

## 7. Plugin maison et blocs

- Structure moderne : **namespace PHP + autoload PSR-4 via Composer**,
  une responsabilité par fichier, fichier principal limité à
  l'amorçage (en-tête complet, garde `defined( 'ABSPATH' ) || exit;`,
  constantes, hooks d'activation). Écarts WPCS/PSR-12 listés une fois
  dans le skill plugin, pas ré-arbitrés par chaque agent.
- Extension par **actions et filtres**, callbacks nommées, priorités
  explicites ; hooks maison exposés aux points d'extension plausibles.
- Blocs : `block.json` source de vérité, **`apiVersion: 3`**,
  scaffolding `@wordpress/create-block`, sources dans `src/`,
  build dans `build/` — **un seul choix** documenté : soit `build/`
  versionné et livré tel quel, soit généré au déploiement, jamais un
  mélange. Dépréciations de blocs déclarées (`deprecated`) dès qu'un
  attribut ou un markup change, pour ne pas invalider le contenu
  existant.
- Interactivité front : **Interactivity API** du cœur (standard
  depuis WordPress 6.5) pour l'interactivité déclarative des blocs,
  plutôt qu'un framework JS embarqué pour un effet mineur.
  `@wordpress/scripts` pour le build JS/CSS.
- Détail d'exécution : skill `wordpress-plugin-development`.

## 8. Sécurité WordPress (checklist non négociable)

Le socle transverse (ASVS, RGPD, en-têtes, dépendances…) est dans
`application-security-baseline-policy`. Ici, le spécifique WordPress :

- **Nonces** sur tout formulaire et toute action qui modifie des
  données (`wp_nonce_field`/`check_admin_referer`, nonce REST
  `X-WP-Nonce` côté JS connecté). Un nonce n'est pas une autorisation.
- **Capabilities** vérifiées avant chaque action sensible :
  `current_user_can()` avec la capability la plus précise, y compris
  les **meta-capabilities** (`map_meta_cap`, ex. `edit_post` sur un
  objet précis) quand l'autorisation dépend de l'objet. Être connecté
  ne suffit jamais. Routes REST : `permission_callback` explicite,
  jamais `__return_true` sur des données non publiques.
- **Entrées : `wp_unslash()` d'abord, puis valider, puis assainir.**
  WordPress ajoute des slashes aux superglobales : toute valeur lue
  dans `$_GET`/`$_POST`/`$_REQUEST`/`$_COOKIE` passe par
  `wp_unslash()` avant traitement. **Valider ≠ assainir** : valider
  rejette ce qui ne correspond pas au format attendu (liste blanche,
  type, plage) ; assainir transforme (`sanitize_text_field()`,
  `sanitize_email()`, `absint()`). Les deux, dans cet ordre de
  raisonnement, selon le champ.
- **Échappement tardif à la sortie**, selon le contexte :
  `esc_html()`, `esc_attr()`, `esc_url()`, `wp_kses_post()`,
  `esc_js()` — au moment de l'affichage, y compris pour des données
  « de confiance » venant de la base. Ne pas échapper à l'enregistrement
  puis afficher brut.
- **SQL** : `$wpdb->prepare()` pour toute requête directe, avec les
  placeholders typés `%d`, `%f`, `%s` et **`%i` pour les identifiants**
  (noms de tables/colonnes) quand la version épinglée le supporte.
  Aucune interpolation de variable dans une chaîne SQL. Préférer les
  API du cœur (`WP_Query`, meta, options) quand elles suffisent.
- **Meta et réglages** : `register_post_meta()` avec
  `sanitize_callback` et `auth_callback` ; Settings API avec
  `sanitize_callback` strict et listes blanches.
- **Fichiers** : uploads validés par les mécanismes du cœur (type,
  taille), exécution PHP désactivée dans `uploads/`, jamais
  d'exécution de code depuis un contenu téléversé ou saisi.
  `DISALLOW_FILE_EDIT=true` partout.
- **`DISALLOW_FILE_MODS` vs mises à jour automatiques : arbitrer,
  pas cumuler en aveugle.** Si les mises à jour passent par Composer
  et le déploiement (profil Bedrock), `DISALLOW_FILE_MODS=true` en
  production et les auto-updates du cœur sont désactivées au profit
  du pipeline (avec délai de correction tenu, §12). Si le site vit
  sur l'administration (hébergement contraint sans pipeline), laisser
  les mises à jour de sécurité automatiques du cœur activées et ne
  pas poser `DISALLOW_FILE_MODS`. Le choix, et qui applique quoi sous
  quel délai, est écrit dans `docs/maintenance.md`. Recommander les
  deux à la fois sans arbitrage est une faute de convention.
- **Application Passwords** : pour les accès API non interactifs
  d'un compte, plutôt que le mot de passe principal ; révocables un
  par un, jamais partagés entre services. Les désactiver si aucun
  usage ne les justifie.
- **2FA** : plugin **Two Factor** (le plugin du projet WordPress)
  pour les comptes administrateurs — et éditeurs si le site est
  sensible — plutôt qu'un plugin 2FA inconnu. Passkeys/WebAuthn
  quand l'écosystème du projet le permet (voir baseline § identité).
- **Plugin Check** comme porte qualité : le plugin maison (et le
  thème) passe Plugin Check en CI ou avant livraison ; les
  avertissements sont traités ou assumés par écrit.
- **Veille vulnérabilités** : suivre les annonces du cœur et des
  plugins installés ; une faille critique sur un plugin installé
  déclenche la procédure d'urgence, pas la revue hebdomadaire
  (détail : skill `wordpress-security-maintenance`).
- Divers : HTTPS partout, en-têtes de sécurité au niveau serveur/
  reverse-proxy sans casser l'éditeur de blocs, XML-RPC désactivé ou
  restreint s'il n'est pas utilisé, énumération des utilisateurs
  limitée si elle expose des identifiants, redirections par
  `wp_safe_redirect()`, anti-spam et limitation de débit sur les
  formulaires publics, thèmes/plugins inactifs **supprimés** (du code
  présent est du code attaquable).

## 9. Comptes : login e-mail unique, inscription légère

- **Login = adresse e-mail unique** (`authentication-convention`),
  appliqué à WordPress : chaque compte est créé avec une adresse
  e-mail réelle et unique qui sert d'identifiant de connexion (le
  cœur accepte nativement l'e-mail comme identifiant) ; pas de compte
  générique partagé ; le compte d'installation initial, s'il a un
  identifiant prévisible, est remplacé par des comptes nominatifs.
- **Moindre privilège** : administrateur uniquement pour qui en a
  besoin ; rôles maison/capabilities fines plutôt que « tout le monde
  admin ». Revue des comptes à chaque départ et au moins
  trimestrielle.
- **Inscription légère, champs selon l'application** : si le site
  ouvre l'inscription, le formulaire reste léger (e-mail + mot de
  passe par défaut) ; nom/prénom, date de naissance, téléphone,
  adresse seulement si la finalité le justifie. Si un **champ genre**
  est ajouté selon l'application, il est **optionnel**, avec les
  valeurs : **femme / homme / non-binaire / autre / je préfère ne
  pas répondre** — jamais obligatoire, jamais binaire imposé.
- **Mémo anti-phishing** : le champ User « mémo anti-phishing »
  retranscrit dans les e-mails sortants est détaillé dans la
  convention dédiée de la bibliothèque ; ici, on le **référence** :
  tout e-mail envoyé par le site (réinitialisation, notifications)
  le porte selon cette convention, et les administrateurs en sont
  les premiers bénéficiaires. Ne pas réinventer un mécanisme local.
- Mots de passe longs et uniques via gestionnaire ; jamais transmis
  en clair ; limitation des tentatives de connexion ; journal des
  connexions administrateur.

## 10. Niveau d'exigence proportionné (ASVS/NIST)

Le niveau cible est choisi à l'interview selon le projet, pas collé
uniformément :

| Projet | Niveau de référence |
|---|---|
| Site vitrine / éditorial sans comptes publics ni données sensibles | ASVS L1, baseline allégée |
| Comptes utilisateurs, données personnelles, formulaires sensibles | ASVS L2 |
| Paiement, données très sensibles, forte exposition | ASVS L2 renforcé / L3 sur les chapitres concernés |

Un site statique ou vitrine ne reçoit pas un régime d'entreprise ;
inversement, un espace membre ne se contente pas du L1. Le niveau
choisi et ses écarts assumés sont écrits dans `docs/decisions.md`.
Détail et mapping : `application-security-baseline-policy`.

## 11. Environnement local, tests, CI

- **Local conventionnel : `@wordpress/env` (wp-env)** avec
  `.wp-env.json` versionné (version WordPress/PHP épinglées à
  l'interview, thème et plugin maison montés). Même environnement
  pour tous les développeurs et la CI quand c'est possible.
- **Tests** (la « checklist manuelle au minimum » ne suffit plus) :
  - PHPUnit + suite de tests WordPress pour l'intégration (hooks,
    routes REST, capabilities, meta) ; **Brain Monkey** (ou
    équivalent) pour l'unitaire pur sans charger WordPress ;
  - tests d'autorisation par rôle : ce qu'un abonné, un éditeur, un
    administrateur voient et peuvent faire ;
  - **Playwright** pour les parcours critiques (connexion, formulaire
    critique, parcours d'achat/membre s'il existe) ;
  - PHPCS/WPCS (`phpcs.xml.dist` de référence), Plugin Check,
    analyse statique si le projet l'a adoptée ;
  - le tout **en CI**, bloquant avant fusion selon le workflow git
    du projet.
- Aucune erreur PHP ni avertissement JS en console sur les pages
  types, `WP_DEBUG` actif en local.

## 12. Mises à jour, déploiement, cron

- **WP-CLI** est l'outil de référence pour installer, inventorier,
  exporter/importer, automatiser : scripts idempotents, pas de clics
  non reproductibles pour ce qui peut être scripté. Jamais de mot de
  passe en clair dans une commande d'exemple ou un script versionné :
  variable d'environnement ou saisie interactive.
- Mises à jour de sécurité : automatiques (profil sans pipeline) ou
  appliquées via Composer/déploiement sous le délai écrit (§8) —
  dans les deux cas, **sous 48 h** pour une faille du cœur exploitée,
  plus vite si la baseline du projet l'exige. Majeures et plugins :
  préproduction d'abord, sauvegarde avant, fenêtre choisie.
- Plugin/thème sans mise à jour depuis plus d'un an, incompatible ou
  à faille non corrigée : remplacer, retirer, ou assumer par écrit.
- **Déploiement** : code depuis Git/artefact vers la cible,
  idéalement atomique (nouveau répertoire + bascule de lien) quand
  l'hébergement le permet ; base et médias synchronisés dans le sens
  documenté (production → préproduction pour tester, jamais l'inverse
  sans procédure) ; `wp search-replace` pour les URLs (données
  sérialisées comprises) ; procédure écrite avec retour arrière.
  Validation humaine avant production (`human-in-the-loop-policy`).
- **Cron** : en production, `DISABLE_WP_CRON=true` et un **cron
  système** qui appelle `wp cron event run --due-now` à intervalle
  régulier — WP-Cron déclenché par les visites est imprévisible sur
  un site peu visité et coûteux sur un site très visité. Documenter
  la tâche système dans `docs/maintenance.md`.

## 13. Sauvegardes : un contrat RPO/RTO, pas une intention

- **RPO** (perte de données maximale acceptée) et **RTO** (délai de
  remise en service) sont **chiffrés par projet** à l'interview
  (ex. site éditorial : RPO 24 h, RTO 4 h ; boutique : RPO 1 h,
  RTO 1 h — exemples, pas des défauts imposés) et écrits dans
  `docs/maintenance.md`. La fréquence des sauvegardes découle du RPO,
  pas l'inverse.
- Règle **3-2-1** : 3 copies, 2 supports/emplacements distincts,
  1 hors site (hors de l'hébergement de production). Base **et**
  médias, chiffrées si données personnelles.
- **Restauration testée** sur environnement vierge au moins une fois
  par trimestre, procédure suivie telle qu'écrite, durée mesurée et
  comparée au RTO. Une sauvegarde non testée n'existe pas.
- Sauvegarde manuelle immédiate et vérifiée avant mise à jour
  majeure, migration ou déploiement risqué.

## 14. Performance

- **Cache objet persistant** (Redis/Memcached selon hébergement) dès
  que le site a des utilisateurs connectés ou un trafic réel ; cache
  de page selon hébergement, règles d'exclusion testées (connectés,
  paniers, formulaires).
- **Options autoloadées** : surveiller leur poids total ; une option
  volumineuse ou rarement lue ne doit pas être en `autoload=yes`.
  C'est une cause classique et silencieuse de lenteur sur chaque
  requête.
- Requêtes : pas de `WP_Query` sans limite, `posts_per_page`
  explicite, pas de requête dans une boucle d'affichage, transients
  ou cache objet pour les calculs coûteux.
- Images : tailles adaptées aux usages réels, formats modernes
  (WebP/AVIF si l'hébergement le permet), chargement différé hors
  zone visible, dimensions déclarées (pas de décalage de mise en page).
- Assets : `wp_enqueue_*` propre, chargés uniquement où ils servent,
  minifiés en production ; mesurer avant d'optimiser et consigner
  les mesures de référence.

## 15. Internationalisation et accessibilité

- Tout texte affiché passe par les fonctions de traduction avec le
  text domain du thème/plugin, même en monolingue au départ.
  Génération outillée : **`wp i18n make-pot`** pour le `.pot`,
  traductions `.po`/`.mo` versionnées pour le code maison, format
  **`.l10n.php`** quand la version épinglée le supporte (plus rapide
  que `.mo`). Dates/nombres via `date_i18n()` /
  `number_format_i18n()`.
- Multilingue : décision d'architecture au démarrage (multisite,
  plugin de traduction) car elle conditionne URLs, menus, médias.
- **WCAG 2.2 AA** visé : titres hiérarchisés, landmarks, lien
  d'évitement, navigation clavier complète, focus visible,
  contrastes vérifiés sur la palette `theme.json`,
  `prefers-reduced-motion` respecté, textes alternatifs. Blocs et
  patterns testés au clavier et au lecteur d'écran avant livraison.

## 16. SEO de base

Permalinks lisibles, une URL canonique par contenu, titres et
méta-descriptions maîtrisés, sitemap XML actif, redirections 301 pour
toute URL changée (jamais de 404 silencieuse sur une page indexée).
Un seul plugin SEO, choisi et documenté. Préproduction en `noindex`
(§4) — les deux sujets se vérifient ensemble.

## 17. Base de données

- MySQL/MariaDB en version supportée par le WordPress épinglé,
  `utf8mb4`. Schéma du cœur jamais modifié à la main.
- Données métier : types de contenu, taxonomies, options, meta — ou
  tables maison via `dbDelta()` avec version de schéma en option et
  migration idempotente, quand le volume ou les requêtes l'exigent.
- Changements de contenu/réglages entre environnements : documentés
  (checklist) ou scriptés en WP-CLI idempotent, pas « à la main en
  production ».

## 17 bis. SOLID, DRY et SCSS

`conventions/general/code-principles.md` : hooks et filtres
comme points d'extension (ouvert/fermé : étendre sans modifier
le cœur ni les extensions tierces), logique métier dans le
plugin maison à responsabilité unique, thème limité à la
présentation, dépendances explicites plutôt que globales
cachées. DRY : constantes, options et libellés à un seul
endroit ; extraction à la troisième occurrence. SCSS du thème :
jetons, partials par partie de thème, imbrication limitée, pas
de valeur en dur répétée ni de `!important` de rattrapage.

## 18. Articulation avec la bibliothèque

- `php-convention` : socle PHP, décliné ici par WPCS.
- `application-security-baseline-policy` : ASVS selon projet, RGPD,
  en-têtes/CORS/cookies, chaîne de dépendances, incidents.
- `authentication-convention` : login e-mail unique, MFA, sessions ;
  convention mémo anti-phishing (champ User retranscrit dans les
  e-mails) référencée, non redéfinie ici.
- `secrets-hygiene-policy`, `human-in-the-loop-policy`,
  `non-destructive-generation-policy`, convention et gabarit gitignore.
- Skills : `wordpress-theme-development`,
  `wordpress-plugin-development`, `wordpress-security-maintenance`.
  Agent : `wordpress-builder`. Gabarit starter :
  `templates/projects/web-application/wordpress/`.
