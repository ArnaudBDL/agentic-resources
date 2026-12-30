# Symfony Web Application with Docker

## Purpose

Provide a reusable starting structure for a Symfony web application whose
application code and Docker infrastructure live in the same repository.

This resource is an architecture template, not a ready-to-run project. Add
only the services and files required by the target application, then validate
the resulting Dockerfiles and Compose configuration.

> **Note d'arbitrage (français).** L'arborescence Docker de ce
> template (fichier Compose commun + un fichier par environnement)
> est une variante, pas le modèle de référence maison. Pour un
> nouveau projet, suivre
> `skills/infrastructure/docker/project-layout/SKILL.md`
> (un `compose.yml` complet par environnement, nommage
> `projet__environnement__service`) ; ce template sera aligné lors
> d'une prochaine révision. Pour le code Symfony, voir la
> convention `conventions/frameworks/symfony.md`.

## Technologies

- Symfony and PHP-FPM.
- Docker Compose.
- Nginx as an optional HTTP proxy.
- A database and asset builder only when required by the application.

## Suggested structure

```text
project-root/
├── app/
│   └── # Symfony application
├── docker/
│   ├── containers/
│   │   ├── server/php/
│   │   │   ├── Dockerfile
│   │   │   ├── config/
│   │   │   └── scripts/
│   │   ├── proxy/nginx/
│   │   │   ├── Dockerfile
│   │   │   └── config/
│   │   ├── database/<engine>/   # Include only when the app needs a database
│   │   └── builder/<runtime>/   # Include only when assets need a builder
│   ├── environments/
│   │   ├── compose.yml
│   │   ├── compose.dev.yml
│   │   ├── compose.staging.yml
│   │   └── compose.production.yml
│   └── scripts/
└── docs/                         # Include when project documentation warrants it
```

The tree is illustrative. Framework-owned files remain inside the application
directory, and optional infrastructure directories should not be created
without a corresponding project need.

## Component responsibilities

### `app/`

Owns Symfony source code, framework configuration, dependency manifests and
application entry points.

### `docker/containers/`

Groups image definitions and container-specific configuration by runtime
responsibility. Keep service-specific setup with the service it configures.
Do not move application business logic into container scripts.

### `docker/environments/`

Keeps the shared Compose service definitions separate from environment
overrides. The shared file describes common services; each override contains
only the differences required by that environment.

Use the exact same file order when validating and starting a Compose
environment. Environment-specific variables and secrets must be supplied
through the project's approved mechanism, not committed as real values.

### `docker/scripts/`

Contains scripts shared by multiple containers or services. Keep
service-specific scripts under that service's container directory instead.

### `docs/`

Contains project documentation when a dedicated directory makes it easier to
find and maintain. Do not create an empty directory solely to match this
template.

## Adaptation and validation

Before using this structure:

1. Confirm that Symfony and PHP-FPM are the selected application runtime.
2. Choose only the proxy, database and builder services the application needs.
3. Define build contexts and file paths relative to the Compose files that use
   them.
4. Align the Compose `user`, Dockerfile `USER`, entrypoint operations and
   mounted-file permissions. Prefer build-time setup for image configuration
   that requires elevated privileges; do not run the application as `root` by
   default.
5. Ensure healthchecks target a command or endpoint that actually exists.
6. Keep internal services on private networks unless external access is
   required.
7. Validate each combined environment with `docker compose config`; build and
   start it only when authorized and when the required environment values are
   available.

This template does not prescribe database engines, ports, domains, external
networks, secret storage, PHP extensions or deployment topology. Select those
from the target project's requirements and existing conventions.
