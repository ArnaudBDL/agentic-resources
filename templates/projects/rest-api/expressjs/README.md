# Gabarit — API REST Express.js

Statut : draft / experimental.

Mode d'emploi du gabarit de démarrage d'une API HTTP/JSON
Express.js, conforme à `conventions/frameworks/expressjs.md`.
À utiliser avec le skill `skills/backend/nodejs/express-api/`.

## Avant de démarrer

Ce gabarit ne fige **aucune version** : Node.js et chaque
dépendance sont choisis à l'interview de cadrage du projet.
Dans `package.json`, les versions sont des placeholders
(`VERSION_A_CHOISIR_A_L_INTERVIEW`) : le fichier est un JSON
valide, mais **inutilisable tel quel pour installer** — c'est
assumé. Remplacer chaque placeholder par la version retenue au
cadrage, retirer les dépendances non retenues (par exemple le
refresh token ou une bibliothèque de validation précise), puis
installer.

De même, la base de données et sa bibliothèque de persistance,
la bibliothèque de validation, l'outil de test d'intégration et
le linter sont des choix de cadrage : le gabarit ne les impose
pas.

## Arborescence type

```text
project-root/
├── server.js                  écoute HTTP, aucune logique métier
├── package.json
├── .env.dist                  clés seulement, valeurs vides
├── .env                       réel, jamais commité
├── src/
│   ├── app.js                 assemble et exporte l'app, sans écouter
│   ├── Routes/                chemins, méthodes, branchements
│   ├── Controllers/           requête validée → service → réponse
│   ├── Middlewares/           auth, validation, erreurs, rate limit
│   │   ├── error-handler.js   fourni : format d'erreur stable
│   │   └── validate.js        fourni : validation par schéma
│   ├── Validators/            un schéma par opération
│   ├── Services/              logique métier, sans req/res
│   ├── Models/                persistance / domaine
│   └── Utils/                 utilitaires techniques ciblés
└── tests/                     unitaires + intégration HTTP sur l'app
```

Casse capitalisée pour un nouveau projet ; dans un projet
existant, préserver la casse déjà en place. Ne créer que les
répertoires réellement utilisés.

## Fichiers fournis

- `server.js` — squelette minimal : lit le port depuis
  l'environnement, démarre l'écoute. La connexion à la base de
  données et les vérifications de configuration obligatoire
  s'ajoutent ici, selon les choix de cadrage.
- `src/app.js` — squelette minimal : parsing JSON borné,
  en-têtes de sécurité, CORS explicite depuis la configuration,
  point de montage des routes (commenté), `404` JSON, middleware
  d'erreur branché en dernier. Exporte l'app sans écouter, pour
  les tests d'intégration HTTP.
- `src/Middlewares/error-handler.js` — middleware d'erreur
  central : format `{ "error": { "code", "message", "details"? } }`,
  aucune stack dans la réponse, détail journalisé côté serveur.
- `src/Middlewares/validate.js` — fabrique de middleware de
  validation : prend un schéma, rejette en `400` structuré,
  remplace les données par la valeur validée. Accepte un schéma
  exposant `safeParse`, `validate`, ou une fonction
  `(data) => ({ value, errors })` ; adapter à la bibliothèque
  retenue au cadrage.
- `.env.dist` — clés seulement, valeurs vides : `PORT`,
  `NODE_ENV`, `DATABASE_URL`, secrets et expirations JWT,
  origine CORS. Copier en `.env` et remplir hors dépôt ; ne
  jamais commiter de valeur réelle.
- `package.json` — scripts `start`, `dev`, `test`, `lint` et
  dépendances en placeholder (voir ci-dessus). Le script `test`
  utilise le lanceur intégré de Node ; le remplacer si le
  cadrage retient un autre outil.

## Mise en route

1. Copier le gabarit dans le nouveau projet.
2. Remplacer les placeholders de version dans `package.json`
   par les versions choisies à l'interview, ajuster la liste de
   dépendances aux choix de cadrage, installer.
3. Copier `.env.dist` en `.env`, remplir les valeurs hors
   dépôt (secrets générés pour l'environnement, jamais repris
   d'un autre projet).
4. Ajouter la première ressource en suivant le skill
   `express-api` : model → validator → service → controller →
   route → tests.
5. Vérifier : démarrage (`npm run dev`), `npm test`,
   `npm run lint`, parcours nominal et cas d'erreur (`400`,
   `401`, `404`) au format stable.

## Règles associées

- Convention : `conventions/frameworks/expressjs.md`.
- Identité : login = adresse e-mail unique, mémo anti-phishing
  champ de l'entité User — voir `conventions/identity/`
  (`authentication.md`, `user.md`, `anti-phishing-memo.md`).
- Git : branche par feature, merge dans `dev`, `main` =
  publication — voir `conventions/general/git-workflow.md`.
- Docker et CI : `docker/` obligatoire dès la génération, jamais
  absent ni vide, et workflow CI/CD GitHub Actions
  (`.github/workflows/`, lint/tests/build) présent dès la
  génération ; exception seulement si le brief tranche
  explicitement contre Docker ou la CI (décision tracée).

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
