---
name: wordpress-plugin-development
description: "Créer un plugin WordPress maison portant la logique métier : namespace PSR-4 via Composer, types de contenu, réglages, blocs, REST, tâches planifiées, sécurité (nonces, capabilities, wp_unslash, validation, échappement tardif, requêtes préparées). / Build a custom WordPress plugin carrying the business logic: PSR-4 namespace via Composer, post types, settings, blocks, REST, scheduled tasks, security (nonces, capabilities, wp_unslash, validation, late escaping, prepared queries)."
---

# Développement de plugin WordPress

## Objectif

Créer ou faire évoluer un plugin maison : l'endroit où vit toute la
logique métier d'un projet WordPress, indépendamment du thème, selon
la convention WordPress de la bibliothèque (`wordpress-convention`).
Un plugin par domaine fonctionnel cohérent ; s'il fait deux métiers
sans rapport, c'est deux plugins.

## Entrées

- Convention WordPress et convention PHP de la bibliothèque.
- Besoin métier : données, règles, écrans d'administration,
  affichages, intégrations ; plugins tiers présents et leurs hooks.
- Profil d'installation (Bedrock par défaut, classique en repli),
  versions épinglées à l'interview, niveau ASVS cible du projet.

## Instructions

### 1. Structure moderne : namespace + PSR-4 via Composer

```text
mon-plugin-metier/
├── mon-plugin-metier.php   # en-tête complet + amorçage uniquement
├── composer.json           # autoload PSR-4 du plugin (ou du projet)
├── src/                    # classes namespacées, une responsabilité par fichier
│   ├── PostTypes.php
│   ├── Settings.php
│   ├── RestController.php
│   └── Activator.php
├── blocks/                 # blocs maison : src/ → build/ (create-block)
├── assets/                 # CSS/JS admin et front si nécessaire
├── languages/              # .pot, traductions, .l10n.php si supporté
├── tests/                  # PHPUnit / Brain Monkey
├── uninstall.php           # nettoyage à la désinstallation
└── readme.txt              # si documentation interne ou publication
```

- En-tête complet : nom, description, version, auteur, text domain,
  `Requires at least`, `Requires PHP`, licence.
- Garde d'accès direct en tête de chaque fichier PHP hors classes
  autoloadées : `defined( 'ABSPATH' ) || exit;`
- **Namespace PHP dédié** (`MonProjet\MonPlugin\…`) et **autoload
  PSR-4 déclaré dans Composer** : pas de `require` en cascade, pas de
  classes `class-*.php` à l'ancienne dans du code neuf. Le fichier
  principal ne contient que constantes, hooks d'activation/
  désactivation et instanciation.
- Préfixe unique du projet sur tout ce qui reste global : hooks,
  options, constantes, types de contenu, slugs de blocs, tables.
- Sur un plugin existant en structure classique : génération **non
  destructive**, migration progressive validée, pas de réécriture
  silencieuse (`non-destructive-generation-policy`).

### 2. Standards de code : écarts WPCS / PSR-12 listés une fois

Dans le code WordPress, **WPCS prime** (vérifié par PHPCS avec le
`phpcs.xml.dist` du gabarit). Les écarts connus avec PSR-12 / la
convention PHP de la bibliothèque sont tranchés ici, pas par chaque
agent à chaque fichier :

| Sujet | Règle retenue dans le code WordPress |
|---|---|
| Nommage des fonctions/hooks/options | `snake_case` préfixé (WPCS), pas de camelCase |
| Nommage des classes/méthodes maison | `PascalCase` / camelCase PSR-4 dans `src/` ; les callbacks de hooks peuvent rester des méthodes nommées explicites |
| Fichiers de classes | PSR-4 (`src/PostTypes.php`), pas `class-post-types.php` en code neuf |
| Espaces dans les parenthèses | Style WPCS `fonction( $arg )` dans le code qui appelle le cœur ; cohérence interne au fichier |
| Indentation | Onglets (WPCS) dans les fichiers WordPress ; ne pas mélanger dans un même fichier |
| Accolades / structures | Style WPCS pour les templates et callbacks ; PSR-12 toléré dans `src/` pur si PHPCS du projet l'autorise explicitement |
| Comparaisons | Strictes (`===`) dès que les types sont connus ; Yoda conditions WPCS non imposées au code maison typé |
| Texte / i18n | Fonctions de traduction WPCS obligatoires, text domain constant |

