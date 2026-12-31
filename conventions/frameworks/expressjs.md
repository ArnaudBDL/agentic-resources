---
name: expressjs
description: Express.js
status: draft
maturity: experimental
---

# Express.js

Statut : draft / experimental.

## Périmètre et renvois

Cette convention couvre les applications Express.js, en particulier
les API HTTP/JSON : couches, authentification, validation, erreurs,
sécurité de base, configuration, tests et journalisation. La section
« Vues EJS » en fin de document couvre le rendu de vues côté serveur
lorsqu'il est utilisé.

Renvois (ne pas dupliquer leur contenu ici) :

- structure backend Node.js générique :
  `conventions/architecture/nodejs/backend-structure.md` ;
- identité et authentification (login = adresse e-mail unique,
  cycle de vie du compte) : `conventions/identity/authentication.md`
  et `conventions/identity/user.md` ;
- mémo anti-phishing (champ de l'entité User) :
  `conventions/identity/anti-phishing-memo.md` ;
- organisation des vues en général :
  `conventions/general/view-organization.md` ;
- flux Git (branche par feature, merge dans `dev`, `main` =
  publication) : `conventions/general/git-workflow.md`.

Les versions de Node.js et des dépendances sont choisies à
l'interview de cadrage du projet ; cette convention n'en fige aucune.

## Couches et casse des répertoires

Pour un **nouveau projet**, les répertoires de couches sous `src/`
prennent la forme capitalisée :

```text
project-root/
├── server.js          démarrage seul, aucune configuration
├── config/            déclaratif pur : app, database (paramètres),
│                      mail si e-mails, routes (tableau déclaratif)
├── database/          migrations/, fixtures/, seeds/ (par métier)
├── assets/            sources scss/, images/, fonts/, video/, audio/,
│                      scripts/ si nécessaire → compilées vers public/
├── src/
│   ├── app.js
│   ├── routing/       adaptateur : lit config/routes, branche Express
│   ├── Controllers/
│   ├── Middlewares/
│   ├── Validators/
│   ├── Services/
│   ├── Models/
│   └── Utils/
├── views/        (si rendu de vues : components/<composant>/,
│                  pages/site/<page>/, pages/admin/<page>/,
│                  pages/errors/, layouts/site/, layouts/admin/)
└── public/       (servi/compilé uniquement)
```

Dans un **projet existant**, préserver la casse et l'organisation
déjà établies (par exemple les formes minuscules `routes/`,
`controllers/`, `middleware/` de la structure générique) : ne jamais
renommer les répertoires au passage d'une fonctionnalité.

Ne créer que les couches réellement utilisées. Responsabilités :

- Routage : **déclaré en tableau dans `config/routes`** (méthode,
  chemin, nom, surface, gardes, référence `domaine.action`) ;
  l'adaptateur dans `src/` lit le tableau, résout les chaînes via
  le registre des contrôleurs et branche Express. Jamais de
  déclaration de routes dans `src/`, jamais de fonction de
  branchement (`app.get(...)`, `dotenv.config()`) dans `config/`.
- `Controllers/` : lit la requête validée, appelle le service,
  prépare la réponse (code HTTP, corps). Pas de logique métier ni
  de requêtes de persistance directes.
- `Middlewares/` : traitements transversaux du cycle HTTP —
  authentification, autorisation, validation, limitation de débit,
  gestion d'erreurs.
- `Validators/` : schémas de validation et de normalisation des
  entrées, un par ressource ou par opération.
- `Services/` : opérations métier et coordination de cas
  d'utilisation, sans dépendance aux objets `req`/`res` lorsque
  c'est évitable.
- `Models/` : modèles de persistance ou du domaine, selon la
  bibliothèque choisie au cadrage ; préciser dans le projet ce que
  « model » y désigne et ne pas confondre modèle métier et accès
  aux données.
- `Utils/` : uniquement des utilitaires techniques ciblés et
  nommés par leur rôle (formatage, pagination…). Jamais de
  fourre-tout métier : une responsabilité identifiable va dans un
  service.

Une même règle ne vit qu'à un endroit : pas de validation dupliquée
entre middleware et contrôleur, pas d'autorisation recopiée dans
chaque service.

## `app.js` exporté, `server.js` qui écoute

- `src/app.js` configure et assemble l'application (middlewares,
  routes, 404, middleware d'erreur en dernier) et **exporte**
  l'application sans ouvrir de port.
- `server.js`, à la racine, ne fait que **démarrer** : il charge la
  configuration depuis `config/` (valeurs sensibles via `.env` et le
  module `dotenv`), prépare les dépendances et démarre l'écoute HTTP.
  Aucun élément de configuration dans `server.js`, aucune logique
  métier. Le routage se déclare dans `config/routes…`, lisible pour
  vérifier toute la navigation.
- Les tests d'intégration HTTP importent l'app exportée et la
  frappent sans démarrer le serveur réel.

## Authentification et mots de passe

- Le login est l'adresse e-mail, unique (voir
  `conventions/identity/authentication.md`). Normaliser l'e-mail
  (minuscules, espaces retirés) avant stockage et avant recherche.
