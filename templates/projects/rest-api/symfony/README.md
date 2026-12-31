# Template — API REST Symfony

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'API REST Symfony : contrôleurs fins, logique en services,
format d'erreur unique, pagination homogène, authentification sur
l'entité User imposée (login = adresse e-mail unique, mémo anti-phishing,
genre optionnel selon l'application). Aucune vue HTML : JSON uniquement.

## Arborescence du squelette

```text
composer.json  .env.dist
config/routes.yaml
src/Controller/Api/CatalogueController.php
src/Entity/User.php
src/Http/ApiErrorResponse.php  src/Http/Pagination.php
```

## Architecture imposée

- Contrôleurs fins : valider l'entrée, appeler un service, sérialiser la
  sortie. Aucune règle métier, aucune requête Doctrine dans un contrôleur.
- Services par domaine sous `src/Service/`, repositories Doctrine dédiés.
- Format d'erreur unique pour toute l'API :
  `{"error": {"code": "...", "message": "...", "details": {}}}` avec le
  statut HTTP adapté ; jamais de stack trace exposée au client.
- Pagination homogène : `?page=1&per_page=20` (plafond configurable),
  réponse `{"data": [...], "pagination": {"page": 1, "per_page": 20,
  "total": 0, "pages": 0}}`.
- Entité User : `email` unique = login, mot de passe haché par le
  composant Security, `antiPhishingMemo` (texte connu du seul utilisateur,
  retranscrit dans les e-mails de l'application, emplacement début/fin
  configurable par projet, renseigné dans l'espace profil, barre d'alerte
  tant qu'il est vide, inscription légère), `gender` nullable parmi
  femme / homme / non-binaire / autre / je préfère ne pas répondre,
  seulement si l'application le demande.
- Validation des DTO d'entrée avant tout traitement ; erreurs de
  validation dans le même format d'erreur, champ par champ.
- Versionnement de l'API dans l'URL (`/api/v1/...`) dès le départ.
- Documentation OpenAPI générée depuis le code, vérifiée en revue.

## Règles communes imposées

- Racine du projet créé : `.git/`, `.ai/`, `app/` en mono-application (par défaut) ou `apps/<nom>/` en multi justifié, `docker/`, `docs/`.
  Ce starter se place dans `app/` (mono) ou `apps/<nom>/` (multi justifié) sauf décision contraire
  consignée à l'interview de cadrage.
- Versions : choisies pendant l'interview, jamais figées ici. Remplacer
  chaque `<version>` par la version retenue, puis verrouiller (lockfile).
- Layouts (header, top bar, sidebar, footer, breadcrumb, drawer, loader)
  séparés des composants partagés (modal, toast, alerte, accordéon,
  carousel) quand l'application a une interface.
- SCSS par défaut ; CSS simple seulement si l'interview le retient pour un
  petit site statique.
- GitFlow maison : une branche par feature, merge dans `dev`, `main` =
  publication. Conventional Commits et Conventional Comments, SemVer et
  changelog, décisions en MADR, niveau ASVS/NIST selon le projet.
- Suivi des tâches sur GitHub, visible dans l'éditeur. Documentation légère :
  aide-mémoire des commandes dans `docs/`, pas de prose superflue.
- Génération non destructive : ne jamais écraser un fichier existant sans
  feu vert humain. Brief complet : push de `dev` et création des
  issues sans feu vert séparé ; publication `stage`/`main` et
  déploiement de production sur feu vert humain explicite.
- Aucun secret dans le dépôt : `.env.dist` avec clés vides seulement,
  valeurs réelles hors dépôt.
- Docker obligatoire dès la génération (`docker/` jamais absent ni
  vide ; exception seulement si le brief tranche explicitement contre
  Docker, décision tracée) : un fichier compose complet par
  environnement (dev, test, prod), pas de compose de base bricolé par
  surcharges successives.
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

## Commandes (à adapter après choix des versions)

```bash
composer install
php bin/console doctrine:migrations:migrate
symfony serve          # ou serveur PHP intégré en local
php bin/phpunit        # tests
```

## Décisions à trancher à l'interview

- Versions PHP / Symfony / base de données : `<version>` à remplacer.
- Authentification : session, jeton opaque ou JWT selon les clients.
- Genre demandé ou non ; emplacement du mémo anti-phishing dans les e-mails.
- Plafond de pagination et politique de tri/filtres autorisés.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.dist` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
