---
name: wordpress-plugin-development
description: créer un plugin WordPress maison portant la logique métier d'un projet. utiliser pour les types de contenu et taxonomies, réglages, blocs Gutenberg, endpoints REST, tâches planifiées et intégrations, avec les exigences de sécurité WordPress.
---

# Développement de plugin WordPress

## Objectif

Créer ou faire évoluer un plugin maison : l'endroit où vit toute la
logique métier d'un projet WordPress, indépendamment du thème, en
respectant la convention WordPress de la bibliothèque
(`wordpress-convention`).

Un plugin par domaine fonctionnel cohérent. Si le plugin fait deux
métiers sans rapport, c'est deux plugins.

## Entrées

Selon leur disponibilité :

- la convention WordPress et la convention PHP de la bibliothèque ;
- le besoin métier : données, règles, écrans d'administration,
  affichages, intégrations ;
- les plugins tiers déjà présents et leurs hooks d'extension ;
- les exigences de sécurité, de performance et d'internationalisation.

## Instructions

### 1. Structure du plugin

```text
mon-plugin-metier/
├── mon-plugin-metier.php   # en-tête du plugin + amorçage
├── includes/               # classes du domaine (une responsabilité par fichier)
│   ├── class-post-types.php
│   ├── class-settings.php
│   ├── class-rest-controller.php
│   └── class-activator.php
├── blocks/                 # blocs Gutenberg maison (un dossier par bloc)
├── assets/                 # CSS/JS d'administration et de front, si nécessaire
├── languages/              # .pot et traductions
├── tests/
├── uninstall.php           # nettoyage à la désinstallation
└── readme.txt              # si publication ou documentation interne
```

- En-tête complet dans le fichier principal : nom, description,
  version, auteur, text domain, versions minimales de WordPress et
  PHP (`Requires at least`, `Requires PHP`).
- Garde d'accès direct en tête de chaque fichier PHP :
  `defined( 'ABSPATH' ) || exit;`
- Préfixe unique du projet sur tout ce qui est global : fonctions,
  classes (ou namespace PHP dédié), hooks, options, constantes,
  types de contenu, slugs de blocs.
- Chargement par autoload (Composer ou autoloader maison simple) ;
  pas de `require` en cascade non maîtrisé.
- Le fichier principal ne contient que l'amorçage : constantes,
  enregistrement des hooks d'activation/désactivation, instanciation.

### 2. Hooks : le mécanisme d'extension

- Tout passe par `add_action()` / `add_filter()` avec des callbacks
  nommées et des priorités explicites quand l'ordre compte.
- Choisir le hook le plus tardif qui convienne (`init` pour les
  types de contenu, `rest_api_init` pour les routes,
  `admin_init` pour les réglages) : ni trop tôt, ni à chaque requête
  ce qui peut être fait une fois.
- Exposer des hooks maison (`do_action( 'monprojet_…' )`,
  `apply_filters( 'monprojet_…' )`) aux points d'extension plausibles :
  le prochain développeur étendra sans forker.
- Ne jamais retirer un hook du cœur ou d'un tiers sans raison écrite
  et test de non-régression.

### 3. Types de contenu et taxonomies

- `register_post_type()` / `register_taxonomy()` sur `init`, slugs
  préfixés et courts (20 caractères maximum pour un type de contenu).
