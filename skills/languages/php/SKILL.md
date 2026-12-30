---
name: php
description: Écrire du PHP moderne, avec ou sans framework (front controller, PSR-4, PDO préparé, sessions et CSRF) dans un projet créé. À utiliser pour toute fonctionnalité, correction ou revue de code PHP. / Write modern PHP, with or without a framework, in a created project; use for any PHP feature, fix or code review.
---

# Skill PHP

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire du PHP moderne, typé et sûr, qu'il tourne dans un framework
(Symfony, Laravel…) ou sans framework. Sans framework, imposer une
architecture minimale propre plutôt que des scripts éparpillés : un seul
point d'entrée, autoload PSR-4, séparation présentation / métier / données.

La version de PHP (`<version>`) et le framework éventuel sont choisis à
l'interview de cadrage, jamais figés ici.

## Entrées

- Le besoin fonctionnel et les écrans ou endpoints concernés.
- Le contexte du projet : framework ou PHP sans framework, base de données,
  présence d'authentification.
- Les conventions applicables : convention PHP, identité utilisateur
  (login = e-mail unique, mémo anti-phishing), sécurité applicative.

## Instructions

### Socle moderne (tous projets PHP)

1. `declare(strict_types=1);` en tête de chaque fichier PHP.
2. Types partout : paramètres, retours, propriétés typées ; unions et
   types nullables explicites ; `mixed` seulement aux vraies frontières.
3. Classes `final` par défaut, composition plutôt qu'héritage profond ;
   objets de valeur immuables (`readonly`) pour les concepts métier.
4. Énumérations natives (`enum`) pour les statuts et rôles métier.
5. Exceptions métier dédiées ; jamais d'erreur avalée en silence, jamais
   de `@` pour masquer un avertissement.
6. Aucune logique dans les templates : la vue reçoit des données prêtes
   à afficher, échappées à la sortie (`htmlspecialchars` ou moteur de
   templates avec échappement automatique).
7. Composer pour les dépendances et l'autoload ; `composer.lock` versionné ;
   aucune bibliothèque copiée à la main dans le dépôt.

### Sans framework : architecture imposée

```text
app/            (mono-application ; apps/<nom>/ en multi justifié)
  composer.json          autoload PSR-4 : "App\\": "src/"
  public/
    index.php            front controller, SEUL fichier web accessible
    assets/              css/js/images compilés ou statiques
  src/
    Controller/          reçoit la requête, appelle le métier, rend la réponse
    Domain/              entités et règles métier, sans HTTP ni SQL
    Repository/          accès données via PDO
    Service/             cas d'usage, orchestration, transactions
    View/                templates ou classes de rendu
    Security/            session, CSRF, authentification
  config/                configuration lue depuis l'environnement
  migrations/            si base de données
  tests/
```

1. **Front controller unique** : `public/index.php` reçoit toutes les
   requêtes, construit la requête, route vers un contrôleur, émet la
   réponse. Le serveur web (ou le conteneur) ne sert que `public/` ;
   `src/`, `config/`, `.env` ne sont jamais accessibles par le web.
2. **Routage explicite** : table de routes nommées (méthode + chemin →
   contrôleur), génération d'URL par nom de route, 404/405 propres.
   Pas de routage par nom de fichier ni par paramètre `?page=`.
3. **PSR-4 strict** : un namespace = un dossier, une classe = un fichier,
   nom de classe = nom de fichier. Aucun `require` manuel de classes.
4. **Contrôleurs minces** : valider l'entrée, appeler un service, choisir
   la vue ou la redirection. La logique métier vit dans `Domain`/`Service`,
   testable sans HTTP.
5. **Réponses explicites** : statut HTTP correct, en-têtes posés avant
   tout affichage, redirection après POST réussi (pattern POST/Redirect/GET).

### Données : PDO préparé, toujours

1. PDO avec `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION` et émulation des
   requêtes préparées désactivée (`PDO::ATTR_EMULATE_PREPARES => false`).
2. Toute valeur venant de l'utilisateur passe par un paramètre lié (`?` ou
   `:nom`) ; jamais de concaténation dans le SQL, y compris pour les
   `ORDER BY` et limites (liste blanche pour les identifiants).
3. Repositories : une classe par agrégat, méthodes qui parlent métier
   (`findByEmail`, `save`), retour d'entités ou de DTO, pas de tableaux
   bruts qui fuient dans les contrôleurs.
4. Transactions pour toute écriture multi-tables : `beginTransaction`,
   `commit`, `rollBack` en cas d'exception, au niveau service.
5. Identifiants de connexion base hors dépôt : variables d'environnement,
   `.env.example` avec clés vides seulement.

### Sessions, authentification, CSRF

1. Session démarrée dans le front controller ou un service dédié, cookies
   `HttpOnly`, `Secure` (HTTPS), `SameSite=Lax` au minimum ; régénération
   d'identifiant de session après connexion et changement de privilège.
2. Login = adresse e-mail unique ; mot de passe haché par `password_hash`
   (algorithme par défaut de la version choisie), vérifié par
   `password_verify`, jamais journalisé.
3. Mémo anti-phishing : champ texte de l'entité User, terme connu du seul
   utilisateur, retranscrit dans les e-mails de l'application (emplacement
   début/fin configurable par projet), renseigné dans l'espace profil,
   barre d'alerte tant qu'il est vide, inscription légère.
4. **CSRF** : jeton par session (ou par formulaire) sur tout formulaire et
   toute requête mutante hors API à jeton ; vérification côté serveur,
   comparaison à temps constant (`hash_equals`), rejet explicite si absent.
5. Autorisation vérifiée côté serveur à chaque action sensible ; masquer
   un bouton ne protège rien.
6. Genre, si l'application le demande : champ optionnel, liste femme /
   homme / non-binaire / autre / je préfère ne pas répondre.

### Entrées et sorties

1. Valider et typer toute entrée (formulaire, query, JSON) avant usage ;
   messages d'erreur par champ, valeurs réaffichées échappées.
2. Téléversements : vérifier type réel et taille, nom de fichier régénéré,
   stockage hors `public/` ou servi par un contrôleur qui contrôle l'accès.
3. E-mails : expéditeur et gabarits du projet, mémo anti-phishing inclus,
   aucun secret dans le corps.

## Vérification

- `php -l` sur les fichiers touchés, analyse statique du projet si elle est
  en place, tests unitaires du domaine et des services.
- Parcours manuel ou automatisé : connexion, formulaire avec et sans jeton
  CSRF (le sans doit échouer), accès direct à un fichier hors `public/`
  (doit échouer).
- Recherche des concaténations SQL et des affichages non échappés dans le diff.

## Limites

- Skill draft : framework, moteur de templates et outil de migration sont
  choisis à l'interview.
- Sans framework ne veut pas dire sans discipline : si le projet grossit
  (API publique, rôles complexes), proposer un framework plutôt que
  réinventer ses briques.
