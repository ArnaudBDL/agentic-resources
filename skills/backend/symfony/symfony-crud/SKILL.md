---
name: symfony-crud
description: créer ou compléter une feature Symfony complète pour un domaine (entité Doctrine, repository, formulaire validé, contrôleur CRUD index/new/show/edit/delete sécurisé par périmètre, templates Twig, variantes relations/collections et upload de fichier, fixtures de développement, tests unitaires et fonctionnels obligatoires, aide-mémoire de commandes tenu à jour) dans le style de la convention Symfony. utiliser pour ajouter une ressource gérable à une application Symfony existante ou nouvelle.
---

# CRUD Symfony

## Objectif

Ajouter à une application Symfony la gestion complète d'un
domaine : entité, repository, formulaire, contrôleur et templates,
dans l'organisation par domaine définie par
`conventions/frameworks/symfony.md`, avec validation, sécurité,
fixtures de développement et tests — la feature n'est livrée que
testée.

Ce skill produit le geste répétable. Il ne décide ni du modèle
métier ni des règles d'accès : ils viennent du projet. Il ne
duplique pas la convention Symfony : pour l'organisation du code,
les entités, les routes et les templates, s'y référer.

## Entrées

Selon le projet :

- le nom du domaine (au singulier, dans le vocabulaire du projet)
  et ses champs : nom, type, caractère obligatoire, relations
  vers d'autres domaines ;
- le périmètre d'accès : qui peut voir et modifier ces données,
  et, en multi-tenant, l'entité propriétaire à rattacher ;
- les règles de validation : champs obligatoires, formats,
  bornes, unicité, et les cas où elles diffèrent entre création
  et modification (groupes de validation) ;
- les variantes éventuelles : relations éditables en collection
  dans le formulaire, upload de fichier (nature du fichier,
  caractère sensible, taille et types admis) ;
- les conventions déjà en place dans le projet : classe de base
  des contrôleurs, pagination et tri, bases et composants Twig,
  format des noms de routes, mécanisme de sécurité (voters,
  rôles), organisation des fixtures et des tests ;
- la convention Symfony de la bibliothèque, pour tout ce que le
  projet n'a pas déjà tranché. Les versions (Symfony, PHP,
  bundles) sont celles du projet, choisies à l'interview de
  cadrage : ne pas en supposer d'autres.

Avant de créer quoi que ce soit, regarder un domaine existant
complet du projet et calquer sa forme. À défaut de domaine
existant, suivre la convention.

## Instructions

### 1. Entité

- Créer `src/Entity/<Domaine>/<Domaine>.php`, mapping en
  attributs PHP 8.
- Identifiant UUID (générateur Ramsey UUID) si le projet l'a
  adopté, sinon l'identifiant en usage dans le projet.
- Nom de table explicite, noms de colonnes explicites en
  `snake_case`.
- Classe découpée en sections commentées dans l'ordre du projet :
  identifiant, informations propres, relations.
- Relations déclarées avec leur comportement explicite
  (`orphanRemoval`, `cascade`) ; en multi-tenant, relation
  `ManyToOne` vers l'entité propriétaire.
- Générer la migration correspondante et la relire avant de
  l'appliquer : elle doit créer exactement la table décrite par
  l'entité, rien de plus.
- Validation portée par l'entité : contraintes du composant
  Validator en attributs sur les propriétés (`NotBlank`,
  `Length`, `Email`, `Positive`, `UniqueEntity`… selon les
  règles du domaine), messages dans la langue et le ton du
  projet. Ce qui doit être vrai partout où l'entité est créée
  ou modifiée vit ici, pas seulement dans un formulaire.
- Groupes de validation quand les règles diffèrent selon le
  contexte (création vs modification, brouillon vs publication,
  import…) : nommer les groupes dans le vocabulaire du projet,
  les déclarer sur les contraintes concernées et les passer
  explicitement au formulaire ou à l'appel du validateur. Sans
  différence réelle de règles, ne pas créer de groupe.

### 2. Repository

- Créer `src/Repository/<Domaine>/<Domaine>Repository.php`,
  étendant `ServiceEntityRepository`, avec le docblock
  `@extends` / `@method` de typage.
- Méthodes `save()` et `remove()` avec paramètre de flush
  explicite.
- Ajouter uniquement les requêtes dont le CRUD a besoin
  (par exemple la liste filtrée par propriétaire, triée) ;
  ne pas anticiper des requêtes sans usage.

### 3. Formulaire

- Créer `src/Form/<Domaine>/<Domaine>Type.php` avec les champs
  éditables du domaine, et eux seuls : ni l'identifiant, ni les
  champs calculés, ni le propriétaire en multi-tenant (il vient
  du contexte, pas du formulaire).
