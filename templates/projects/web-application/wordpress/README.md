# Gabarit de projet WordPress

Architecture de référence pour démarrer un projet WordPress selon la
convention WordPress de la bibliothèque (`wordpress-convention`) :
thème maison (block theme), plugin maison pour la logique métier,
configuration par environnement, cœur et médias hors du dépôt.

**Ce n'est pas un projet prêt à lancer.** C'est une arborescence et
une checklist à adapter : aucun WordPress n'est inclus, aucune
dépendance n'est installée, aucun secret réel ne figure ici — les
exemples de configuration contiennent uniquement des placeholders à
remplacer dans chaque environnement, hors du dépôt.

## Arborescence recommandée

```text
mon-projet-wordpress/
├── wp-content/
│   ├── themes/
│   │   └── mon-theme/               # block theme maison (versionné)
│   │       ├── style.css
│   │       ├── theme.json
│   │       ├── functions.php
│   │       ├── templates/
│   │       ├── parts/
│   │       ├── patterns/
│   │       ├── assets/
│   │       └── languages/
│   ├── plugins/
│   │   └── mon-plugin-metier/       # logique métier (versionnée)
│   │       ├── mon-plugin-metier.php
│   │       ├── includes/
│   │       ├── blocks/
│   │       ├── languages/
│   │       ├── tests/
│   │       └── uninstall.php
│   ├── mu-plugins/                  # must-use plugins éventuels (versionnés)
│   └── languages/                   # traductions maison (versionnées)
├── config/
│   ├── wp-config-local.php.example
│   ├── wp-config-staging.php.example
│   └── wp-config-production.php.example
├── docs/
│   ├── decisions.md                 # choix d'architecture et leurs raisons
│   ├── plugins.md                   # plugins tiers : rôle, version, justification
│   ├── deploiement.md               # procédure de déploiement et retour arrière
│   └── maintenance.md               # rythme, responsable, sauvegardes
├── .gitignore                       # gabarit de référence + exclusions WordPress
└── README.md
```

## Ce qui est versionné, ce qui ne l'est pas

Versionné : le thème maison, le plugin maison, les mu-plugins, les
traductions maison, les exemples de configuration, la documentation.

Hors Git, toujours :

- le cœur WordPress (`wp-admin/`, `wp-includes/`, fichiers racine du
  cœur) — installé par WP-CLI à la version épinglée dans
  `docs/decisions.md` ;
- `wp-config.php` réel de chaque environnement ;
- `wp-content/uploads/` — les médias se synchronisent entre
  environnements, ils ne se versionnent pas ;
