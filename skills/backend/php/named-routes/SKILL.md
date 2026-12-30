---
name: named-routes
description: >
  Définir et utiliser des routes nommées en PHP sans framework :
  convention de nommage, paramètres typés, génération d'URL par
  le nom, réponses 404/405, refactorisation sûre des chemins.
  À utiliser dès qu'un projet PHP déclare des routes ou génère
  des liens internes. / Define and use named routes in plain PHP:
  naming convention, typed parameters, URL generation by name,
  404/405 handling and safe path refactoring.
---

# Routes nommées (PHP)

Statut : draft / experimental. S'applique au routeur du template
`php-vanilla` et, par transposition, à tout routeur maison.

## Objectif

Découpler les **chemins** (`/articles/42`) des **intentions**
(`article.show`) : les vues, contrôleurs, e-mails et redirections
ne connaissent que des noms de routes. Changer un chemin devient
une modification en un seul endroit, sans chasse aux liens cassés.

## Entrées

- Liste des pages/actions du projet et leurs méthodes HTTP.
- Paramètres de chaque route et leur type (identifiant, slug…).
- Langue des chemins (français, anglais…) — arbitrée à
  l'interview, cohérente sur tout le site.
- Anciennes URL à préserver (redirections 301) le cas échéant.

## Convention de nommage

- Format : `<domaine>.<action>` en minuscules, points comme
  séparateurs : `home.index`, `article.show`, `article.create`,
  `auth.login`, `auth.login.submit`, `profile.update`.
- Actions usuelles : `index` (liste), `show` (détail), `create`
  (formulaire), `store`/`submit` (POST), `edit`, `update`,
  `destroy`. Un nom = une méthode HTTP + un chemin, jamais deux.
- Le nom décrit l'intention, pas le chemin : `auth.forgot`
  plutôt que `mot-de-passe-oublie`. Renommer un nom est un
  refactorisation à part entière (chercher tous les usages).
- Nom dupliqué = erreur immédiate au démarrage, pas écrasement
  silencieux : le routeur lève une exception.

## Paramètres typés

- `{id:int}` : chiffres uniquement, livré au contrôleur en `int` ;
  `/articles/abc` ne matche pas → 404, pas d'erreur 500.
- `{slug:slug}` : minuscules, chiffres et tirets ; pour les
  URL lisibles et stables (SEO, partage).
- `{nom}` : segment libre sans slash, à réserver aux cas
  justifiés (jetons, références) ; valider ensuite côté métier.
- À la génération, un paramètre manquant ou hors type lève une
  erreur tôt (au rendu), jamais un lien silencieusement faux.

## Instructions

1. **Déclarer** toutes les routes dans un seul fichier de
   configuration (`config/routes.php`), regroupées par domaine,
   chacune avec méthode, chemin, nom et handler.
2. **Générer** toute URL interne par le nom :
   `url('article.show', ['id' => $article->id])` dans les vues,
   `redirectToRoute('home.index')` dans les contrôleurs,
   URL absolue = base configurée + chemin généré pour les e-mails.
3. **Interdire** les chemins en dur (`href="/articles/…"`) :
   les repérer en revue et par recherche textuelle dans le projet.
4. **404** : aucun chemin ne matche, quelle que soit la méthode
   → page 404 du projet, statut 404 réel (pas de 200 déguisé).
5. **405** : le chemin existe mais pas pour cette méthode →
   statut 405 et en-tête `Allow` listant les méthodes admises ;
   ne pas confondre avec 404 (diagnostic et clients API).
6. **Slash final** : normaliser une seule règle (le template
   retire le slash final sauf racine) et s'y tenir partout,
   redirections comprises.
7. **POST puis redirection** : après un POST réussi, rediriger
   (302/303) vers une route nommée GET — jamais réafficher le
   formulaire traité (rechargement = resoumission).
8. **Changer un chemin** : modifier la déclaration, vérifier
   qu'aucun lien interne ne casse (ils suivent le nom), ajouter
   une redirection 301 de l'ancien chemin si l'URL a pu être
   partagée/indexée, noter le changement dans le changelog.
9. **Tester** : chaque route répond, paramètres hors type →
   404, mauvaise méthode → 405 + `Allow`, génération d'URL
   avec paramètre manquant → erreur explicite.

## Vérification

- Recherche de `href="/` et de chemins en dur dans vues et
  contrôleurs : aucun résultat hors assets statiques.
- Renommer temporairement un chemin dans la déclaration :
  tout le site suit sans autre modification.
- `/articles/abc` (type refusé) → 404 ; `POST /` sans route
  POST → 405 avec `Allow: GET`.
- Formulaires : `action` générée par nom, POST + CSRF,
  redirection après succès.

## Limites

Pas de routes implicites ni de résolution par convention de
nom de contrôleur : tout est déclaré, tout est cherchable.
Versioning d'API, sous-domaines et routes multilingues par
préfixe sont des extensions à arbitrer par projet, en gardant
le principe : un nom stable par intention, des chemins libres
de changer. Cette skill ne couvre ni l'authentification ni
les autorisations par route (voir conventions dédiées).