- Reprendre les options et le rendu de champs des formulaires
  existants du projet.
- Validation côté formulaire : contraintes propres à la saisie
  (format attendu, confirmation, champ non mappé…) déclarées sur
  les champs concernés ; les règles métier restent sur l'entité
  (voir § 1), le formulaire ne les recopie pas. Si des groupes
  de validation existent, le formulaire déclare le ou les
  groupes qu'il applique (`validation_groups`), éventuellement
  selon l'entité éditée (nouvelle ou existante).
- Un formulaire invalide ne persiste rien : réafficher le
  formulaire avec les erreurs, valeurs saisies conservées.

### 4. Contrôleur

- Créer `src/Controller/<Domaine>/<Domaine>Controller.php`,
  étendant la classe de base du projet (type `ControllerProvider`)
  lorsqu'elle existe.
- Préfixe de route en attribut de classe : chemin au singulier,
  nom `app:<domaine>:` ; la liste complète le chemin au pluriel
  si le projet suit cette forme.
- Cinq actions : `index`, `new`, `show`, `edit`, `delete`, noms
  de routes `app:<domaine>:<action>`.
- Corps de chaque action en étapes numérotées en commentaires,
  dans l'ordre du projet : contrôle d'accès et périmètre,
  entités, pagination et tri pour la liste, formulaire, réponse.
- Liste : pagination et tri via les mécanismes du projet
  (constante `SORTER` du contrôleur, service de pagination),
  filtrée par le périmètre d'accès.
- Écritures via `save()` / `remove()` du repository, redirection
  `303 See Other` après succès.
- Suppression en POST avec jeton CSRF vérifié ; sans jeton
  valide, rien n'est supprimé.
- Aucune logique métier réutilisable dans le contrôleur : ce qui
  dépasse l'orchestration va dans un service.

#### Sécurité

- Choisir le mécanisme du projet, sans en empiler deux : un
  voter dédié au domaine (attributs du type voir / modifier /
  supprimer, vérifiés avec `isGranted` / `denyAccessUnlessGranted`
  sur l'entité concernée) quand la règle dépend de l'objet ou de
  son propriétaire ; un contrôle d'accès par périmètre (rôle,
  filtre propriétaire dans les requêtes du repository) quand la
  règle est uniforme. Si le projet a déjà des voters, suivre ce
  modèle ; sinon, le périmètre suffit pour un CRUD simple.
- Le contrôle s'applique à chaque action, lecture comprise :
  liste filtrée par le périmètre, et `show` / `edit` / `delete`
  refusés (403 ou 404 selon la convention du projet — 404 quand
  l'existence même de la donnée ne doit pas fuiter) pour une
  entité hors périmètre, même si son identifiant est connu.
  Ne jamais exposer hors de son périmètre une donnée rattachée
  à un propriétaire, ni dans la page, ni dans un message
  d'erreur, ni dans une liste déroulante de formulaire.
- En création, le propriétaire vient du contexte (utilisateur
  courant, périmètre courant), jamais d'un champ du formulaire
  ni d'un paramètre de requête.
- Les templates ne montrent les actions (modifier, supprimer)
  que si l'accès correspondant est accordé ; c'est un confort
  d'affichage, jamais le contrôle lui-même, qui reste côté
  serveur.

### 5. Templates

- Créer `templates/pages/<domaine>/` avec `index`, `new`,
  `show`, `edit`, `_form` et `_delete_form`, étendant la base
  Twig de la zone concernée et réutilisant les composants
  existants (en-têtes, flash, pagination, formulaires).
- `_form` est partagé par `new` et `edit` ; `_delete_form`
  porte le jeton CSRF et n'est inclus que là où la suppression
  est proposée.
- Les templates affichent ce que le contrôleur prépare ; pas de
  requête ni de règle métier dans Twig.

### 6. Variantes selon besoin

À n'ajouter que si le domaine le demande ; ne pas les prévoir
« au cas où ».

#### Relations et collections éditables

- Relation simple (`ManyToOne`, `OneToOne`) : champ
  `EntityType` dans le formulaire, choix limités au périmètre
  d'accès (requête du repository filtrée, jamais toutes les
  entités de la table), libellé via `choice_label`.
- Collection d'éléments enfants éditée dans le même formulaire
  (`OneToMany` / `ManyToMany`) : `CollectionType` avec
  `entry_type` (un form type enfant dédié), `allow_add` et
  `allow_delete` selon le besoin, `by_reference: false` pour que
  les méthodes `add…()` / `remove…()` de l'entité soient
  appelées et maintiennent les deux côtés de la relation.
