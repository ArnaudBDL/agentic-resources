# WordPress

Convention de développement et d'exploitation d'un projet WordPress :
choix de la stack, architecture, structure du dépôt, configuration,
standards de code, performance, déploiement et maintenance.

Elle décline pour WordPress la convention PHP de la bibliothèque
(`php-convention`) : là où les deux se contredisent, les standards
WordPress priment dans le code WordPress, et l'écart est documenté.
La convention gitignore (`gitignore-convention`) et le gabarit
`.gitignore` de référence (`gitignore-template`) s'appliquent tels
quels, complétés par les exclusions propres à WordPress ci-dessous.

## Quand choisir WordPress, quand l'éviter

WordPress est un CMS : il sert des contenus éditoriaux et des sites
dont l'administration doit être autonome pour des non-développeurs.

Choisir WordPress quand :

- le besoin principal est publier et administrer du contenu
  (pages, articles, médias, formulaires simples) sans développeur ;
- le délai et le budget imposent de partir d'un socle existant :
  administration, rôles, médias, SEO de base, écosystème de plugins ;
- l'hébergement disponible est un hébergement PHP/MySQL classique,
  éventuellement mutualisé ;
- le client ou l'équipe connaît déjà WordPress et sait l'administrer.

Éviter WordPress quand :

- le cœur du produit est une application métier (règles complexes,
  workflows, calculs, API publique riche) : un framework applicatif
  (Symfony, Node.js…) donne une architecture plus saine ;
- les performances ou la charge exigent un contrôle fin de chaque
  requête et de chaque rendu ;
- le modèle de données est fortement relationnel et contraint :
  les tables WordPress (`wp_posts`, `wp_postmeta`) ne remplacent pas
  un schéma métier normalisé ;
- personne ne peut assurer la maintenance : un WordPress non mis à
  jour est une cible. Sans responsable de maintenance identifié,
  préférer un site statique ou un service hébergé.

La décision, ses raisons et ses alternatives écartées sont consignées
dans la documentation du projet avant l'installation.

## Principes d'architecture

Trois couches, jamais mélangées :

1. **Le cœur WordPress** (`wp-admin/`, `wp-includes/`, fichiers
   racine) : **jamais modifié**, jamais versionné comme code maison.
   Toute modification du cœur est perdue à la première mise à jour
   et rend le site impossible à maintenir.
2. **Le thème** : présentation uniquement. Un thème ne contient ni
   logique métier, ni types de contenu, ni règles de sécurité :
   changer de thème ne doit rien casser d'autre que l'apparence.
3. **Le plugin maison** : toute la logique métier du projet
   (types de contenu personnalisés, taxonomies, réglages, blocs,
   endpoints REST, tâches planifiées, intégrations). Un plugin par
   domaine fonctionnel cohérent plutôt qu'un plugin fourre-tout.

Règles qui en découlent :

- Ne jamais éditer un thème ou un plugin tiers : étendre par un
  thème enfant, un plugin maison, ou les hooks prévus.
- Préférer un **block theme** (thème en blocs, `theme.json`) pour un
  nouveau projet : c'est la direction du cœur, l'édition complète du
  site (Full Site Editing) et les patterns en dépendent.
- Un thème classique avec thème enfant reste acceptable pour
  reprendre un existant ; ne pas mélanger les deux approches.
- Chaque plugin tiers installé est une dépendance assumée : noter
  pourquoi il est là, qui le maintient, et ce qui le remplacerait.
  Moins de plugins, mieux maintenus, vaut mieux qu'un empilement.
- Les fonctionnalités critiques ne reposent pas sur un plugin tiers
  abandonné ou sans mise à jour récente.

## Structure du projet et du dépôt

Le dépôt versionne ce que l'équipe écrit, pas ce que WordPress
installe :

```text
projet/
├── wp-content/
│   ├── themes/
│   │   └── mon-theme/          # thème maison (versionné)
│   ├── plugins/
│   │   └── mon-plugin-metier/  # plugin maison (versionné)
│   ├── mu-plugins/             # must-use plugins éventuels (versionnés)
│   └── languages/              # traductions maison (versionnées)
├── config/
│   ├── wp-config-local.php.example
│   ├── wp-config-staging.php.example
│   └── wp-config-production.php.example
├── docs/
├── .gitignore                  # gabarit de référence + exclusions WP
└── README.md
```

Hors Git, toujours :

- le cœur WordPress (`wp-admin/`, `wp-includes/`, fichiers racine
  du cœur) : installé par WP-CLI ou par l'hébergeur, à la version
  épinglée dans la documentation ;
- `wp-config.php` réel et tout fichier contenant des secrets ;
- `wp-content/uploads/` : les médias vivent sur les environnements,
  synchronisés par les outils de déploiement, pas par Git ;
