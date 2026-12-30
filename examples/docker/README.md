# Exemple Docker — compose dev / prod, reverse-proxy, healthchecks

> **Statut : draft / experimental — non testé.**
> Fichiers d'illustration, jamais démarrés. Versions d'images
> `<version>` choisies à l'interview ; valider (`docker compose config`)
> et tester avant tout usage, déploiement sur feu vert humain.

## Ce que cet exemple illustre

L'organisation Docker d'un projet créé, à la racine imposée
(`.git`, `.ai`, `apps/`, `docker/`, `docs/`) : tout ce qui concerne les
conteneurs vit sous `docker/`, le code applicatif sous `apps/`.

La feature complète démontrée : une application web générique derrière
un reverse-proxy nginx, avec sa base de données, en deux environnements
qui partagent la même base de composition :

- **base** (`compose.yaml`) — services, réseaux, volumes, healthchecks ;
- **dev** (`compose.override.yaml`, chargé automatiquement) — code monté
  en volume, ports exposés pour déboguer, pas de redémarrage auto ;
- **prod** (`compose.prod.yaml`, chargé explicitement) — image construite,
  seul le reverse-proxy expose des ports, redémarrage, limites, logs bornés.

Points démontrés : healthchecks réels (`/health`, `pg_isready`) et
`depends_on: condition: service_healthy`, réseaux séparés (public /
interne), base de données jamais exposée en production, secrets par
variables d'environnement (`.env.example` à clés vides), utilisateur
non-root dans l'image, build multi-étapes.

## Arborescence

```text
docker/
├── compose.yaml            # base commune dev + prod
├── compose.override.yaml   # développement (automatique)
├── compose.prod.yaml       # production (explicite)
├── .env.example            # clés vides uniquement
├── app/Dockerfile          # image applicative multi-étapes
└── nginx/default.conf      # reverse-proxy vers l'application
```

Dans un projet créé, `apps/` contient le code ; le `Dockerfile` de
l'exemple suppose un contexte de build pointant sur `apps/app`
(placeholder à adapter à la stack retenue à l'interview).

## Comment lire cet exemple

1. `docker/compose.yaml` — les services et leurs relations.
2. `docker/compose.override.yaml` puis `docker/compose.prod.yaml` —
   ce qui change entre environnements, et seulement cela.
3. `docker/nginx/default.conf` — l'unique porte d'entrée en production.
4. `docker/app/Dockerfile` — comment l'image est construite.
5. `docker/.env.example` — les variables attendues, sans valeurs.

## Commandes (à adapter au projet créé)

```bash
# Développement (base + override automatique)
docker compose -f docker/compose.yaml up --build

# Production (base + prod explicite, jamais l'override)
docker compose -f docker/compose.yaml -f docker/compose.prod.yaml up -d --build

# Vérifier la composition fusionnée avant tout démarrage
docker compose -f docker/compose.yaml -f docker/compose.prod.yaml config
```

## Points de vigilance

- Aucun secret dans les fichiers compose ni dans l'image : variables
  d'environnement ou secrets Docker, `.env` jamais commité.
- En production, seule la porte du reverse-proxy est publiée ; base de
  données et application restent sur le réseau interne.
- TLS : terminé au reverse-proxy ou en amont selon le projet ; les
  certificats ne vivent pas dans le dépôt.
- Les volumes nommés portent les données ; une sauvegarde testée est
  un prérequis de production, hors périmètre de l'exemple.
- Épingler les images par version (`<version>`), jamais `latest` en prod.

## Limites

- Une seule application, une seule base : pas de file de messages,
  pas de cache, pas de réplicas — à ajouter selon le besoin réel.
- Exemple non testé : `docker compose config`, démarrage complet et
  healthchecks à vérifier sur la machine cible.

## Renvois

- Skills : `docker-project-layout-skill`,
  `docker-compose-environments-skill`, `nginx-reverse-proxy-skill`,
  `ssh-deployment-skill`
- Politique : `secrets-hygiene-policy`
