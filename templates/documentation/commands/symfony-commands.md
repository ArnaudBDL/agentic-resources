# Commandes Symfony — aide-mémoire

> **Mode d'emploi** (à supprimer dans le fichier produit) : copier ce
> fichier dans `docs/commands/symfony.md` du projet, ne garder que les
> commandes réellement utilisées, adapter les prérequis au projet
> (conteneurs ou non, services) et dater la vérification. Convention :
> `conventions/general/documentation.md` ; gabarit générique :
> `commands-cheatsheet-template.md` du même dossier.
>
> **Aucune version n'est supposée.** Les commandes ci-dessous sont les
> usuelles de la console Symfony ; leur disponibilité dépend des
> bundles installés dans le projet (MakerBundle pour `make:*`,
> DoctrineBundle et DoctrineMigrationsBundle pour `doctrine:*`,
> Messenger pour `messenger:*`…). La référence du projet reste
> `php bin/console list` et `php bin/console <commande> --help` :
> vérifier là avant de tenir une commande pour acquise.

Commandes du quotidien pour un projet Symfony, et le moment où les
utiliser. Sauf mention contraire, elles se lancent depuis la racine du
projet ; si le projet tourne en conteneurs, préfixer selon
l'aide-mémoire Docker du projet. Dernière vérification : <YYYY-MM-DD>.

L'environnement ciblé est `dev` par défaut. Pour viser un autre
environnement : `--env=<env>` (ou `APP_ENV=<env>`), et **vérifier
l'environnement affiché avant toute commande qui modifie un état**,
surtout les migrations et les données de test.

## Se repérer

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console list` | On cherche le nom exact d'une commande, ou on vérifie qu'un bundle l'expose | Dépendances installées | Liste les commandes disponibles, groupées par famille | La liste reflète les bundles installés : une commande absente signale souvent un bundle absent, pas une faute de frappe |
| `php bin/console <commande> --help` | Avant un premier usage, ou pour une option oubliée | — | Affiche arguments et options | — |
| `php bin/console about` | On vérifie versions et environnement avant de diagnostiquer | — | Affiche version de Symfony, PHP, environnement, mode debug | Premier réflexe quand « ça marche chez moi » : comparer les deux `about` |
| `symfony console <commande>` | Le projet utilise la CLI Symfony | CLI Symfony installée | Équivalent de `php bin/console`, avec les variables du serveur local injectées | Ne pas mélanger les deux formes dans les scripts du projet : en choisir une |
| `symfony serve` | Démarrer le serveur de développement local | CLI Symfony | Sert l'application en local | Pour le développement uniquement ; la production suit le runbook de déploiement |
| `symfony check:requirements` | Installation ou changement de machine | CLI Symfony | Vérifie les prérequis PHP du poste | — |

## Cache : après un changement de configuration

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console cache:clear` | Configuration, routes ou services modifiés et non pris en compte ; après un déploiement | — | Vide puis reconstruit le cache de l'environnement ciblé | En `prod`, le cache ne se reconstruit pas tout seul à la requête suivante : vider sans réchauffer rend la première requête lente, voire en erreur si les droits d'écriture manquent |
| `php bin/console cache:warmup` | Après un `cache:clear` en production, ou en préparation d'un déploiement | — | Préchauffe le cache sans le vider | Ne corrige pas un cache périmé : si le contenu est faux, `cache:clear` d'abord |
| `php bin/console cache:pool:clear <pool>` | Un pool de cache applicatif précis doit être invalidé | Connaître le nom du pool (`cache:pool:list`) | Vide le pool nommé | Ne pas vider « tout » par réflexe en production : identifier le pool concerné |

En développement, le cache se rafraîchit le plus souvent tout seul :
si un changement n'est pas pris en compte, chercher d'abord la cause
(fichier non chargé, mauvaise configuration) avant de vider.

## Générer du code (`make:*`, MakerBundle)

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console make:entity` | Nouvelle entité métier ou champ ajouté | DoctrineBundle, MakerBundle (dev) | Crée ou modifie l'entité et son repository | Relire le code généré ; penser ensuite à la migration (`doctrine:migrations:diff`) |
| `php bin/console make:controller` | Nouveau point d'entrée HTTP | MakerBundle (dev) | Crée contrôleur et template associé | Le généré est un point de départ : route, sécurité et validation restent à écrire |
| `php bin/console make:form` | Formulaire lié à une entité ou un DTO | MakerBundle (dev) | Crée la classe de formulaire | Vérifier les champs exposés : ne jamais exposer un champ sensible par défaut |
| `php bin/console make:command` | Nouvelle commande console du projet | MakerBundle (dev) | Crée la commande dans `src/Command/` | Nommer la commande en `domaine:action`, documenter son usage dans cet aide-mémoire |
| `php bin/console make:migration` | Équivalent de `doctrine:migrations:diff` via Maker | DoctrineMigrationsBundle | Génère une migration depuis l'écart schéma/entités | Même relecture obligatoire que pour `diff` (voir ci-dessous) |
| `php bin/console make:crud` | Prototype ou administration simple | MakerBundle (dev) | Génère contrôleur, formulaires et templates CRUD | Code de prototype : sécurité, pagination et validation à reprendre avant tout usage réel |

Règle commune : **le code généré se relit avant d'être committé**, et
on ne régénère jamais par-dessus du code retouché à la main sans
inventaire de ce qui serait écrasé (génération non destructive).

## Base de données et migrations (Doctrine)

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console doctrine:database:create` | Première installation locale | Serveur de base accessible, `DATABASE_URL` renseignée hors dépôt | Crée la base de l'environnement ciblé | Ne crée pas les tables : enchaîner avec les migrations |
| `php bin/console doctrine:migrations:diff` | Après un changement d'entité ou de mapping | Base locale à jour des migrations existantes | Génère une migration décrivant l'écart | **Relire la migration générée** : renommages vus comme suppression+ajout, pertes de données possibles. Une migration relue vaut mieux qu'une migration « qui passe » |
| `php bin/console doctrine:migrations:migrate` | Appliquer les migrations en attente (local, recette, production via le runbook) | Sauvegarde selon l'environnement ; environnement ciblé vérifié | Exécute les migrations non encore appliquées | En production, uniquement via la procédure de déploiement ; jamais à la main sans trace |
| `php bin/console doctrine:migrations:status` | On veut savoir où en est une base | — | Affiche migrations appliquées et en attente | Premier diagnostic quand le schéma semble incohérent |
| `php bin/console doctrine:schema:validate` | Doute sur la cohérence mapping/base | — | Vérifie mapping et synchronisation du schéma | Lecture seule : sans danger, à utiliser avant de « corriger » quoi que ce soit |
| `php bin/console doctrine:fixtures:load` | Recharger les données de test en local | Fixtures installées, environnement `dev` ou `test` | **Purge la base puis charge les fixtures** | Destructrice par construction : jamais en production ni en recette partagée ; vérifier `--env` deux fois |

