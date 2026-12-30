---
name: symfony-crud
description: créer ou compléter un CRUD Symfony complet pour un domaine (entité Doctrine, repository, form type, contrôleur index/new/show/edit/delete, templates Twig) dans le style de la convention Symfony. utiliser pour ajouter une ressource gérable à une application Symfony existante ou nouvelle.
---

# CRUD Symfony

## Objectif

Ajouter à une application Symfony la gestion complète d'un
domaine : entité, repository, formulaire, contrôleur et templates,
dans l'organisation par domaine définie par
`conventions/frameworks/symfony.md`.

Ce skill produit le geste répétable. Il ne décide ni du modèle
métier ni des règles d'accès : ils viennent du projet.

## Entrées

Selon le projet :

- le nom du domaine (au singulier, dans le vocabulaire du projet)
  et ses champs : nom, type, caractère obligatoire, relations
  vers d'autres domaines ;
- le périmètre d'accès : qui peut voir et modifier ces données,
  et, en multi-tenant, l'entité propriétaire à rattacher ;
- les conventions déjà en place dans le projet : classe de base
  des contrôleurs, pagination et tri, bases et composants Twig,
  format des noms de routes ;
- la convention Symfony de la bibliothèque, pour tout ce que le
  projet n'a pas déjà tranché.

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

### 6. Vérifier

- Routes visibles et nommées comme prévu
  (`php bin/console debug:router` filtré sur le domaine).
- Parcours complet à la main ou en test : liste, création,
  détail, modification, suppression, et refus hors périmètre
  d'accès.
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
- Ne pas modifier les domaines existants au passage ; signaler
  les incohérences repérées au lieu de les corriger sans demande.

## Résultat attendu

- Un domaine gérable de bout en bout : entité et migration,
  repository, formulaire, cinq actions, templates.
- Même organisation, mêmes noms et mêmes étapes que les autres
  domaines du projet.
- Vérifications effectuées et rapportées, échecs inclus.