- les thèmes et plugins tiers installés depuis le répertoire
  officiel : leur liste et leurs versions sont documentées (ou
  épinglées par Composer si le projet l'utilise), pas leur code ;
- caches, journaux, sauvegardes, fichiers de mise à jour temporaires.

Composer est optionnel : utile pour épingler cœur, plugins et
dépendances PHP (installation type Bedrock ou équivalent), il ajoute
une couche à maîtriser. Le décider au démarrage, pas en cours de
route ; documenter le choix.

## Environnements et configuration

- Au minimum : **local**, **préproduction** (staging) et
  **production**. Aucune modification de code ou de réglage
  directement en production sans passage en préproduction, sauf
  urgence documentée.
- Un `wp-config.php` par environnement, généré depuis les exemples
  versionnés dans `config/` avec des placeholders. Les valeurs
  réelles (identifiants base de données, clés et salts, secrets
  d'API) ne sont **jamais** dans le dépôt : politique
  `secrets-hygiene-policy` de la bibliothèque.
- Les constantes d'environnement (`WP_ENVIRONMENT_TYPE`,
  `WP_DEBUG`, `WP_DEBUG_LOG`, `DISALLOW_FILE_EDIT`, préfixe de
  tables…) sont définies dans le `wp-config.php` de l'environnement,
  pas dans le code du thème ou du plugin.
- `WP_DEBUG` actif en local uniquement ; jamais d'affichage
  d'erreurs PHP en production, journalisation à la place.
- `DISALLOW_FILE_EDIT` activé partout : l'éditeur de fichiers de
  l'administration est une porte d'entrée, pas un outil.
- Les clés et salts sont propres à chaque environnement et régénérés
  en cas de doute (invalide toutes les sessions).

## Base de données

- MySQL ou MariaDB, version supportée par la version de WordPress
  épinglée ; jeu de caractères `utf8mb4`.
- Le schéma WordPress n'est pas modifié à la main. Les données
  métier passent par les types de contenu, taxonomies, options et
  métadonnées, ou par des tables maison créées par le plugin maison
  quand le volume ou les requêtes l'exigent.
- Tables maison : création et évolution par `dbDelta()` avec un
  numéro de version de schéma stocké en option, migration exécutée
  à l'activation et vérifiée au chargement. Jamais de `ALTER TABLE`
  manuel sur un environnement.
- Toute requête SQL directe passe par `$wpdb->prepare()` : aucun
  paramètre interpolé dans une chaîne SQL.
- Les changements de contenu et de réglages entre environnements ne
  sont pas des migrations automatiques : ils sont documentés
  (checklist de déploiement) ou scriptés en WP-CLI idempotent.

## Hooks, standards de code et qualité

- L'extension se fait par les **actions et filtres** du cœur et des
  plugins : `add_action()`, `add_filter()`, priorités explicites,
  callbacks nommées (pas de fermetures anonymes pour ce qui doit
  pouvoir être retiré par `remove_action()`).
- Préfixe unique et court pour tout ce qui est maison : fonctions,
  classes, hooks, options, types de contenu, constantes
  (ex. `monprojet_…`). Aucun nom générique dans l'espace global.
- Standards de code WordPress (WordPress Coding Standards, vérifiés
  par PHPCS avec le standard `WordPress`) dans le code WordPress ;
  la convention PHP de la bibliothèque s'applique au reste
  (structure, nommage des classes maison, tests).
- Échappement systématique à l'affichage (`esc_html()`, `esc_attr()`,
  `esc_url()`, `wp_kses_post()`), assainissement à l'entrée
  (`sanitize_text_field()`, `absint()`, listes blanches…), jamais
  l'inverse.
- Nonces et vérification des capabilities sur toute action qui
  modifie des données ou expose un réglage ; voir le skill
  développement de plugin.
- Pas de code mort, pas de `var_dump` en production, pas de
  désactivation globale d'un mécanisme du cœur sans raison écrite.

## Internationalisation

- Tout texte affiché passe par les fonctions de traduction
  (`__()`, `_e()`, `esc_html__()`…) avec le text domain du thème ou
  du plugin, même si le site n'a qu'une langue au départ.
- Fichiers `.pot` régénérés à chaque livraison ; traductions
  `.po`/`.mo` versionnées pour le code maison.
- Dates, nombres et devises formatés par les fonctions WordPress
  (`date_i18n()`, `number_format_i18n()`), jamais codés en dur.
- Si le site est multilingue, le choix de l'outil (multisite,
  plugin de traduction) est une décision d'architecture prise au
  démarrage : elle conditionne URLs, menus et médias.

