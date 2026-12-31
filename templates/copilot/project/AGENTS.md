# TODO nom du projet — instructions pour les agents

TODO une phrase : ce qu'est le projet, pour qui.

## Commandes

```bash
TODO commande d'installation des dépendances
TODO commande de lancement en développement
TODO commande de tests
TODO commande lint / analyse statique
TODO commande build
```

## Carte des dossiers

- `app/` — TODO l'application (mono-application par défaut, code directement dans `app/`) ; en multi-applications justifié au cadrage : `apps/<nom>/` par application (`apps/web/`, `apps/api/`, `apps/mobile/`…). En mono, jamais `apps/` ni niveau `web/` inutile.
- `docker/` — obligatoire, jamais absent ni vide : compose fonctionnel base de données et services (application si pertinent), `.env.dist` aligné, commande de démarrage documentée dans le README, base vérifiée démarrée.
- `docs/` — documentation humaine, ADR dans `docs/adr/`.
- `.ai/` — dossier de travail de l'agent : contexte, cadrage,
  notes, arbitrages ouverts. Pas un emplacement de chargement.
- `.database/` — données de la base (volume du service database, entièrement ignoré par Git), à la racine, jamais dans `app/` ni dans le fichier de démarrage ; aucune source versionnée dedans : migrations/fixtures/seeds à l'emplacement natif de la stack ou dans `database/` racine.
- `.github/instructions/` — règles scopées par chemin (`applyTo`).
- `.github/agents/` — agents du projet. `.github/workflows/` — CI/CD obligatoire dès la génération.
- `.github/skills/` — procédures rejouables du projet.

## Règles non négociables

- Avant de développer, générer ou refondre : s'assurer
  automatiquement d'avoir bien récupéré dans ce projet les
  bonnes copies d'instructions et les bons skills, ceux
  pertinents pour ce projet (copies du référentiel local vers
  le projet). Copie manquante ou mauvaise : la récupérer ou la
  corriger, puis exécuter, sans bloquer ni poser de question.
  L'état du dépôt `agentic-resources` n'est pas vérifié, jamais
  bloquant, sans contrôle de fraîcheur ; seule une
  impossibilité réelle de récupérer/corriger est documentée.
- Ne jamais écraser un fichier existant sans diff montré et
  validation ; rapporter créés / préservés / non générés.
- Brief complet + demande de développer : présenter brièvement le
  plan puis enchaîner dans la même exécution (installation,
  génération, développement, tests, instructions de démarrage),
  sans validation séparée du plan. Blocage seulement si point
  structurant incomplet/ambigu, décision non couverte, action
  sensible/irréversible, écrasement, secret ou paiement réel.
  Ne pas s'arrêter à un pourcentage : aller au bout ou dire
  précisément le blocage. Compte rendu seulement à la fin ou sur
  blocage réel documenté. Fini = fonctionnalités du brief
  développées, dépendances installées, fixtures chargées, tests
  verts, README de démarrage à jour, commit effectué. Boucle
  checklist en fin d'exécution jusqu'à checklist verte ou blocage
  réel documenté, puis seulement rendre la main.
- Ajout Git sélectif, jamais d'ajout global aveugle ; contrôle
  secrets avant commit ; aucun secret dans le dépôt.
- Branches : une branche par feature, merge dans `dev` une fois
  validée, `main` uniquement pour la publication.
- Commits : Conventional Commits. Suivi : GitHub Issues/Projects.
- Login User = adresse e-mail unique, quelle que soit la stack.
- Mode : TODO construire (défaut) ou accompagner, choisi à
  l'initialisation ; accompagnement seulement si explicitement
  choisi, jamais supposé.
- Outil IA : TODO Copilot (agents/skills/instructions dans
  `.github/`) ou autre IA (tout dans `.ai/`) ;
  `.github/workflows/` CI/CD dans tous les cas.
