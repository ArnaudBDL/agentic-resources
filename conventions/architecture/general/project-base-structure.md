---
name: project-base-structure
description: Structure de base racine imposée pour tous les projets : docs/, docker/, .database/ (migrations/fixtures/seeds versionnés, builds ignorés), .github/, .ai/, app/ différent à chaque projet, app/assets/ pour tous les projets avec interface.
status: draft
maturity: experimental
---

# Convention — Structure de base d'un projet

Structure **imposée**, identique à la racine quel que soit le
projet ; seul `app/` diffère d'un projet à l'autre selon la stack.

```text
<projet>/
├── .ai/            contexte, cadrage, profil machine de l'agent
├── .database/      builds et artefacts de base de données
├── .github/        workflows CI/CD, agents et skills Copilot locaux
├── app/            code applicatif (différent à chaque projet)
│   └── assets/     sources front, pour tous les projets
├── docker/         conteneurs, rempli dès la génération
└── docs/           documentation humaine
```

## Règles

1. **`docs/`** : documentation humaine (démarrage, commandes,
   décisions). Jamais de code, jamais de notes d'agent (`.ai/`).
2. **`docker/`** : obligatoire dès la génération, jamais absent ni
   vide ; compose fonctionnel base de données et services,
   `.env.example` aligné, commande de démarrage documentée.
   Exception seulement si le brief tranche explicitement contre
   Docker, décision tracée.
3. **`.database/`** : emplacement racine de la base de données, au
   même niveau que `app/`, `.github/`, `.ai/` : `migrations/`,
   `seeds/`, `fixtures/` (**sources versionnées**) et les
   builds/artefacts (base construite, dumps de travail, **ignorés
   par Git** sauf décision tracée contraire). La base n'est
   **jamais buildée dans le fichier de démarrage** (`server.js` ou
   équivalent) **ni dans `app/` ni dans `src/`**.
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
   `scss/` (architecture découpée, voir convention SCSS),
   `images/`, `fonts/`, `video/`, `audio/`, `scripts/` lorsque
   nécessaire. Sources compilées/copiées vers le répertoire servi
   (`public/` ou équivalent) par Vite ou Webpack ; aucun CSS
   manuscrit dans le répertoire servi.
7. **Aucune bannière ni message de démonstration ou
   d'infrastructure dans l'interface**, même en démo, sur aucune
   page : pas de bandeau « démonstration locale », pas de message
   technique public (SMTP, base, environnement). Le caractère
   fictif se dit dans le README et les logs, jamais à l'écran.
8. Écart à cette structure : documenté et justifié dans `.ai/`
   (contrainte d'hébergement, fichier géré par le framework),
   jamais silencieux. Écart non documenté = bloquant.
