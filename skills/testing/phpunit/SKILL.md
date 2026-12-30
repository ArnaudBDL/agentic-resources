---
name: phpunit
description: Écrire et faire tourner des tests PHPUnit (unitaires, intégration, doubles de test, couverture utile) pour un projet PHP créé. À utiliser pour tester une fonctionnalité, corriger un bug avec test de non-régression ou structurer la suite de tests. / Write and run PHPUnit tests for a created PHP project.
---

# Skill PHPUnit

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire des tests PHP qui prouvent le comportement métier, rapides à
lancer, lisibles comme une spécification, et qui échouent pour la bonne
raison. La version de PHPUnit (`<version>`) suit la version de PHP choisie
à l'interview de cadrage ; aucune version n'est figée ici.

## Entrées

- Le code à tester : classe, service, contrôleur, règle métier.
- Le type de test attendu : unitaire, intégration (base de données),
  fonctionnel (requête HTTP complète).
- L'infrastructure existante : `phpunit.xml`, bootstrap, base de test,
  fabriques de données, conventions de nommage du projet.

## Instructions

### Organisation

```text
tests/
  Unit/          domaine et services, sans base ni HTTP
  Integration/   repositories et accès données sur base de test
  Functional/    parcours HTTP complets (si framework ou front controller)
  Support/       fabriques, doubles partagés, traits d'aide
phpunit.xml.dist configuration versionnée, suites déclarées
```

1. Suites séparées dans `phpunit.xml.dist` (`unit`, `integration`,
   `functional`) pour lancer la boucle rapide sans la lente.
2. Miroir de `src/` : `src/Service/OrderService.php` →
   `tests/Unit/Service/OrderServiceTest.php`, namespace `Tests\` en PSR-4.
3. La suite unitaire ne touche ni base, ni réseau, ni horloge réelle, ni
   système de fichiers partagé : tout ce qui est externe est doublé ou
   injecté.

### Écriture d'un test

1. Structure Arrange / Act / Assert visible : préparer, agir une fois,
   vérifier. Un test = un comportement ; plusieurs assertions seulement
   si elles décrivent le même comportement.
2. Nom qui dit le comportement : `testRefuseUneCommandeSansArticle`,
   ou attribut de description si le projet l'utilise. Le nom du test est
   la première documentation lue en cas d'échec.
3. Données de test explicites et minimales : fabriques ou builders avec
   valeurs par défaut sensées, surchargées par ce que le test démontre.
   Pas de fixture géante partagée que personne n'ose toucher.
4. Assertions précises : `assertSame` plutôt que `assertEquals` quand le
   type compte, assertions sur le contenu métier plutôt que sur la
   représentation interne.
5. Exceptions attendues déclarées (`expectException` + message) avant
   l'action ; un test qui n'asserte rien est un défaut, pas un test.
6. Fournisseurs de données (`#[DataProvider]`) pour les cas limites d'une
   même règle : bornes, valeurs invalides, combinaisons d'états.
7. Aucune logique conditionnelle dans un test : si le test branche, c'est
   deux tests.

### Doubles de test

1. Préférer les faux objets écrits à la main (implémentation mémoire d'une
   interface) pour les repositories et services du domaine : lisibles,
   réutilisables, sans magie.
2. Mocks PHPUnit (`createMock`) pour vérifier une interaction précise
   (un e-mail envoyé, un événement émis) ; stubs pour fournir des réponses.
   Ne pas mocker ce qu'on ne possède pas (classes de bibliothèques,
   objets de valeur) : les construire pour de vrai.
3. Horloge et aléatoire injectés (interface d'horloge, générateur passé en
   paramètre) pour des tests déterministes ; jamais de `sleep` dans un test.
4. Un test qui casse à chaque refactor interne teste l'implémentation,
   pas le comportement : le réécrire au niveau du contrat public.

### Intégration et base de données

1. Base de test dédiée, schéma créé par les migrations du projet, données
   nettoyées entre tests (transaction annulée ou troncature ordonnée) :
   chaque test part d'un état connu et ne dépend pas de l'ordre d'exécution.
2. Tester ce que l'unitaire ne peut pas : contraintes d'unicité (e-mail
   unique), clés étrangères, requêtes réelles des repositories, pagination.
3. Aucun test ne pointe vers une base de développement partagée ou de
   production ; la configuration de test le rend impossible (variables
   d'environnement de test distinctes, garde-fou au bootstrap si besoin).

### Fonctionnel

1. Parcours critiques seulement : connexion, inscription, action métier
   principale, refus d'accès sans droits, formulaire sans jeton CSRF rejeté.
2. Asserter statut HTTP, redirection et contenu significatif ; pas de
   capture HTML complète fragile au moindre changement de libellé.
3. Mémo anti-phishing vérifié là où il compte : présent dans l'e-mail
   envoyé, barre d'alerte affichée tant que le champ est vide.

### Bugfix : test d'abord

1. Reproduire le bug par un test qui échoue, corriger, vérifier que le test
   passe et que la suite entière reste verte. Le test de non-régression
   reste dans la suite, nommé d'après le comportement, pas d'après le ticket.
2. Si le bug révèle un trou de conception, le signaler plutôt que
   multiplier les tests de contournement.

### Couverture

1. La couverture est un indicateur, pas un objectif : viser une couverture
   forte du domaine et des services, faible intérêt à couvrir les getters
   et le câblage.
2. Aucun seuil bloquant inventé : si un seuil est retenu à l'interview,
   il est écrit dans la configuration et la doc du projet.
3. Un code non testable (dépendances statiques, `new` partout, état global)
   se refactorise pour être testable plutôt que de renoncer au test.

## Vérification

- Suite unitaire verte et rapide (secondes, pas minutes) ; suite complète
  verte avant merge dans `dev`.
- Tests relancés dans un ordre différent ou isolément : aucun ne dépend
  d'un autre.
- Le nouveau test échoue bien quand on casse volontairement le comportement
  (vérification ponctuelle, pas un rituel).
- Aucun `var_dump`, `dd` ou test désactivé sans raison écrite dans le diff.

## Limites

- Skill draft : l'outillage autour (couverture, mutation, parallélisme)
  est choisi à l'interview selon la taille du projet.
- PHPUnit ne remplace ni l'analyse statique ni la relecture : les trois
  se complètent dans les portes qualité du projet créé.