À éviter comme habitude : `doctrine:schema:update --force` applique
l'écart de schéma sans migration versionnée — acceptable pour un
prototype jetable, jamais sur une base qui compte. Le schéma d'un
projet durable évolue par migrations relues.

## Diagnostiquer (`debug:*`, `lint:*`)

Lecture seule, sans danger : ce sont les commandes à lancer avant de
modifier quoi que ce soit.

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console debug:router` | Une route ne répond pas comme prévu | — | Liste les routes et leurs chemins | `debug:router <nom>` détaille une route ; `router:match <url>` dit quelle route répond à une URL |
| `php bin/console debug:container` | Un service est introuvable ou mal câblé | — | Liste les services du conteneur | `debug:container <service>` détaille un service ; `--show-private` si besoin |
| `php bin/console debug:autowiring` | On cherche quel service injecter pour un type | — | Liste les types autowirables | — |
| `php bin/console debug:config <bundle>` | On veut la configuration effective d'un bundle | — | Affiche la configuration résolue | C'est la vérité du projet, pas le fichier qu'on croit avoir écrit |
| `php bin/console debug:event-dispatcher` | Un écouteur ne se déclenche pas (ou trop) | — | Liste écouteurs et priorités par événement | — |
| `php bin/console lint:container` | Avant livraison, après un gros câblage | — | Vérifie la cohérence du conteneur | À mettre en intégration continue si le projet en a une |
| `php bin/console lint:yaml config/` | Après modification de configuration YAML | — | Vérifie la syntaxe YAML | Adapter le chemin au projet |
| `php bin/console lint:twig templates/` | Après modification de templates | Twig installé | Vérifie la syntaxe des templates | Ne vérifie pas le rendu, seulement la syntaxe |
| `php bin/console lint:xliff translations/` | Après modification de traductions | Traductions XLIFF | Vérifie la syntaxe des fichiers de traduction | Adapter le chemin au projet |

## Tester et contrôler avant livraison

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/phpunit` | Avant chaque demande de fusion | Dépendances de dev installées, base de test prête | Lance la suite de tests | Un test rouge se corrige ou s'explique, il ne se contourne pas en silence |
| `php bin/phpunit --filter <NomDuTest>` | Itérer sur un test précis | — | Ne lance que les tests correspondants | Revenir à la suite complète avant de livrer |
| `composer audit` | Contrôle des dépendances vulnérables | Composer | Signale les vulnérabilités connues des paquets installés | Un signalement se traite (mise à jour) ou se trace en issue, pas en silence |

Formateur, analyse statique et leurs commandes relèvent des
conventions de la stack du projet ; les inscrire ici une fois
choisis, avec leur mode contrôle (voir
`conventions/general/formatting.md`).

## Exploiter

| Commande | Quand | Prérequis | Effet | Pièges |
|---|---|---|---|---|
| `php bin/console messenger:consume <transport>` | Traiter les messages asynchrones en local | Messenger installé et configuré | Consomme le transport nommé, en continu | En production, le worker est supervisé (service, conteneur) : ne pas lancer à la main sans runbook ; `--limit` et `--time-limit` pour un essai borné |
| `php bin/console messenger:failed:show` | Des messages ont échoué | Transport d'échec configuré | Liste les messages en échec | Diagnostiquer avant de rejouer (`messenger:failed:retry`) |
| `php bin/console assets:install` | Après installation ou mise à jour de bundles exposant des assets | — | Publie les assets des bundles dans `public/` | Selon la configuration du projet (symlink ou copie) ; vérifier ce qui est versionné |
| `php bin/console secrets:list` | Vérifier quelles variables secrètes sont définies | Secrets Symfony activés | Liste les noms, jamais les valeurs | Ne jamais afficher ni copier une valeur de secret dans la documentation ou un ticket |

Les procédures complètes (déploiement, reprise, incident) vivent dans
`docs/runbooks/` ; cet aide-mémoire ne donne que la commande et son
moment.