Tout écart supplémentaire est ajouté à cette table (dans le projet,
`docs/decisions.md`) plutôt qu'improvisé. PHPCS en CI fait foi :
si la CI et ce tableau se contredisent, on corrige l'un des deux,
on ne désactive pas le contrôle en silence.

### 3. Hooks : le mécanisme d'extension

- `add_action()` / `add_filter()`, callbacks nommées, priorités
  explicites quand l'ordre compte ; pas de fermetures anonymes pour
  ce qui doit pouvoir être retiré par `remove_action()`.
- Hook le plus tardif qui convienne (`init` pour les types de
  contenu, `rest_api_init` pour les routes, `admin_init` pour les
  réglages).
- Hooks maison exposés (`do_action( 'monprojet_…' )`,
  `apply_filters( 'monprojet_…' )`) aux points d'extension plausibles.
- Ne jamais retirer un hook du cœur ou d'un tiers sans raison écrite
  et test de non-régression.

### 4. Types de contenu, taxonomies, meta

- `register_post_type()` / `register_taxonomy()` sur `init`, slugs
  préfixés et courts (20 caractères max pour un type de contenu).
- Déclarer explicitement : `public`, `show_in_rest` (éditeur de
  blocs), `supports`, `capability_type` et capabilities dédiées si
  les rôles doivent être fins, `rewrite` et ses slugs.
- Meta : `register_post_meta()` avec `show_in_rest`,
  `sanitize_callback` et `auth_callback` ; jamais de meta lue/écrite
  sans assainissement ni contrôle d'autorisation.
- `flush_rewrite_rules()` à l'activation uniquement, jamais à chaque
  requête. Cycle de vie pensé : désactiver le plugin rend les
  contenus invisibles, ne les détruit pas.

### 5. Réglages et écrans d'administration

- Settings API (`register_setting`, sections, champs) avec
  `sanitize_callback` strict : listes blanches, types vérifiés,
  valeurs par défaut saines et **fermées** en cas de doute.
- Une option tableau préfixée plutôt qu'une multitude d'options
  éparses ; attention à l'**autoload** : une option volumineuse ou
  rarement lue passe en `autoload = no`.
