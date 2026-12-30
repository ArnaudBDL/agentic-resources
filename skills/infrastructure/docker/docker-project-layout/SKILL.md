---
name: docker-project-layout
description: structurer l'infrastructure Docker d'un projet en conteneurs et environnements séparés, avec entrypoints par environnement. utiliser pour initialiser ou réorganiser le Docker d'une application web multi-environnements.
---

# Docker Project Layout

## Objectif

Donner à un projet une infrastructure Docker lisible et reproductible,
où ce qui définit les conteneurs est séparé de ce qui définit
chaque environnement d'exécution.

Ce skill complète le skill Docker Compose générique : il fixe
l'arborescence, le nommage et les entrypoints.

## Arbitrage et préséance (défaut maison adaptable)

Ce layout est le modèle de référence maison pour les applications
web multi-environnements déployées via SSH/nginx : un `compose.yml`
complet par environnement et un nommage systématique
`projet__environnement__service`. En cas de conflit avec le skill
générique `skills/infrastructure/docker/docker-compose-environments/SKILL.md` sur
l'arborescence ou le nommage, le présent skill fait foi ; le skill
générique fait foi sur les principes Compose non couverts ici et
couvre le cas simple ou partagé (fichier commun + overrides).
Les secrets suivent `policies/security/secrets-hygiene.md`.

## Entrées

Selon le projet :

- les services nécessaires (application, serveur web, base de données…) ;
- les environnements à prendre en charge (dev, stage, main/prod) ;
- les différences réelles entre environnements ;
- les réseaux externes à rejoindre (reverse-proxy partagé) ;
- les variables et secrets attendus par environnement ;
- les policies de sécurité applicables.

## Instructions

### 1. Séparer conteneurs et environnements

```text
docker/
├── containers/
│   ├── nginx/
│   │   ├── Dockerfile
│   │   ├── conf.d/            # une conf par environnement
│   │   ├── entrypoint.sh      # dispatche selon ENV
│   │   └── entrypoint/        # dev.sh, stage.sh, main.sh
│   └── php/
│       ├── Dockerfile
│       ├── entrypoint.sh
│       └── entrypoint/
└── environments/
    ├── dev/compose.yml
    ├── stage/compose.yml
    └── main/compose.yml
```

- `containers/` définit les images : Dockerfile, configurations,
  entrypoints. Rien de spécifique à un serveur.
- `environments/` définit l'exécution : un `compose.yml` par
  environnement, qui assemble les conteneurs.
- Ne créer un environnement que s'il correspond à un usage réel.

### 2. Nommer de façon stable et explicite

- Projet Compose : `projet__environnement`.
- Conteneurs : `projet__environnement__service`.
- Réseaux internes : `projet__environnement__net`.
- Ces noms sont des interfaces : le reverse-proxy, les scripts
  et la documentation en dépendent. Les changer est un changement
  d'infrastructure, pas un renommage cosmétique.

### 3. Écrire des Dockerfiles lisibles

- Base épinglée par version (`php:8.4-fpm`, pas `php:latest`).
- Sections commentées : base, variables, paquets système,
  extensions, outils, entrypoint, healthcheck.
- Extensions et paquets limités au besoin réel de l'application,
  chacun justifié par un commentaire.
- Healthcheck qui mesure l'état réel du service.
- Aucun secret dans l'image : les secrets arrivent à l'exécution.

### 4. Dispatcher les entrypoints par environnement

- Un `entrypoint.sh` unique lit la variable `ENV` et exécute
  le script de l'environnement (`entrypoint/dev.sh`, `stage.sh`,
  `main.sh`).
- Les différences de démarrage vivent dans ces scripts,
  pas dans des Dockerfiles dupliqués.
- Échec explicite si `ENV` est inconnu : ne jamais démarrer
  avec un environnement deviné.

### 5. Composer chaque environnement

- Variables explicites dans le Compose (`ENV`, fuseau horaire,
  répertoire de travail), secrets fournis hors dépôt.
- Code monté en lecture seule lorsque le conteneur n'a pas
  à écrire dedans.
- Réseau interne du projet, plus le réseau externe du reverse-proxy
  pour le seul conteneur qui doit être exposé.
- `restart: unless-stopped` pour les environnements distants.
- En-tête de fichier documentant création des réseaux, démarrage,
  arrêt et accès : le compose.yml est aussi une documentation.

### 6. Valider

- `docker compose -f docker/environments/<env>/compose.yml config`
  pour chaque environnement modifié.
- Construire les images et vérifier les healthchecks lorsque
  l'environnement le permet.
- Rapporter les commandes réellement exécutées et leurs résultats.

## Contraintes

- Aucun secret versionné, y compris dans les confs et entrypoints ;
  les fichiers de secrets vivent uniquement sur le serveur.
- Ne pas publier de ports applicatifs en stage/production :
  l'exposition passe par le reverse-proxy.
- Ne pas dupliquer un Dockerfile par environnement.
- Respecter la policy d'hygiène des secrets applicable.

## Résultat attendu

- Arborescence `containers/` + `environments/` en place.
- Nommage stable des conteneurs et réseaux.
- Entrypoints dispatchés par `ENV`, échec explicite si inconnu.
- Chaque environnement validé par `docker compose config`.