- Côté entité : `orphanRemoval: true` uniquement si l'enfant
  n'a pas d'existence hors du parent (sa suppression via le
  formulaire doit alors le supprimer en base) ; `cascade`
  explicite et minimal (`persist` si le parent crée les
  enfants). Déclarer ces comportements, ne pas les laisser
  implicites (voir la convention Symfony).
- Côté template : rendre le prototype
  (`form_widget(form.<champ>.vars.prototype)`) et le script
  d'ajout/suppression dynamique selon le mécanisme du projet
  (Stimulus, JavaScript maison…) ; sans JavaScript, la
  collection existante reste éditable et les erreurs de
  validation des enfants s'affichent.
- Validation en cascade sur la collection (`Valid` sur la
  propriété) pour que les contraintes des enfants soient
  vérifiées avec celles du parent.

#### Upload de fichier

- Champ `FileType` non mappé (ou propriété transiente) dans le
  formulaire ; l'entité ne stocke que le nom du fichier déposé
  (et, si besoin, ses métadonnées : type, taille, nom
  d'origine à titre d'affichage seulement).
- Validation avant tout stockage : contrainte `File` (ou
  `Image`) avec taille maximale et types MIME admis explicites,
  selon la nature attendue ; refuser le reste avec un message
  clair. Ne jamais se fier à l'extension ni au nom fourni par
  l'utilisateur.
- Nom de fichier généré côté serveur (identifiant unique +
  extension déduite du type validé), jamais le nom d'origine
  comme nom de stockage : collisions et chemins piégés évités.