- Écrans : capability explicite (`manage_options` par défaut, plus
  fine si le métier l'exige), labels et aide en langage clair,
  messages de succès/erreur. Pas de réglage qui duplique le cœur.

### 6. Blocs Gutenberg

- `block.json` source de vérité, `apiVersion: 3`, enregistrement par
  `register_block_type()` sur le dossier du bloc ; bloc dynamique
  rendu côté serveur (`render.php` / `render_callback`) quand les
  données sont vivantes.
- Scaffolding `@wordpress/create-block`, `src/` → `build/` via
  `@wordpress/scripts`, **un seul choix** documenté (build versionné
  ou généré au déploiement). **Dépréciations** déclarées dès qu'un
  attribut ou un markup change.
- Attributs typés, validés et assainis côté serveur avant usage ;
  échappement tardif à l'affichage. **Interactivity API** pour
  l'interactivité front déclarative plutôt qu'un framework embarqué.
- Le bloc fonctionne dans l'éditeur comme en front, est accessible au
  clavier, dégrade proprement si ses données disparaissent.

### 7. REST API, AJAX, intégrations

- Routes sous namespace versionné (`monprojet/v1/…`) sur
  `rest_api_init` ; **`permission_callback` explicite sur chaque
  route**, jamais `__return_true` sur des données non publiques ;
  vérifier la capability, pas seulement la connexion.
- Arguments déclarés avec `validate_callback` **et**
  `sanitize_callback` ; erreurs `WP_Error` avec statut HTTP explicite.
- AJAX (`admin-ajax.php`) seulement si REST ne convient pas ; mêmes
  exigences : nonce + capability.
- Intégrations externes : secrets en variables d'environnement,
  délais bornés, erreurs journalisées sans secrets, validation des
  réponses reçues (ne jamais faire confiance à un payload tiers),
  cache quand c'est permis. **Application Passwords** pour les accès
  API non interactifs d'un compte, révocables, jamais le mot de passe
  principal partagé.

### 8. Sécurité — non négociable

- **Nonces** sur tout formulaire et toute action qui modifie des
  données. Un nonce prouve l'intention, pas l'autorisation.
- **Capabilities** avant chaque action sensible, y compris
  **meta-capabilities** quand l'autorisation dépend de l'objet
  (`current_user_can( 'edit_post', $post_id )`).
- **Entrées** : `wp_unslash()` d'abord sur toute superglobale, puis
  **valider** (format, liste blanche, plage — rejeter si non conforme)
  et **assainir** (`sanitize_text_field()`, `sanitize_email()`,
  `absint()`). Valider ≠ assainir ; les deux selon le champ.
- **Sorties** : échappement **tardif**, au moment de l'affichage,
  selon le contexte (`esc_html`, `esc_attr`, `esc_url`,
  `wp_kses_post`), y compris pour les données de la base.
- **SQL** : `$wpdb->prepare()` systématique, placeholders `%d/%f/%s`
  et **`%i` pour les identifiants** si la version épinglée le
  supporte ; aucune interpolation. API du cœur d'abord.
- **Fichiers et redirections** : uploads validés par le cœur, jamais
  d'exécution depuis un contenu téléversé ; `wp_safe_redirect()` et
  validation de toute URL de retour fournie par l'utilisateur.
- Aucun secret dans le code ni le dépôt ; journaux sans secrets ni
  données personnelles superflues. **Plugin Check** passé avant
  livraison / en CI.

### 9. Comptes touchés par le plugin

Si le plugin crée ou gère des comptes : **login = adresse e-mail
unique** (`authentication-convention`), inscription légère, champs
selon l'application ; champ **genre optionnel** seulement si la
finalité le justifie, valeurs **femme / homme / non-binaire / autre /
je préfère ne pas répondre**. Les e-mails envoyés par le plugin
portent le **mémo anti-phishing** du champ User selon la convention
dédiée (référencée, non redéfinie ici).

### 10. Activation, désactivation, désinstallation

- Activation idempotente : tables maison (`dbDelta()` + version de
  schéma en option), valeurs par défaut, rôles/capabilities,
  permalinks régénérés. Réactiver ne casse ni ne duplique rien.
- Désactivation : nettoyage léger (tâches planifiées retirées), les
  données restent.
- Désinstallation (`uninstall.php`, garde `WP_UNINSTALL_PLUGIN`) :
  suppression des options, tables et meta selon la politique écrite
  du projet — et seulement là. Suppression irréversible = validation
  humaine (`human-in-the-loop-policy`).
- Migrations versionnées, exécutées une fois, journalisées, testées
  sur une copie de données réelles.

### 11. Tâches planifiées et performance

- WP-Cron pour le récurrent non critique ; en production
  `DISABLE_WP_CRON=true` + cron système appelant WP-CLI (voir
  convention §12). Tâches critiques jamais dépendantes des visites.
- Pas de requête coûteuse à chaque chargement : cache objet
  persistant, transients expirés, précalcul planifié, options
  autoloadées surveillées. Assets mis en file uniquement sur les
  écrans/pages concernés.

### 12. Internationalisation et tests

- Text domain unique, chaînes traduisibles partout, `.pot` par
  `wp i18n make-pot`, `.l10n.php` si supporté.
- **PHPUnit + suite WordPress** pour l'intégration (hooks, REST,
  capabilities, meta) ; **Brain Monkey** pour l'unitaire pur ;
  **Playwright** pour les parcours critiques traversant le plugin ;
  PHPCS/WPCS et Plugin Check en CI.
- Tester les rôles : abonné, éditeur, administrateur voient et
  peuvent exactement ce qui est prévu — y compris les refus.

## Critères de fin

- Activation, désactivation et désinstallation propres sur une
  installation vierge (wp-env).
- Aucune fonctionnalité métier ne dépend du thème actif.
- Nonces, capabilities (dont meta), `wp_unslash`, validation,
  assainissement, échappement tardif et requêtes préparées vérifiés
  sur chaque point d'entrée.
- Documentation : rôle, réglages, hooks exposés, désinstallation et
  ses effets sur les données.

## Limites

Ni présentation (skill thème), ni exploitation courante (skill
sécurité et maintenance). Publier sur le répertoire WordPress.org est
hors périmètre : le plugin maison reste un livrable du projet, sauf
décision contraire écrite.