- Sources aérées et documentées (blocs séparés, commentaire court
  en tête de bloc logique) ; maquette fournie : inventaire dans
  `.ai/` avant le front, passe de vérification et revue
  d'interface une fois la partie technique terminée, écarts
  listés.
- Aucun fait ni version inventés : « à confirmer ».

- Vues serveur : `app/views/components/<composant>/`,
  `app/views/pages/site/<page>/` (dont `homepage/`),
  `app/views/pages/admin/<page>/`, `app/views/pages/errors/`,
  `app/views/layouts/site/`, `app/views/layouts/admin/` ; pas de
  `partials/`. Assets sources dans `app/assets/`, compilés vers
  `app/public/` (Vite ou Webpack, choix à l'initialisation). SCSS
  source obligatoire dans `app/assets/scss/main.scss` en partials
  découpés, compilé vers `app/public/css/` (`build:css` exécuté),
  jamais de CSS écrit à la main dans `app/public/` ; compilé =
  artefact en `.gitignore` par défaut (committé avec en-tête généré
  seulement si hébergement sans build, décision tracée) ; exception
  petit projet statique décidé à l'initialisation. Migrations, fixtures et seeds dans
  `app/database/{migrations,fixtures,seeds}/`, un fichier par
  métier, hors `app/src/` et
  hors `.database/` (données de la base, ignorées par Git).
  Configuration déclarative dans `app/config/` (aucune exécution,
  aucune connexion BDD), routes uniquement dans
  `app/config/routes`, `.env` + `dotenv` côté Node, fichier de
  démarrage = démarrage seul. Code aéré, commentaire court en tête
  de bloc logique. Jamais de message d'infrastructure au visiteur,
  même en démo. Responsive obligatoire ; navigation mobile :
  TODO choix d'initialisation (offcanvas par défaut, barre de
  navigation basse selon l'application, ou les deux — barre =
  principal, offcanvas = reste). Icônes : TODO librairie choisie
  à l'initialisation (Tabler Icons par défaut ; une seule
  principale, SVG plutôt que police, icône décorative
  aria-hidden, action avec aria-label, jamais d'icône seule ;
  dépendance installée dans le package.json front, jamais note
  README ni CDN production sans décision). SEO/GEO : TODO niveau
  retenu (base par défaut) ; robots IA recherche vs entraînement
  selon décision client tracée ; mesure/publicité TODO outils
  retenus, consentement UE avant tout pixel, identifiants par
  l'environnement, jamais en dur. E-commerce : TODO oui/non ;
  si oui, stock propre ou dropshipping, fournisseurs/API,
  paiement (prestataires retenus, plusieurs en parallèle, choix
  utilisateur/client ; plusieurs fois oui/non ; crypto oui/non et
  règlement), livraison, TVA/pays selon la convention e-commerce,
  clés API en `.env` jamais commitées.

- Rendu : TODO architecture retenue (SSR seul / SSR + API / SPA + API / API seule) ; vues TODO EJS ou HTML (défaut HTML). Langue par défaut : TODO fr ou en (multilingue FR/EN imposé). API : TODO publique et/ou admin, documentation OpenAPI TODO. Champs d'inscription : TODO liste retenue.
- Administration : TODO admin seule ou admin + manager (un seul espace, deux niveaux de rôles ; manager quotidien limité, admin complet ; menus filtrés par permission, contrôle serveur, jamais deux applications séparées).
- Avant livraison ou mise en production : agent
  `checklist-verifier` (`.github/agents/checklist-verifier.agent.md`)
  contre les checklists de la bibliothèque, rapport bloquant /
  non bloquant. Dans une exécution autorisée par le brief, boucle
  corrections des bloquants du périmètre + revérification jusqu'à
  checklist verte ou blocage réel documenté ; invoqué seul,
  corrections seulement après feu vert.

## Pointeurs

- Cadrage et contexte : `.ai/` (lire l'état courant avant de
  reposer une question déjà tranchée).
- Décisions : `docs/adr/`. Documentation : `docs/`.
- Règles par stack : `.github/instructions/`.