## Accessibilité

- Le thème vise WCAG 2.2 AA : structure sémantique (titres hiérarchisés,
  landmarks), navigation clavier complète, focus visible, contrastes
  suffisants, textes alternatifs sur les images porteuses de sens.
- Les blocs et patterns maison sont testés au clavier et avec un
  lecteur d'écran avant livraison.
- L'administration elle-même est partiellement accessible ; ne pas
  dégrader ce qui existe par des écrans de réglages maison confus :
  labels explicites, aide contextuelle, messages d'erreur clairs.

## Performance

- Cache de page et cache objet selon l'hébergement ; le choix est
  documenté et ses règles d'exclusion (utilisateurs connectés,
  paniers, formulaires) sont testées.
- Images : tailles générées adaptées aux usages réels, formats
  modernes (WebP/AVIF quand l'hébergement le permet), chargement
  différé hors zone visible, dimensions déclarées pour éviter les
  décalages de mise en page.
- Requêtes : pas de `WP_Query` sans limite, pas de requête dans une
  boucle d'affichage, transients ou cache objet pour les calculs
  coûteux, `posts_per_page` toujours explicite.
- Assets : CSS/JS du thème et des plugins mis en file proprement
  (`wp_enqueue_*`), minifiés en production, chargés uniquement sur
  les pages qui en ont besoin ; désactiver les assets des plugins
  tiers là où ils sont inutiles plutôt que les subir partout.
- Mesurer avant d'optimiser : temps de réponse serveur, requêtes
  lentes, poids de page ; consigner les mesures de référence.

## SEO de base

- URLs lisibles (permalinks « nom de l'article » ou structure
  équivalente), une seule URL canonique par contenu.
- Titres et méta-descriptions maîtrisés, données structurées quand
  elles apportent quelque chose, sitemap XML actif et déclaré.
- Redirections 301 pour toute URL changée, jamais de 404 silencieuse
  sur une ancienne page indexée.
- Le SEO avancé relève d'un plugin dédié choisi et documenté ; ne
  pas empiler deux plugins SEO.

## Mises à jour et compatibilité

- Versions épinglées et documentées : WordPress, PHP, MySQL/MariaDB,
  thème et plugins. La compatibilité PHP du code maison est testée
  avant chaque montée de version PHP de l'hébergement.
- Mises à jour de sécurité du cœur : automatiques ou appliquées
  sous 48 h. Mises à jour majeures et plugins : testées en
  préproduction d'abord, sauvegarde avant, fenêtre choisie.
- Un plugin ou thème sans mise à jour depuis plus d'un an, ou
  incompatible avec la version courante, est un risque à traiter :
  remplacer, forker en plugin maison, ou assumer par écrit.
- Le journal des mises à jour (quoi, quand, par qui, résultat) est
  tenu dans la documentation du projet.

## Déploiement et synchronisation

- **WP-CLI** est l'outil de référence pour installer, mettre à
  jour, exporter/importer et automatiser : scripts idempotents,
  jamais de clics non reproductibles pour ce qui peut être scripté.
- Le code (thème, plugin maison) se déploie depuis Git vers
  l'environnement cible ; la base et les médias se synchronisent
  dans l'autre sens selon le besoin (production → préproduction
  pour tester sur données réelles, jamais l'inverse sans procédure).
- Toute synchronisation de base inclut le remplacement d'URLs
  (`wp search-replace`, en tenant compte des données sérialisées)
  et la régénération des permalinks.
- Procédure de déploiement écrite et répétable : sauvegarde,
  déploiement du code, migrations éventuelles, vidage des caches,
  vérifications (page d'accueil, connexion, formulaire critique),
  retour arrière possible.

## Sauvegarde et restauration

- Sauvegardes automatiques de la base **et** des médias, hors de
  l'hébergement de production, rétention définie (quotidiennes et
  hebdomadaires au minimum pour un site actif).
- Une sauvegarde non testée n'existe pas : restauration complète
  testée sur un environnement vierge au moins une fois par trimestre,
  procédure et durée consignées.
- Avant toute mise à jour majeure, migration ou déploiement risqué :
  sauvegarde manuelle immédiate, vérifiée.

## Articulation avec la bibliothèque

- `php-convention` : socle PHP, décliné ici par les standards
  WordPress.
- `gitignore-convention` et `gitignore-template` : exclusions du
  dépôt, complétées ci-dessus.
- `authentication-convention` : le login est l'adresse e-mail unique ;
  voir le skill sécurité et maintenance pour l'application WordPress.
- `secrets-hygiene-policy` : secrets hors dépôt, rotation.
- `human-in-the-loop-policy` : validation humaine avant déploiement
  en production et avant toute action destructive sur les données.