- Authentification API par JWT :
  - access token à durée de vie courte, transmis en
    `Authorization: Bearer <token>` ;
  - refresh token seulement si le projet en a besoin (durée,
    rotation, révocation et mode de stockage tranchés au cadrage) ;
  - secrets de signature hors dépôt, fournis par variables
    d'environnement, distincts par environnement ;
  - payload minimal : identifiant utilisateur et claims nécessaires,
    jamais de données sensibles (mot de passe, mémo anti-phishing…).
- Mots de passe hachés avec **Argon2id** (bcrypt en écart tracé si la stack l'impose),
  jamais stockés ni journalisés en clair, jamais renvoyés dans une
  réponse — le champ de hash est exclu de toute sérialisation.
- Le mémo anti-phishing est un champ de l'entité User, défini par
  `conventions/identity/anti-phishing-memo.md` : l'appliquer tel
  quel, ne pas le redéfinir ici, et ne jamais l'exposer dans une
  réponse API publique.
- Réponses d'authentification indiscernables : un login refusé ne
  dit pas si l'e-mail existe ou si le mot de passe est faux.
- Les endpoints d'authentification (inscription, login, reset)
  sont protégés par rate limiting (voir Sécurité).

## Validation des entrées

- Toute entrée externe est validée avant usage : corps JSON,
  paramètres de chemin, query string. Aucune donnée ne passe du
  réseau au service sans schéma.
- Un schéma par opération, dans `Validators/`, décrivant champs
  attendus, types, bornes et caractère obligatoire. Les champs
  inconnus sont rejetés ou ignorés explicitement — jamais recopiés
  tels quels dans un modèle (pas de mass assignment).
- Échec de validation : rejet `400` structuré, au format d'erreur
  stable ci-dessous, avec le détail par champ.
- Le contrôleur ne reçoit que des données validées et normalisées.

## Gestion d'erreurs centralisée

- Un seul middleware d'erreur, branché **en dernier** dans
  `app.js`. Les contrôleurs et services lèvent ou transmettent
  (`next(err)`) des erreurs typées portant un code HTTP et un code
  métier stable ; ils ne formatent pas eux-mêmes les réponses
  d'erreur.
- Format d'erreur stable, identique partout :

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Message lisible, sans détail interne.",
    "details": [{ "field": "email", "message": "..." }]
  }
}
```

  `details` est optionnel (validation). `code` est stable et
  documenté ; `message` peut évoluer.
- Aucune stack trace ni détail interne (requête SQL, chemin de
  fichier, message du driver) dans les réponses, en production
  comme ailleurs par défaut. Le détail va dans les journaux
  serveur, corrélé à la requête.
- Route inconnue : `404` JSON au même format, jamais la page HTML
  par défaut d'Express pour une API.

## Codes HTTP

- `200` lecture / mise à jour réussie, `201` création (avec la
  ressource créée), `204` suppression ou action sans corps.
- `400` validation, `401` non authentifié, `403` authentifié mais
  non autorisé, `404` ressource ou route introuvable, `409`
  conflit (unicité, état incompatible), `422` si le projet
  distingue erreur sémantique et erreur de validation — trancher
  au cadrage et s'y tenir.
- `429` rate limiting, `500` erreur interne imprévue (message
  générique).
- Ne pas renvoyer `200` avec un corps d'erreur.

## Pagination, tri, filtres

- Toute liste est paginée : paramètres `page`/`limit` (ou curseur
  si le cadrage le retient), `limit` borné par un maximum côté
  serveur, valeurs par défaut documentées.
- Réponse de liste : les éléments plus les métadonnées utiles
  (total, page, taille) dans une enveloppe stable.
- Tri et filtres sur liste blanche de champs autorisés uniquement ;
  jamais de nom de colonne ou d'opérateur repris tel quel de la
  query string.
- Les paramètres de pagination/tri/filtres passent par le même
  schéma de validation que le reste.

## Sécurité de base

- En-têtes de sécurité HTTP activés (bibliothèque dédiée choisie
  au cadrage, type helmet).
- CORS explicite : origines autorisées listées par configuration,
  jamais `*` avec des credentials, méthodes et en-têtes limités au
  nécessaire.
- Rate limiting au minimum sur les endpoints d'authentification ;
  étendre selon le cadrage.
- Limite de taille du corps JSON configurée explicitement.
- Aucune donnée sensible dans les réponses (hash de mot de passe,
  secrets, mémo anti-phishing, champs internes) ni dans les logs
  (mots de passe, tokens, en-tête `Authorization`).
- Autorisation vérifiée côté serveur sur chaque ressource, y
  compris le périmètre propriétaire en multi-tenant : un
  identifiant deviné ne donne pas accès aux données d'autrui.
- Dépendances tenues à jour ; audit de vulnérabilités dans le
  flux de travail du projet.

## Configuration

- La configuration vit dans **`config/`** (config de l'app,
  `config/routes…`) ; `server.js` ne fait que démarrer.
- Toute valeur sensible ou propre à l'environnement passe par
  variables d'environnement, chargées depuis `.env` par le module
  **`dotenv`** : port,
  environnement, URL de base de données, secrets et expirations
  JWT, origine CORS…
- `.env.dist` versionné, **clés seulement, valeurs vides** ;
  le `.env` réel n'est jamais commité.
- L'application échoue au démarrage, avec un message clair, si une
  variable obligatoire manque — pas de valeur par défaut silencieuse
  pour un secret.
- Aucun secret dans le code, les tests ou les exemples.

## Scripts npm

`package.json` expose au minimum :

- `start` : démarrage production (`node server.js`) ;
- `dev` : démarrage développement avec rechargement ;
- `test` : suite de tests ;
- `lint` : analyse statique.

Les outils derrière `dev`, `test` et `lint` sont choisis au
cadrage ; les noms de scripts, eux, sont stables.

## SOLID et DRY

`conventions/general/code-principles.md` : couches à
responsabilité unique (route → contrôleur → service →
repository), dépendances (base, e-mail, horloge) injectées ou
isolées aux bords plutôt qu'instanciées dans les services,
contrats petits entre couches. DRY : validation, constantes et
règles à un seul endroit ; extraction à la troisième occurrence,
pas d'abstraction prématurée.

## Tests

- Tests unitaires sur les services et validateurs (logique métier
  sans HTTP).
- Tests d'intégration HTTP sur l'app exportée par `src/app.js`
  (requêtes réelles contre l'application, sans port d'écoute
  manuel), couvrant au minimum : parcours nominal, validation
  `400`, authentification `401`/`403`, `404`, format d'erreur.
- Base de données de test isolée (base dédiée ou éphémère), jamais
  la base de développement ni celle de production ; données de
  test créées et nettoyées par les tests.
- Aucun secret réel dans les tests : valeurs de test dédiées,
  fournies par l'environnement de test.

## Journalisation

- Logs structurés (niveau, horodatage, contexte de requête),
  bibliothèque choisie au cadrage.
- Jamais de secret, mot de passe, token ou donnée personnelle
  superflue dans les logs.
- Les erreurs `500` sont journalisées avec leur stack côté serveur ;
  la réponse client reste générique.
- Niveau de log par environnement, via configuration.

## Vues serveur (EJS ou HTML : question d'initialisation)

Cette section ne concerne que les projets qui rendent des vues côté
serveur ; une API JSON pure l'ignore.

**EJS ou HTML se demande à l'initialisation**, jamais choisi en
silence : gabarits EJS (extension `.ejs`, ou `.html` interprété par
EJS) ou pages HTML. La réponse est tracée dans le profil du projet.

### Répertoire des vues

Le découpage imposé de `conventions/general/view-organization.md`
s'applique tel quel aux vues serveur Express :

```text
views/
├── components/<composant>/   un répertoire par composant partagé
├── pages/site/<page>/        dont pages/site/homepage/
├── pages/admin/<page>/       si admin retenue à l'initialisation
├── pages/errors/
└── layouts/site/  layouts/admin/
```

Pas de `partials/` : header/footer appartiennent au layout, le reste
partagé est un composant. Les assets sources vivent dans `assets/`
(`scss/`, `images/`, `fonts/`, `video/`, `audio/`, `scripts/` si
nécessaire), compilés/copiés vers `public/` par Vite ou Webpack
(choix à l'initialisation) ; `public/` ne contient que du servi.

Dans un projet existant, préserver le nom et l'organisation déjà établis.
Si les vues se trouvent dans un autre répertoire, configurer explicitement
leur chemin avec `app.set('views', ...)`.

### Extension des vues EJS

EJS utilise généralement l'extension `.ejs`. Un projet peut toutefois choisir
`.html` pour ses templates EJS. Dans ce cas, enregistrer explicitement le
moteur EJS pour cette extension et la définir comme moteur de vues Express :

```js
const ejs = require('ejs');

