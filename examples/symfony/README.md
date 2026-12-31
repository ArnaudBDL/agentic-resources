# Exemple Symfony — CRUD générique + entité User

> **Statut : draft / experimental — non testé.**
> Code d'illustration, jamais exécuté dans un projet réel. Adapter les
> versions (`<version>`, choisies à l'interview) et vérifier avant usage.

## Ce que cet exemple illustre

Une feature complète côté serveur, dans l'architecture en couches de la
bibliothèque : contrôleur mince, formulaire typé, repository, templates
Twig héritant d'un layout, tests. Plus l'entité `User` selon les règles
imposées, valables quelle que soit la stack :

- **login = adresse e-mail unique** (`User::getUserIdentifier()` renvoie
  l'e-mail, contrainte d'unicité en base et en validation) ;
- **mémo anti-phishing** : champ texte de l'entité `User`, terme connu du
  seul utilisateur, retranscrit dans les e-mails de l'application
  (emplacement début ou fin, configurable par projet), renseigné depuis
  l'espace profil, barre d'alerte tant qu'il est vide, inscription légère
  (le mémo n'est pas exigé à l'inscription) ;
- **genre optionnel**, seulement si l'application le demande, liste
  fermée : femme, homme, non-binaire, autre, je préfère ne pas répondre.

La feature générique gère des « items » (nom, description, statut) en
CRUD complet : liste paginée, détail, création, édition, suppression
protégée par jeton CSRF.

## Arborescence

```text
src/
├── Entity/Item.php, Entity/User.php
├── Enum/Gender.php, Enum/ItemStatus.php
├── Controller/ItemController.php        # CRUD, contrôleur mince
├── Controller/ProfileController.php     # profil : mémo + genre
├── Form/ItemType.php, Form/ProfileType.php
├── Repository/ItemRepository.php, Repository/UserRepository.php
└── Service/ItemManager.php              # règles métier + persistance
templates/
├── layouts/base.html.twig                # header / sidebar / footer
├── item/{index,show,form}.html.twig
├── profile/edit.html.twig
└── email/base.html.twig                 # mémo anti-phishing retranscrit
tests/
├── Unit/UserTest.php
└── Functional/ItemControllerTest.php
```

## Comment lire cet exemple

1. `src/Entity/User.php` — les règles d'identité d'abord.
2. `templates/email/base.html.twig` — où le mémo apparaît dans un e-mail.
3. `src/Controller/ItemController.php` + `src/Service/ItemManager.php` —
   répartition contrôleur / service.
4. `src/Form/ItemType.php`, templates `item/` — saisie et affichage.
5. `tests/` — ce qui est vérifié : unicité e-mail, CRUD, CSRF.

## Points de vigilance

- Mot de passe : jamais en clair, hash via le hasher Symfony
  (`UserPasswordHasherInterface`) au moment de l'inscription — le champ
  `password` de l'entité ne contient que le hash.
- Le mémo anti-phishing n'est **pas** un secret d'authentification : il
  sert à l'utilisateur à reconnaître les vrais e-mails de l'application.
  Ne jamais le demander pour se connecter, ne jamais le journaliser.
- Autorisations : routes d'écriture derrière l'authentification
  (`security.yaml` du projet créé, hors exemple) ; vérifier les rôles
  selon le besoin réel, principe du moindre privilège.
- Pagination : paramètres bornés côté repository, jamais de `findAll()`
  sans limite sur une liste exposée.
- Versions PHP / Symfony : placeholders `<version>`, décidées à
  l'interview ; les attributs Doctrine supposent une version récente.

## Limites

- Pas de `security.yaml`, pas de migration, pas d'inscription complète :
  ce sont des pièces du starter, pas de l'exemple.
- Exemple non testé : lancer `bin/phpunit` et les linters du projet
  après intégration, générer la migration et la relire avant exécution.

## Renvois

- Conventions : `symfony-convention`,
  `user-entity-symfony-node-convention`, `anti-phishing-memo-convention`,
  `authentication-convention`
- Skill : `symfony-crud-skill`
- Starter : `symfony-web-application-template`
