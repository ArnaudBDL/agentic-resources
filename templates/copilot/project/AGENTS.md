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
- `docker/` — obligatoire, jamais absent ni vide : compose fonctionnel base de données et services (application si pertinent), `.env.example` aligné, commande de démarrage documentée dans le README, base vérifiée démarrée.
- `docs/` — documentation humaine, ADR dans `docs/adr/`.
- `.ai/` — dossier de travail de l'agent : contexte, cadrage,
  notes, arbitrages ouverts. Pas un emplacement de chargement.
- `.github/instructions/` — règles scopées par chemin (`applyTo`).
- `.github/skills/` — procédures rejouables du projet.

## Règles non négociables

- Avant de développer, générer ou refondre : vérifier
  automatiquement les copies locales utilisées (clone local
  d'`agentic-resources` et ce projet) — branche et tête,
  retard/avance sur le distant, modifications locales non
  commitées, fichiers non suivis. Synchroniser sans risque ou
  signaler l'écart avant d'écrire ; jamais de travail sur une
  copie périmée en silence. Écart bloquant (conflit, modifications
  locales incompatibles) : arrêt documenté et question.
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
- Aucun fait ni version inventés : « à confirmer ».

- Vues serveur : `views/components/<composant>/`,
  `views/pages/site/<page>/` (dont `homepage/`),
  `views/pages/admin/<page>/`, `views/pages/errors/`,
  `views/layout/site/`, `views/layout/admin/` ; pas de `partials/`.
  Assets sources dans `assets/`, compilés vers `public/` (Vite ou
  Webpack, choix à l'initialisation). SCSS source obligatoire dans
  `assets/scss/main.scss`, compilé vers `public/css/` (`build:css`
  exécuté), jamais de CSS écrit à la main dans `public/` ; compilé =
  artefact en `.gitignore` par défaut (committé avec en-tête généré
  seulement si hébergement sans build, décision tracée) ; exception
  petit projet statique décidé à l'initialisation. Migrations SQL dans
  `database/migrations/`, hors `src/`. Configuration dans `config/`
  (routage lisible), `.env` + `dotenv` côté Node, fichier de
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

- Administration : TODO admin seule ou admin + manager (un seul espace, deux niveaux de rôles ; manager quotidien limité, admin complet ; menus filtrés par permission, contrôle serveur, jamais deux applications séparées).
- Avant livraison ou mise en production : agent
  `checklist-verifier` (`.github/agents/checklist-verifier.agent.md`)
  contre les checklists de la bibliothèque, rapport bloquant /
  non bloquant. Dans une exécution autorisée par le brief, boucle
  corrections des bloquants du périmètre + revérification jusqu'à
  checklist verte ou blocage réel documenté ; invoqué seul,
  corrections seulement après feu vert.

## Pointeurs## Pointeurs

- Cadrage et contexte : `.ai/` (lire l'état courant avant de
  reposer une question déjà tranchée).
- Décisions : `docs/adr/`. Documentation : `docs/`.
- Règles par stack : `.github/instructions/`.