## Corrections bloquantes — structure et complétude (retour de test)

Chacun de ces points est **bloquant à la checklist verifier** :
présent et conforme, ou écart documenté et justifié tracé au
profil ; sinon l'initialisation n'est pas terminée.

1. **Aucune bannière ni message de démonstration ou
   d'infrastructure dans l'interface**, même en démo, sur aucune
   page. Le caractère fictif se dit dans le README et les logs.
2. **Maquette/référence graphique fournie = contrainte vérifiable
   renforcée** : structure, mise en page, composants repris ;
   écart documenté et justifié ; jamais ressemblance de loin.
3. **Architecture de rendu demandée à l'initialisation** : SSR
   seul, **SSR + API (défaut si API demandée ; le front SSR ne
   consomme pas l'API)**, SPA + API, API seule. Réponse au profil.
4. **`.github/workflows/` CI/CD obligatoire dès la génération**,
   jamais absent.
5. **SCSS en partials découpés** (tokens, base, layouts,
   composants, pages), jamais un seul `styles.scss` monolithique.
6. **Routes uniquement dans `config/routes`**, jamais
   `src/Routes` ni équivalent.
7. **`config/` déclaratif uniquement, aucune exécution** : pas de
   connexion BDD, pas d'effet de bord ; exécution dans `src/`
   (bootstrap/services).
8. **`src/` structuré** controllers/services/models (ou équivalent
   stack) obligatoires, jamais plat ni vidé de ses couches.
9. **Bonnes copies d'instructions et bons skills récupérés dans
   le projet** : ceux pertinents pour ce projet, copiés depuis le
   référentiel local vers le projet généré (`.github/agents/`,
   `.github/skills/` ou emplacements natifs). Copie manquante ou
   mauvaise : l'agent la récupère ou la corrige puis exécute,
   sans bloquer ni poser de question ; l'état du dépôt
   `agentic-resources` n'est pas vérifié, jamais bloquant.
10. **Tests découpés par domaine/fonctionnalité**, miroir du code,
    jamais tous en un seul fichier.
11. **Vues découpées** header/footer/sidebar/topbar/offcanvas/
    bottom-nav dans `layouts/site/` et `layouts/admin/`, jamais
    `views/layouts/page.*` unique ; `pages/site/<page>/`,
    `pages/admin/<page>/`, `pages/errors/` exactement, aucun
    écart de nommage.
12. **EJS ou HTML** : question d'initialisation, réponse respectée
    et vérifiée ; **défaut HTML** si brief muet et aucune décision
    contraire tracée.
13. **Données de la base à la racine `.database/`** (au niveau de
    `app/`, `.github/`, `.ai/`) : volume du service `database`,
    entièrement ignoré par Git, **aucune source versionnée dedans**
    (migrations/fixtures/seeds dans `app/database/{migrations,fixtures,seeds}/`, un fichier par métier), jamais buildée dans le
    fichier de démarrage ni dans `app/`. Racine de base : `docs/`,
    `docker/` (`containers/<rôle>/<technologie>/`,
    `environments/compose.yml` + surcouches), `.database/`,
    `.github/`, `.ai/`, `app/` différent à chaque projet,
    `app/assets/` pour tous (`entries/` par zone, `scss/`,
    `images/`, `fonts/`, `video/`, `audio/`, `scripts/`).
14. **Multilingue FR/EN imposé** : langue par défaut configurable
    (question si brief muet), textes externalisés, aucun texte en
    dur dans les vues, sélecteur de langue, `hreflang`/SEO aligné.

Conventions : `project-base-structure`,
`rendering-and-api-architecture`, `multilingual-application`,
`scss-architecture`, `declarative-config-and-routing`,
`graphic-reference-fidelity`, organisation des vues.

- Questions d'initialisation : renvoi à `BOOTSTRAP.md` de la bibliothèque (source unique), jamais recopiées ici.
