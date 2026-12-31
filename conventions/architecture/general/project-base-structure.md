---
name: project-base-structure
description: Structure de base racine imposée pour tous les projets : docs/, docker/ (containers/environments/scripts), .database/ (données de la base à la racine, ignorées par Git, jamais de source versionnée), .github/, .ai/, app/ différent à chaque projet, app/assets/ pour tous les projets avec interface.
status: draft
maturity: experimental
---

# Convention — Structure de base d'un projet

Structure **imposée**, identique à la racine quel que soit le
projet ; seul `app/` diffère d'un projet à l'autre selon la stack.

```text
<projet>/
├── .ai/            contexte, cadrage, profil machine de l'agent
├── .database/      données de la base (volume), ignorées par Git
├── .github/        workflows CI/CD, agents et skills Copilot locaux
├── app/            code applicatif (différent à chaque projet)
│   └── assets/     sources front, pour tous les projets
├── docker/         conteneurs, rempli dès la génération
└── docs/           documentation humaine
```

## Règles

1. **`docs/`** : documentation humaine (démarrage, commandes,
   décisions). Jamais de code, jamais de notes d'agent (`.ai/`).
   Profil reprise numéroté : `docs/pages/NN_slug.md` (00 à 19,
   `99_*` annexes et mémo commandes), index dans le README racine,
   visuels dans `docs/assets/` (voir convention documentation).
2. **`docker/`** : obligatoire dès la génération, jamais absent ni
   vide ; structure `containers/<rôle>/<technologie>/`
   (`Dockerfile`, `config/`, `scripts/`), `environments/compose.yml`
   et surcouches `compose.<environnement>.yml`, `scripts/` communs ;
   compose fonctionnel base de données et services,
   `docker/.env.dist` (propre à Docker) et `app/.env.dist`
   (application, vérité des variables partagées), commande de
   démarrage documentée
   et vérifiée. Détail : convention `docker` (devops). Exception
   seulement si le brief tranche explicitement contre Docker,
   décision tracée.
3. **`.database/`** : **données de la base de données à la racine**,
   au même niveau que `app/`, `.github/`, `.ai/` : répertoire monté
   en volume sur le répertoire de données du moteur par le service
   `database` de `docker/`, builds et artefacts compris,
   **entièrement ignoré par Git** (`.database/` dans le `.gitignore`
   de référence). **Aucune source versionnée dedans** : ni migrations,
   ni fixtures, ni seeds — ils vivent dans
   **`app/database/migrations/`**, **`app/database/fixtures/`**,
   **`app/database/seeds/`**, un fichier de fixtures et un
   fichier de seed par métier (format ORM si ORM, sinon SQL,
   rejouables sans doublon, jamais de données en dur, comptes
   fictifs de dev hachés) ; framework imposant un autre
   emplacement : écart documenté, hors `src/`. La base n'est **jamais buildée dans le fichier de
   démarrage** (`server.js` ou équivalent) **ni dans `app/` ni
   dans `src/`**.
4. **`.github/`** : `workflows/` CI/CD **obligatoire dès la
   génération, jamais absent** (voir convention GitHub Actions) ;
   `agents/` et `skills/` Copilot **copiés en local** dans le
   projet généré (emplacements natifs), jamais seulement référencés
   depuis la bibliothèque. Absence = bloquant à la vérification.
5. **`app/`** : mono-application par défaut, code directement
   dedans ; `apps/<nom>/` seulement en multi-applications justifié
   au cadrage. Son contenu suit la stack (voir conventions
   framework et backend), avec couches obligatoires
   controllers/services/models ou équivalent, jamais `src/` plat.
6. **`app/assets/` pour tous les projets** avec interface :
   `entries/` (points d'entrée du bundler, un par zone : site /
   administration), `controllers/` si Stimulus (ou équivalent),
   `scss/` (architecture découpée, voir convention SCSS),
   `images/`, `fonts/`, `video/`, `audio/`, `scripts/` lorsque
   nécessaire. Sources compilées/copiées vers le répertoire servi
   (`public/` ou équivalent) par Vite ou Webpack ; aucun CSS
   manuscrit dans le répertoire servi ; toute entrée référencée par
   une vue ou un gabarit de base est déclarée au bundler, et tout
   dossier copié par le bundler existe (vérifié, pas supposé).
7. **Aucune bannière ni message de démonstration ou
   d'infrastructure dans l'interface**, même en démo, sur aucune
   page : pas de bandeau « démonstration locale », pas de message
   technique public (SMTP, base, environnement). Le caractère
   fictif se dit dans le README et les logs, jamais à l'écran.
8. Écart à cette structure : documenté et justifié dans `.ai/`
   (contrainte d'hébergement, fichier géré par le framework),
   jamais silencieux. Écart non documenté = bloquant.