app.engine('html', ejs.renderFile);
app.set('view engine', 'html');
```

Les fichiers `.html` placés dans le répertoire des vues sont alors interprétés
par EJS ; ils ne sont pas servis comme des fichiers HTML statiques. Les fichiers
statiques restent dans le répertoire public de l'application.

Préserver l'extension déjà utilisée dans un projet existant. Ne pas imposer
`.ejs` ou `.html` sans tenir compte des conventions du projet et de la
configuration du moteur de rendu.

## Structure imposée, rendu, vues (complément bloquant)

- Racine : `docs/`, `docker/`, `.database/` (données de la base à
  la racine, volume ignoré par Git, aucune source versionnée ;
  migrations/fixtures/seeds dans `database/` racine ; **jamais
  buildée dans `server.js` ni dans `app/`**), `.github/`
  (workflows CI/CD obligatoires dès la
  génération, agents/skills Copilot copiés en local), `.ai/`,
  `app/` avec `app/assets/` (scss en partials découpés tokens /
  base / layouts / composants / pages, jamais un seul
  `styles.scss`).
- **Rendu** : question d'initialisation SSR seul / **SSR + API
  (défaut si API demandée ; le front SSR ne consomme pas l'API)** /
  SPA + API / API seule ; réponse au profil du projet.
- **EJS ou HTML** : question d'initialisation déjà posée, réponse
  respectée et vérifiée ; **défaut HTML** si brief muet et aucune
  décision contraire tracée.
- **Routes uniquement dans `config/routes`**, jamais `src/Routes`
  ni équivalent. **`config/` déclaratif uniquement** : aucune
  exécution, `config/database.*` déclare sans connecter ; connexion
  et exécution dans `src/` (bootstrap/services).
- **`src/` structuré** controllers/services/models obligatoire,
  jamais plat. **Tests découpés par domaine**, miroir du code,
  jamais un seul fichier.
- **Vues** : header/footer/sidebar/topbar/offcanvas/bottom-nav
  découpés dans `layouts/site/` et `layouts/admin/` ; pages
  `pages/site/<page>/`, `pages/admin/<page>/`, `pages/errors/`,
  nommage exact, jamais `views/layouts/page.*` unique.
- **Multilingue FR/EN imposé**, langue par défaut configurable,
  textes externalisés, aucun texte en dur, sélecteur de langue,
  `hreflang` aligné. Aucune bannière de démonstration ni message
  d'infrastructure dans l'interface, même en démo. Maquette
  fournie reprise (structure, mise en page, composants), écart
  documenté et justifié.
