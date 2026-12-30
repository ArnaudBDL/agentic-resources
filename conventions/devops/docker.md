---
name: docker
description: Structure docker imposée — containers par rôle et technologie, environments compose base et surcouches, scripts numérotés, .database volume racine, .env.dist racine ; obligatoire et rempli dès la génération.
status: draft
maturity: experimental
---

# Convention — Docker

`docker/` est **obligatoire dès la génération, jamais absent ni
vide**, pour tout projet avec base de données ou services.
Exception seulement si le brief tranche explicitement contre
Docker, décision tracée dans le plan et le README. Un `docker/`
absent, vide ou non démarrable est un défaut bloquant.

## Arborescence imposée

```text
docker/
├── containers/                  par rôle, puis par technologie
│   ├── server/<technologie>/    exécute l'application
│   ├── proxy/<technologie>/     reçoit HTTP, transmet au serveur
│   ├── builder/<technologie>/   compile les assets front
│   └── database/<technologie>/  moteur de base de données
│       ├── Dockerfile
│       ├── config/              configuration du conteneur
│       │                        (ex. conf.d/ du proxy par env)
│       └── scripts/             scripts numérotés d'amorçage
├── environments/
│   ├── compose.yml              base commune à tous les envs
│   ├── compose.dev.yml          surcouche développement
│   ├── compose.staging.yml      surcouche préproduction
│   └── compose.production.yml   surcouche production
└── scripts/
    └── entrypoint.sh            exécute les scripts numérotés du
                                 conteneur, puis la commande
```

- Un rôle = un dossier sous `containers/` ; la technologie retenue
  est un sous-dossier. Pas de catalogue d'alternatives vides
  (`.gitkeep` « au cas où ») : on ne crée que les conteneurs réels
  du projet, une alternative se crée quand elle est choisie.
- Chaque conteneur réel a son `Dockerfile` ; `config/` et
  `scripts/` n'existent que s'ils contiennent quelque chose.
- La base commune `environments/compose.yml` décrit les services,
  volumes et réseaux partagés ; chaque surcouche
  `compose.<environnement>.yml` ne porte que l'écart de son
  environnement (fichier d'environnement, conf proxy, ports
  exposés). Toute surcouche référencée par le README ou les
  commandes documentées existe dans le dépôt.

## Services de référence

- **`server`** : exécute l'application ; `app/` monté sur le
  répertoire de travail du conteneur ; dépend de `database`.
- **`proxy`** : reçoit HTTP(S), sert le répertoire public et
  transmet au `server` ; `app/` monté en lecture seule ;
  configuration par environnement dans
  `containers/proxy/<technologie>/config/` (un fichier par
  environnement, monté par la surcouche correspondante) ; blocage
  d'exécution de code dans les répertoires d'upload.
- **`builder`** : installe les dépendances front et compile les
  assets (`app/assets/` vers le répertoire servi) ; ne redémarre
  pas en boucle (`restart: "no"` ou profil dédié).
- **`database`** : moteur choisi à l'initialisation ; données dans
  **`.database/` à la racine du projet**, monté en volume sur le
  répertoire de données du moteur, **entièrement ignoré par Git**.
  Aucune source versionnée dans `.database/` : migrations,
  fixtures et seeds vivent à l'emplacement natif de la stack ou
  dans `database/` racine (voir `project-base-structure`).
- Réseaux : un réseau interne au projet ; un réseau reverse-proxy
  externe seulement si l'hébergement le demande, déclaré
  `external: true` et documenté.
- `restart: unless-stopped` pour les services durables ; healthcheck
  sur `database` (et `server` si l'image le permet) pour que les
  dépendances attendent un service prêt, pas seulement démarré.

## Images et Dockerfiles

- Versions épinglées et cohérentes : même version majeure partout
  où la même technologie apparaît (builder et serveur alignés),
  pas de tag flottant type `latest` ou variante sans version.
- Utilisateur non-root quand l'image le permet ; `root` seulement
  justifié et tracé (amorçage, droits sur volumes).
- Scripts d'amorçage numérotés (`00-`, `10-`, `12-`…) exécutés par
  l'entrypoint dans l'ordre, idempotents, en `set -euo pipefail` :
  réglages depuis l'environnement, installation du squelette si
  absent, génération des fichiers d'environnement applicatifs.
  Aucune valeur secrète en dur dans un script : tout vient de
  l'environnement.

## Environnement

- `.env.dist` **à la racine**, nom imposé du gabarit
  d'environnement, versionné,
  placeholders et valeurs nulles seulement, variables préfixées par
  domaine (`APP_`, `PROXY_`, `SERVER_`, `DATABASE_`, `MAILER_`…).
- `.env` racine ignoré par Git, créé depuis le modèle ; les
  surcouches compose chargent le fichier de leur environnement
  (`.env`, `.env.staging`…) sans jamais committer de valeurs
  réelles.
- Le `.env` applicatif dans `app/`, quand la stack en veut un, est
  généré depuis l'environnement racine ou local à la machine :
  la source de vérité est la racine, pas une copie divergente.
- Commande de démarrage documentée dans le README racine, avec
  `--env-file` et les fichiers compose de l'environnement visé,
  **exécutée et vérifiée** (base démarrée, application répond)
  avant livraison.