- Stockage hors du répertoire public (`public/`) dès que le
  fichier est sensible ou réservé à un périmètre : il est alors
  servi par une action de contrôleur qui vérifie l'accès avant
  de renvoyer le fichier. Le stockage public direct est réservé
  aux fichiers publics par nature (image d'illustration…), dans
  le répertoire prévu par le projet.
- Le déplacement du fichier et la persistance de l'entité sont
  coordonnés : si l'écriture échoue, ne pas laisser d'entité
  pointant vers un fichier absent ; à la suppression de
  l'entité (ou au remplacement du fichier), supprimer l'ancien
  fichier. Le répertoire de stockage est configuré (paramètre
  ou variable d'environnement), pas codé en dur.

### 7. Fixtures de développement

- Créer `src/DataFixtures/<Domaine>/<Domaine>Fixtures.php`
  (organisation par domaine de la convention), chargée
  uniquement en environnements de développement et de test.
- Données fictives et génériques : noms, libellés et adresses
  inventés, visiblement d'exemple ; jamais de vraies données,
  jamais de vrais identifiants, mots de passe ou adresses
  e-mail de personnes réelles — même « pour aller plus vite ».
  Si des comptes de démonstration sont nécessaires, mot de passe
  factice documenté comme tel, réservé au développement.
- Couvrir les cas utiles au développement et aux tests : au
  moins un élément par périmètre concerné (pour vérifier les
  refus hors périmètre), un élément avec relations/collection,
  un cas limite (champ optionnel vide, fichier présent…).
  Références entre fixtures via le mécanisme du projet
  (`addReference` / `getReference` ou groupes ordonnés), pas par
  des identifiants codés en dur.
- Le chargement purge la base : ne le lancer qu'en `dev` ou
  `test`, environnement vérifié avant la commande (voir
  l'aide-mémoire, § 10).

### 8. Tests obligatoires

Une feature sans tests n'est pas livrée. Suivre l'organisation
et les outils de test déjà en place dans le projet (PHPUnit,
client de test Symfony…) ; à défaut, les mettre en place selon
la convention du projet avant d'écrire la feature.

- **Tests unitaires** : les règles portées par l'entité et les
  services du domaine — contraintes de validation (valeur
  acceptée / refusée, groupes si utilisés), méthodes métier,
  voter si le domaine en a un (accordé / refusé selon
  propriétaire et rôle). Sans base de données ni HTTP.
- **Tests fonctionnels** : le parcours CRUD complet via le
  client de test, avec un utilisateur authentifié du périmètre
  concerné :
  - liste : les éléments du périmètre sont affichés, ceux d'un
    autre périmètre ne le sont pas ;
  - création valide : redirection, élément persisté et visible ;
  - création invalide : formulaire réaffiché avec erreurs,
    rien de persisté ;
  - détail et modification d'un élément du périmètre ;
  - refus hors périmètre : détail, modification et suppression
    d'un élément d'un autre périmètre refusés (403 ou 404 selon
    la convention du projet), donnée inchangée ;
  - suppression : sans jeton CSRF valide, rien n'est supprimé ;
    avec jeton, l'élément disparaît ;
  - variantes présentes : ajout/suppression d'un élément de
    collection, upload accepté et upload refusé (type ou taille)
    si le domaine les utilise.
- **Base de test isolée** : environnement `test` avec sa propre
  base (jamais celle de développement, jamais une base
  partagée), créée et migrée pour les tests, données de départ
  issues des fixtures ou créées par le test lui-même. Chaque
  test part d'un état connu et ne dépend pas de l'ordre
  d'exécution.
- Lancer la suite du domaine, puis la suite complète du projet :
  un test rouge se corrige ou s'explique, il ne se contourne pas
  en silence. Rapporter le résultat, échecs inclus.

### 9. Aide-mémoire des commandes

- Le projet tient son aide-mémoire dans `docs/commands/` :
  copier `templates/documentation/commands/symfony-commands.md`
  de la bibliothèque dans `docs/commands/symfony.md` du projet
  s'il n'y est pas encore, ne garder que les commandes
  réellement utilisées et adapter les prérequis au projet.
- À chaque feature, vérifier que les commandes employées
  (génération, migration, fixtures, tests, diagnostic) y
  figurent avec leur moment d'usage ; ajouter celles qui
  manquent et dater la vérification. L'enchaînement « feature
  complète » de l'aide-mémoire donne l'ordre des commandes de
  ce skill.

### 10. Vérifier

- Routes visibles et nommées comme prévu
  (`php bin/console debug:router` filtré sur le domaine) ;
  `lint:container` et `lint:twig` sans erreur.
- Parcours complet à la main en développement, en plus des
  tests : liste, création, détail, modification, suppression,
  refus hors périmètre d'accès.
- Migration appliquée sur un environnement de développement,
  schéma conforme à l'entité.
- Rapporter les fichiers créés et ce qui reste manuel
  (menu de navigation, droits, données initiales) plutôt que
  de le décider seul.

## Contraintes

- Calquer la forme d'un domaine existant du projet avant
  d'appliquer la convention : la cohérence du projet prime.
- Ne pas créer de couche, de service ou de requête sans usage
  dans ce CRUD.
- Ne jamais exposer hors de son périmètre une donnée rattachée
  à un propriétaire : le filtre de périmètre s'applique à la
  liste comme au détail, à la modification et à la suppression.
- Aucune suppression sans POST et jeton CSRF.
- Aucune donnée réelle dans les fixtures, aucun secret dans le
  code, les fixtures ou les tests ; les identifiants de
  démonstration sont factices et réservés au développement.
- Un fichier sensible ou réservé à un périmètre ne vit jamais
  sous le répertoire public ; son accès passe par un contrôle.
- Ne pas modifier les domaines existants au passage ; signaler
  les incohérences repérées au lieu de les corriger sans demande.

## Checklist de livraison

- [ ] Entité et migration relue, schéma conforme, contraintes
      de validation en place (groupes si les règles diffèrent).
- [ ] Repository limité aux requêtes utilisées, filtrées par le
      périmètre d'accès.
- [ ] Formulaire limité aux champs éditables, validation de
      saisie déclarée, erreurs réaffichées sans persistance.
- [ ] Cinq actions, contrôle d'accès sur chacune (voter ou
      périmètre), refus hors périmètre effectif en lecture
      comme en écriture, suppression en POST avec CSRF.
- [ ] Templates `index` / `new` / `show` / `edit` / `_form` /
      `_delete_form`, actions affichées selon les droits.
- [ ] Variantes présentes seulement si demandées : collection
      (`allow_add` / `allow_delete`, prototype, `orphanRemoval`
      justifié) et/ou upload (validation MIME/taille, nom
      généré, stockage hors public si sensible).
- [ ] Fixtures de développement fictives, couvrant au moins
      deux périmètres.
- [ ] Tests unitaires et fonctionnels écrits et verts (parcours
      complet, refus hors périmètre, CSRF, validation), base de
      test isolée, suite complète du projet lancée.
- [ ] `debug:router` vérifié, lints sans erreur, parcours manuel
      fait en développement.
- [ ] Aide-mémoire `docs/commands/symfony.md` à jour des
      commandes utilisées, vérification datée.
- [ ] Fichiers créés et reste-à-faire manuel rapportés.

## Résultat attendu

- Un domaine gérable de bout en bout : entité et migration,
  repository, formulaire validé, cinq actions sécurisées par
  périmètre, templates, fixtures de développement.
- Des tests unitaires et fonctionnels qui prouvent le parcours
  complet et les refus, sur une base de test isolée.
- Même organisation, mêmes noms et mêmes étapes que les autres
  domaines du projet.
- Vérifications effectuées et rapportées, échecs inclus.
