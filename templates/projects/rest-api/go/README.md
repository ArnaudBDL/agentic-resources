# Template — API REST Go

> Statut : draft / experimental — starter non testé. À valider sur un
> projet réel avant de le considérer comme fiable. Aucune version n'est
> figée : tous les `<version>` se remplacent à l'interview de cadrage.

Starter d'API REST en Go, bibliothèque standard d'abord : routage
`net/http`, handlers fins, format d'erreur et pagination homogènes,
configuration par variables d'environnement. Aucune dépendance imposée :
tout ajout se décide à l'interview et se justifie.

## Arborescence du squelette

```text
go.mod  .env.dist
cmd/api/main.go
internal/config/config.go
internal/httpapi/{router.go,response.go,catalogue.go}
```

## Architecture imposée

- `cmd/api/main.go` : point d'entrée mince (config, serveur, arrêt propre
  sur signal). Aucune logique métier.
- `internal/httpapi/` : routage, handlers fins, réponses JSON, format
  d'erreur unique `{"error": {"code", "message", "details"}}`.
- `internal/config/` : lecture et validation de l'environnement au
  démarrage ; échec immédiat si une variable requise manque.
- Domaines métier sous `internal/<domaine>/`, interfaces côté consommateur,
  pas de package `utils` fourre-tout.
- Pagination : `?page=1&per_page=20` plafonnée, enveloppe
  `{"data": [...], "pagination": {...}}` identique aux autres starters.
- Timeouts serveur explicites (lecture, écriture, idle), taille de corps
  de requête limitée, en-têtes de sécurité de base.
- Journalisation structurée (`log/slog`), jamais de secret journalisé.
- Tests : handlers testés avec `httptest`, logique métier en tests unitaires.
- Versionnement `/api/v1/...` dès le départ.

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
go run ./cmd/api
go test ./...
go vet ./...
go build -o bin/api ./cmd/api
```


## Socle front / back / sécurité — checklist du starter

Prose et points de contrôle seulement, squelette draft. Détail
dans les conventions, jamais recopié :
`conventions/general/frontend-experience.md`,
`conventions/general/backend-services.md`,
`conventions/general/security.md`,
`conventions/identity/authentication.md`,
`conventions/general/multilingual-application.md`. Clause
« sans objet » selon le type de projet (BOOTSTRAP).

- [ ] **Questions d'initialisation canoniques de `BOOTSTRAP.md`** si brief muet, ordre
  canonique `BOOTSTRAP.md` (dont admin global/manager limité en
  question regroupée si comptes/back-office, recherche,
  notifications, PWA, protection des données, passkeys) —
  référencées, jamais recopiées.
- [ ] **CI** `.github/workflows/ci.yml` projetée à la racine
  (feature → `dev` → `stage` → `main`, install reproductible,
  lint/vet, tests par domaine, audit, scan secrets à brancher,
  publication sur feu vert humain) ; compose `.yml` uniquement
  si service Docker ; `layouts/` pluriel et `public/` plat
  seulement si interface servie.

- [ ] **Sans objet API seule** : Bootstrap SCSS, thème
  dark/light/système, cookie consent, sélecteur de langue,
  SEO/GEO, PWA et accessibilité d'interface sont portés par le
  front consommateur ; l'API fournit les données (head/OG/JSON-LD,
  sitemap, miniatures/`srcset`) sans les dupliquer.
- [ ] **Contrat** : config déclarative, routes lisibles
  domaine.action, contrôleurs/handlers fins un fichier par
  domaine, erreurs homogènes 401/403/404/405/500 (+ CSRF si
  authentification par cookie), messages d'erreur FR/EN par
  domaine (`translations/errors.fr.yml` / `.en.yml`) si exposés
  à l'utilisateur, pagination/filtres/tri dans l'URL.
- [ ] **Données** : `app/.env.dist` séparé de `docker/.env.dist` ;
  migrations/fixtures/seeds `app/database/`, un fichier par
  domaine, comptes fictifs de dev documentés, jamais en prod.
- [ ] **Upload** : validation serveur, stockage isolé hors
  webroot exécutable, miniatures/variantes pour `srcset`.
- [ ] **Comptes** si retenus : login e-mail unique, indicateur
  de force côté front, 2FA TOTP, Google/Apple d'office sans
  doublon silencieux, passkeys question « Passkeys », mémo anti-phishing
  dans les e-mails, mot de passe compromis k-anonymat, Argon2id.
- [ ] **Données personnelles** question « Protection des données personnelles » (défaut oui si
  comptes) : chiffrement champ par champ clé hors base, index
  aveugle HMAC e-mail, minimisation.
- [ ] **Back** : file de tâches/cron, journal d'audit,
  sauvegardes chiffrées hors serveur testées, PDF à la volée
  depuis données figées, API publique versionnée et webhooks
  signés si demandés (question « API publique et/ou API admin »), recherche plein texte par la
  base d'abord (question « Recherche », autocomplétion), notifications
  question « Notifications in-app ».
- [ ] **Sécurité** : en-têtes, sessions durcies si cookie,
  rate limit/anti-bot auth, tests IDOR, CI audit + scan
  secrets, SPF/DKIM/DMARC si e-mails, `security.txt` +
  procédure d'incident.

## Décisions à trancher à l'interview

- Version Go : `<version>` à remplacer dans `go.mod`.
- Routeur : bibliothèque standard ou routeur externe justifié.
- Base de données et accès (SQL direct, query builder) si besoin.
- Authentification : jeton opaque, JWT ou session selon les clients.

## Vérification avant premier commit

- [ ] Tous les `<version>` remplacés, lockfile généré et commité.
- [ ] `.env` réel hors dépôt, `.env.dist` clés vides seulement.
- [ ] Branche `dev` créée, `main` réservée à la publication.
- [ ] Aide-mémoire commandes créé dans `docs/`.
- [ ] Application démarre en local et page/endpoint de démonstration répond.
- [ ] Aucun secret, aucun identifiant réel dans les fichiers générés.