- Déclarer explicitement : `public`, `show_in_rest` (indispensable
  pour l'éditeur de blocs), `supports`, `capability_type` et
  capabilities dédiées si les rôles doivent être fins, `rewrite`
  et ses slugs traduisibles.
- Métadonnées : `register_post_meta()` avec `show_in_rest`,
  `sanitize_callback` et `auth_callback` ; jamais de meta lue/écrite
  sans assainissement.
- Après tout changement de règles de réécriture : régénérer les
  permalinks (`flush_rewrite_rules()` à l'activation uniquement,
  jamais à chaque requête).
- Penser le cycle de vie : que deviennent les contenus si le plugin
  est désactivé ? Ils doivent rester en base, invisibles mais pas
  détruits ; la destruction relève de la désinstallation, pas de la
  désactivation.

### 4. Réglages et écrans d'administration

- Réglages via la Settings API (`register_setting`, sections,
  champs) avec `sanitize_callback` strict : listes blanches pour les
  choix, types vérifiés, valeurs par défaut saines.
- Une seule option tableau préfixée plutôt qu'une multitude
  d'options éparses, sauf besoin contraire documenté.
- Écrans d'administration : capability requise explicite
  (`manage_options` par défaut, plus fine si le métier l'exige),
  labels et aide en langage clair, messages de succès/erreur.
- Pas de réglage qui duplique ce que le cœur ou un plugin présent
  fait déjà.

### 5. Blocs Gutenberg

- Blocs dynamiques ou statiques selon le besoin ; un bloc qui
  affiche des données vivantes est rendu côté serveur
  (`render_callback` ou `render.php` avec `block.json`).
- `block.json` comme source de vérité du bloc (attributs, supports,
  assets) ; enregistrement par `register_block_type()` sur le
  dossier du bloc.
- Attributs typés et assainis côté serveur avant tout usage ;
  l'échappement à l'affichage suit les mêmes règles que le reste.
- Le bloc fonctionne dans l'éditeur comme en front, est accessible
  au clavier, et dégrade proprement si ses données disparaissent.
- Build JS (si nécessaire) reproductible et documenté ; les fichiers
  compilés livrés sont ceux du dépôt ou générés au déploiement, pas
  un mélange des deux.

### 6. REST API et AJAX

- Routes maison sous un namespace versionné
  (`monprojet/v1/…`), enregistrées sur `rest_api_init`.
- Chaque route déclare son `permission_callback` : jamais
  `__return_true` sur une route qui expose ou modifie des données
  non publiques. Vérifier la capability de l'utilisateur courant,
  pas seulement qu'il est connecté.
- Arguments déclarés avec `validate_callback` et
  `sanitize_callback` ; réponses structurées, codes d'erreur
  explicites (`WP_Error` avec statut HTTP).
- AJAX d'administration (`admin-ajax.php`) seulement si la REST API
  ne convient pas ; mêmes exigences : nonce + capability.
- Toute intégration externe (API tierce) : clés hors dépôt
  (constantes d'environnement), délais d'attente bornés, erreurs
  journalisées sans secrets, cache des réponses quand c'est permis.

### 7. Sécurité — non négociable

- **Nonces** sur tout formulaire et toute action qui modifie des
  données (`wp_nonce_field` / `check_admin_referer`, ou nonce REST
  `X-WP-Nonce` côté JS connecté).
- **Capabilities** vérifiées avant chaque action sensible :
  `current_user_can( '…' )` avec la capability la plus précise.
  Être connecté ne suffit jamais.
- **Assainissement à l'entrée** : `sanitize_text_field()`,
  `sanitize_email()`, `absint()`, listes blanches ; ne jamais faire
  confiance à `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE`.
- **Échappement à la sortie** : `esc_html()`, `esc_attr()`,
  `esc_url()`, `wp_kses_post()` selon le contexte, y compris pour
  les données « de confiance » venant de la base.
- **SQL** : `$wpdb->prepare()` pour toute requête directe, sans
  exception ; préférer les API du cœur (`WP_Query`, meta, options)
  quand elles suffisent.
- **Fichiers** : uploads validés (type, taille) par les mécanismes du
  cœur ; jamais d'exécution de code depuis un contenu téléversé ou
  saisi.
- **Redirections** : `wp_safe_redirect()` pour les destinations
  internes ; valider toute URL de retour fournie par l'utilisateur.
- Aucun secret dans le code ni dans le dépôt
  (`secrets-hygiene-policy`) ; les journaux ne contiennent ni
  secrets ni données personnelles superflues.

### 8. Activation, désactivation, désinstallation

- Activation (`register_activation_hook`) : création des tables
  maison (`dbDelta()` + version de schéma en option), valeurs par
  défaut, rôles/capabilities, régénération des permalinks.
  Idempotente : réactiver ne casse ni ne duplique rien.
- Désactivation : nettoyage léger seulement (tâches planifiées
  retirées) ; les données restent.
- Désinstallation (`uninstall.php`, garde `WP_UNINSTALL_PLUGIN`) :
  suppression des options, tables et métadonnées du plugin, selon la
  politique documentée du projet — et seulement là. Une suppression
  de données irréversible demande validation humaine
  (`human-in-the-loop-policy`).
- Migrations de schéma ou de données : versionnées, exécutées une
  fois, journalisées, testées sur une copie de données réelles.

### 9. Tâches planifiées et performance

- WP-Cron pour les tâches récurrentes, avec conscience de ses limites
  (déclenché par les visites) ; pour les tâches critiques, cron
  système appelant WP-CLI, documenté.
- Pas de requête coûteuse à chaque chargement de page : cache objet,
  transients avec expiration, précalcul par tâche planifiée.
- Assets mis en file uniquement sur les écrans et pages concernés.

### 10. Internationalisation et tests

- Text domain unique, chaînes traduisibles partout, `.pot` régénéré
  avant livraison.
- Tests : unitaires pour la logique pure, tests d'intégration sur
  une installation WordPress de test pour les hooks, routes REST et
  capabilities ; au minimum, une checklist de vérification manuelle
  rejouée à chaque livraison.
- Standards de code WordPress vérifiés par PHPCS ; analyse statique
  si le projet l'a adoptée.
- Tester les rôles : ce qu'un abonné, un éditeur et un administrateur
  voient et peuvent faire doit correspondre exactement à l'intention.

## Critères de fin

- Le plugin s'active, se désactive et se désinstalle proprement sur
  une installation vierge.
- Aucune fonctionnalité métier ne dépend du thème actif.
- Nonces, capabilities, assainissement, échappement et requêtes
  préparées vérifiés sur chaque point d'entrée.
- Documentation : rôle du plugin, réglages, hooks exposés, procédure
  de désinstallation et ses effets sur les données.

## Limites

Ce skill ne traite ni de la présentation (skill thème), ni de
l'exploitation courante du site (skill sécurité et maintenance).
Publier un plugin sur le répertoire officiel WordPress.org est hors
périmètre : le plugin maison reste un livrable du projet.