- les thèmes et plugins tiers — listés et épinglés dans
  `docs/plugins.md` (ou par Composer si le projet l'a choisi) ;
- caches, journaux, sauvegardes, fichiers temporaires de mise à jour.

Le `.gitignore` part du gabarit de référence de la bibliothèque
(`gitignore-template`) ; y ajouter au minimum :

```gitignore
# Cœur WordPress (installé par WP-CLI, jamais versionné)
/wp-admin/
/wp-includes/
/index.php
/wp-*.php
!/wp-content/
xmlrpc.php
license.txt
readme.html

# Configuration réelle et secrets
/wp-config.php
.env

# Médias et données d'exécution
/wp-content/uploads/
/wp-content/cache/
/wp-content/upgrade/
/wp-content/debug.log

# Thèmes et plugins tiers (épinglés dans docs/plugins.md)
/wp-content/themes/*
!/wp-content/themes/mon-theme/
/wp-content/plugins/*
!/wp-content/plugins/mon-plugin-metier/
```

Adapter les noms `mon-theme` et `mon-plugin-metier` au projet.

## Configuration par environnement

Un `wp-config.php` par environnement, créé à partir de l'exemple
correspondant dans `config/`, jamais commité. Exemple de structure
(placeholders uniquement — aucune valeur réelle dans le dépôt) :

```php
<?php
// wp-config.php — environnement : LOCAL (exemple, à adapter hors dépôt)

define( 'DB_NAME', 'NOM_DE_LA_BASE' );
define( 'DB_USER', 'UTILISATEUR_BASE' );
define( 'DB_PASSWORD', 'MOT_DE_PASSE_A_REMPLACER' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );

$table_prefix = 'wp_';

// Clés et salts : générer des valeurs uniques par environnement
// (https://api.wordpress.org/secret-key/1.1/salt/) — jamais celles-ci.
define( 'AUTH_KEY',         'A_REMPLACER' );
define( 'SECURE_AUTH_KEY',  'A_REMPLACER' );
define( 'LOGGED_IN_KEY',    'A_REMPLACER' );
define( 'NONCE_KEY',        'A_REMPLACER' );
define( 'AUTH_SALT',        'A_REMPLACER' );
define( 'SECURE_AUTH_SALT', 'A_REMPLACER' );
define( 'LOGGED_IN_SALT',   'A_REMPLACER' );
define( 'NONCE_SALT',       'A_REMPLACER' );

define( 'WP_ENVIRONMENT_TYPE', 'local' ); // local | staging | production
define( 'WP_DEBUG', true );              // true en local uniquement
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
define( 'DISALLOW_FILE_EDIT', true );

// Secrets des intégrations externes : constantes d'environnement,
// jamais dans le dépôt.
define( 'MONPROJET_API_KEY', 'A_REMPLACER' );

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}
require_once ABSPATH . 'wp-settings.php';
```

Différences par environnement :

| Constante | Local | Préproduction | Production |
|---|---|---|---|
| `WP_ENVIRONMENT_TYPE` | `local` | `staging` | `production` |
| `WP_DEBUG` | `true` | `false` | `false` |
| `WP_DEBUG_DISPLAY` | `false` | `false` | `false` |
| `DISALLOW_FILE_EDIT` | `true` | `true` | `true` |
| Clés et salts | propres | propres | propres |
| Identifiants base | propres | propres | propres |

## Commandes WP-CLI de base

```bash
# Installer le cœur à la version épinglée
wp core download --version=X.Y.Z --locale=fr_FR

# Installer le site (compte admin nominatif, login = e-mail unique)
wp core install --url="https://exemple.test" --title="Mon site" \
  --admin_user="prenom.nom@exemple.fr" --admin_email="prenom.nom@exemple.fr" \
  --admin_password="A_DEFINIR_HORS_DEPOT"

# Réglages de base
wp option update timezone_string "Europe/Paris"
wp rewrite structure "/%postname%/" --hard

# Activer thème et plugin maison
wp theme activate mon-theme
wp plugin activate mon-plugin-metier

# Installer les plugins tiers épinglés (voir docs/plugins.md)
wp plugin install nom-du-plugin --version=X.Y.Z --activate

# Inventaire et mises à jour
wp core version
wp plugin list
wp theme list
wp core update
wp plugin update --all --dry-run   # d'abord regarder, ensuite appliquer

# Base de données : export, import, remplacement d'URLs
wp db export sauvegarde.sql
wp db import sauvegarde.sql
wp search-replace "https://ancien.exemple" "https://nouveau.exemple" --dry-run
wp search-replace "https://ancien.exemple" "https://nouveau.exemple"

# Caches et tâches planifiées
wp cache flush
wp cron event list
```

## Checklist de démarrage

Cadrage et décisions :

- [ ] Besoin cadré ; WordPress confirmé comme bon choix (voir la
      convention, « quand éviter WordPress »)
- [ ] Décisions consignées dans `docs/decisions.md` : thème, plugin
      maison, plugins tiers, hébergement, versions épinglées,
      multilingue ou non, WP-CLI seul ou Composer

Dépôt et environnements :

- [ ] Dépôt créé depuis cette arborescence, `.gitignore` de
      référence installé et complété
- [ ] Environnements local et préproduction fonctionnels ;
      production préparée
- [ ] `wp-config.php` de chaque environnement créé hors dépôt,
      secrets propres à chaque environnement
- [ ] Sauvegardes automatiques en place et première restauration
      testée

Site :

- [ ] WordPress installé à la version épinglée, base `utf8mb4`,
      permalinks lisibles, langue et fuseau horaire réglés
- [ ] Thème maison activé (block theme, `theme.json`), templates
      principaux présents
- [ ] Plugin maison activé, activation/désinstallation propres
      vérifiées
- [ ] Plugins tiers minimaux, justifiés et épinglés dans
      `docs/plugins.md` ; thèmes et plugins inactifs supprimés
- [ ] Comptes nominatifs, login = adresse e-mail unique, rôles au
      moindre privilège, 2FA pour les administrateurs
- [ ] Mémo anti-phishing adapté au site et remis aux utilisateurs
- [ ] HTTPS actif, `DISALLOW_FILE_EDIT`, permissions fichiers
      minimales, exécution PHP désactivée dans `uploads/`

Vérifications avant production :

- [ ] Templates testés (mobile, tablette, desktop), clavier,
      contrastes, cas limites de contenu
- [ ] Parcours critiques testés de bout en bout, par rôle
- [ ] Performance de base mesurée, cache configuré
- [ ] Procédure de déploiement écrite dans `docs/deploiement.md`,
      retour arrière possible
- [ ] Rythme de maintenance et responsable nommés dans
      `docs/maintenance.md`
- [ ] Validation humaine de la mise en production obtenue

## Ressources liées

- `wordpress-convention` — la convention complète
- `wordpress-theme-development-skill` — créer le thème
- `wordpress-plugin-development-skill` — créer le plugin maison
- `wordpress-security-maintenance-skill` — exploiter dans la durée
- `wordpress-builder-agent` — l'agent qui initialise et fait évoluer
- `gitignore-template`, `secrets-hygiene-policy`,
  `human-in-the-loop-policy`, `authentication-convention`,
  `anti-phishing-memo-template`
