---
name: declarative-config-and-routing
description: config/ déclaratif uniquement, aucune exécution ; routes uniquement dans config/routes ; exécution dans src/ (bootstrap, services).
status: draft
maturity: experimental
---

# Convention — Configuration déclarative et routage

## `config/` déclaratif uniquement, aucune exécution

- `config/` ne contient que **valeurs et déclarations** : objets,
  constantes, listes, correspondances. Aucun effet de bord à
  l'import : pas de connexion base de données, pas d'écoute réseau,
  pas d'écriture fichier, pas d'appel de service, pas de lecture
  qui échoue si l'environnement est absent au-delà des valeurs par
  défaut déclarées.
- Un fichier `config/database.*` déclare paramètres et options ;
  il **n'ouvre jamais la connexion**. La connexion s'ouvre dans
  `src/` (bootstrap / service dédié), explicitement, au démarrage.
- De même `config/app.*`, `config/mail.*`, etc. déclarent ; les
  services de `src/` exécutent. Secrets par l'environnement
  (`.env`, jamais commité), `.env.dist` à clés vides.

## Routes uniquement dans `config/routes`

- Toutes les routes se déclarent dans `config/routes` (fichier ou
  dossier `config/routes/` découpé par surface : site, admin, api
  si le volume l'exige). **Jamais `src/Routes`, `src/routes` ni
  équivalent** comme lieu de déclaration.
- La déclaration est lisible et vérifiable : méthode, chemin,
  contrôleur/action, nom de route, gardes. Toute la navigation du
  projet doit s'y retrouver ; une route cachée ailleurs est un
  défaut bloquant.
- Les contrôleurs vivent dans `src/` (couche controllers ou
  équivalent stack) ; la route les référence, elle ne contient pas
  la logique.
- Framework à routage par attributs/annotations imposé (ex.
  Symfony) : les attributs restent la déclaration du framework,
  mais un index lisible des routes est maintenu/généré et vérifié
  (`config/routes` ou commande de listage documentée) ; écart
  tracé au profil, jamais silencieux.

## `src/` structuré, jamais plat

Couches obligatoires selon la stack — `controllers/`,
`services/`, `models/` (ou équivalents : `Controller/`,
`Service/`, `Entity/`+`Repository/` en Symfony…) — présentes et
utilisées. Un `src/` plat, ou vidé de ses couches (logique dans
les routes, les vues ou le fichier de démarrage), est bloquant.
Le fichier de démarrage ne fait que démarrer (bootstrap).

## Arbre canonique de `config/`

```text
config/
├── app.*         paramètres de l'application (déclarés)
├── database.*    paramètres de connexion seulement, jamais de connexion
├── mail.*        paramètres d'envoi, si e-mails
└── routes.*      tableau déclaratif de routage
```

Autres fichiers par domaine seulement si besoin réel
(`config/<domaine>.*`), jamais de fichier vide de complaisance.
Aucune fonction de branchement, aucune logique, aucun effet de
bord à l'import dans `config/` : ni `dotenv.config()`, ni
`app.get(...)`, ni connexion, ni lecture qui échoue.

## Tableau de routage déclaratif

`config/routes.*` exporte un **tableau** ; chaque entrée déclare :

- `method` (GET, POST…), `path`, `name` (nom de route unique) ;
- `surface` : `site`, `admin` ou `api` ;
- `guards` : gardes déclarées (authentification, rôle, CSRF…) ;
- `controller` : référence en **chaîne `domaine.action`**,
  résolue par un **registre dans `src/`** — aucun import de
  contrôleur depuis `config/`.

Un adaptateur dans `src/` lit le tableau et branche le framework
(Express, routeur maison…). L'exécution vit dans `src/`, jamais
dans `config/`. Route absente du tableau = route inexistante.

## Contrôleur et modèle par domaine métier, dès la génération

- **Un fichier par domaine**, dès la génération, pas « quand le
  projet grandit » : `controllers/<domaine>.*`,
  `models/<domaine>.*`, service du même nom.
- **Même nom de domaine** dans routes (`domaine.action`),
  contrôleur, service, modèle et vues (`pages/site/<domaine>/`,
  `pages/admin/<domaine>/`).
- Site et admin sont des **surfaces séparées découpées par
  métier** dans chacune (`controllers/site/<domaine>.*`,
  `controllers/admin/<domaine>.*` ou équivalent stack) ; jamais
  un contrôleur monolithique par surface.
- L'**infrastructure** (connexion base, session store, mailer,
  adaptateur de routage) vit à part du métier et ne compte pas
  comme modèle.
