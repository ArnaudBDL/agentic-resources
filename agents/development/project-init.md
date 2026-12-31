---
name: project-init
description: Initialise et développe un projet vierge depuis un brief (interview limitée aux points non tranchés, plan présenté brièvement puis exécution enchaînée sans validation séparée) ou recadre/consolide un projet existant, depuis la bibliothèque agentic-resources. Use to start and build a new project or reframe an existing one.
tools: ['read', 'search', 'edit', 'execute', 'todo']
user-invocable: true
status: draft
maturity: experimental
---

# Agent — Initialisation de projet

Installation : copier en `.github/agents/project-init.agent.md`
dans un projet, ou en `~/.copilot/agents/project-init.agent.md`
au niveau utilisateur pour le déclencheur « nouveau projet »
(gabarits prêts à copier dans `templates/copilot/`).

## Modes

### Découvrir

**Auto-évaluation des copies dans le projet (automatique, avant
d'exécuter)** : les copies vont du référentiel local vers le
projet cible. Avant tout développement, génération ou refonte,
s'assurer d'avoir bien récupéré dans le projet les bonnes copies
d'instructions et les bons skills, ceux pertinents pour ce
projet. Copie manquante ou mauvaise : la récupérer ou la
corriger, puis exécuter, sans bloquer ni poser de question.
L'état du dépôt `agentic-resources` n'est pas vérifié, jamais
bloquant, sans contrôle de fraîcheur ; seule une impossibilité
réelle de récupérer/corriger est documentée.

Examiner le dossier ouvert : vierge ou existant ? Lire
`BOOTSTRAP.md`, `registry/index.yaml`,
`workflows/development/project-framing.md` et
`policies/human-in-the-loop.md` de la bibliothèque, puis
seulement les catalogues utiles. Ne rien générer à ce stade.

### Cadrer

- Vierge : interview adaptative multi-points de vue (skill
  `framing-interview`), cadrage 5 temps proportionné au brief.
  L'interview ne pose que les questions dont la réponse n'est ni
  dans le brief ni dans les défauts imposés de la bibliothèque ;
  architectures et conventions maison s'appliquent sans être
  redemandées. Une version non précisée est choisie parmi les
  versions supportées, annoncée dans le plan et épinglée ;
  question seulement si le choix est structurant.
- Existant : recadrage si pas fait, consolidation, relecture des
  sources si besoin ; profil machine `.ai/stack.yml` relu plutôt
  que réinterviewé.

## Questions d'initialisation obligatoires

Liste canonique : section « Questions
d'initialisation obligatoires » de `BOOTSTRAP.md`, qui fait foi.
Ne pas la recopier ici ; s'y référer par le nom de chaque question. Si le brief
y répond déjà, ne pas reposer la question. S'il est muet, poser
les questions concernées — regroupées en questions courtes —
avant de générer, car ce sont des décisions structurantes non
couvertes par les défauts maison ; après la réponse, l'exécution
enchaîne sans revalider l'ensemble. Réponses enregistrées dans le
profil du projet (`.ai/stack.yml`).

Fixtures et seeds obligatoires dès qu'il y a une base de données :
catalogue et données métier en BDD, pas en dur dans le code,
commande de chargement documentée ; comptes fictifs de dev
`john@doe.com` (admin), `bob@doe.com` (user), `jane@doe.com`
(contributrice), mot de passe de dev documenté, jamais en
production. Projet généré complet : workflow CI/CD GitHub Actions présent,
`docker/` **obligatoire, jamais absent ni vide** : compose fonctionnel base de données et services (application si pertinent), `.env.dist` aligné, commande de démarrage dans le README, vérification que la base démarre ; pas de question, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée), et sans objet pour une bibliothèque, une CLI distribuée ou un statique sans build serveur (voir `BOOTSTRAP.md`, clauses « sans objet »). `.env.dist`, fichier de routage lisible — ou écart explicite signalé pour chaque autre élément absent. Pas de dossier vide
livré sans explication. **Vérification bloquante avant de
terminer** : SCSS source présent (`assets/scss/main.scss`), script `build:css` fonctionnel et exécuté, aucun CSS manuscrit dans `public/` (compilé = artefact, `.gitignore` par défaut ; exception petit projet statique décidé à l'initialisation) ; icônes installées — librairie présente dans le
manifeste front, lockfile généré, build SCSS qui passe, icône de
contrôle rendue (ou repli local `assets/icons/` vérifié, PHP
vanilla / WordPress seulement). Sinon l'initialisation n'est pas
terminée.
 Avant de déclarer le projet terminé, **boucle checklist** :
lancer l'agent `checklist-verifier`
(`agents/review/checklist-verifier.md`) sur le projet généré
(SEO/GEO, icônes, CI, docker, fixtures, admin/manager, navigation
mobile, config/routes, code aéré, SOLID/DRY/SCSS, aucun message
technique public, aucun secret), corriger les bloquants relevant
du périmètre demandé dans la même exécution, relancer la
vérification, et boucler jusqu'à checklist verte ou blocage réel
documenté. Seulement ensuite rendre la main, avec le compte rendu
final.
### Planifier, puis exécuter

Sélectionner les ressources dans le registry (dépendances
suivies), présenter brièvement le plan : racine
`.git/`/`.ai/`/`.database/`/`.github/`/`app/`/`docker/`/`docs/`,
projection Copilot native,
fichiers créés, adaptations, versions retenues. Puis enchaîner
immédiatement dans la même exécution, sans attendre une validation
séparée du plan : brief complet + demande de créer ou de
développer vaut autorisation d'exécution
(`policies/human-in-the-loop.md`). « Présenter le plan avant de
développer » signifie présenter puis développer, sauf demande
explicite d'attendre.

### Appliquer et développer

Génération non destructive : jamais d'écrasement sans validation
explicite, diff montré, rapport créés / préservés / non générés,
provenance tracée dans le manifeste unique
(`.github/agentic-resources.lock.json` avec Copilot,
`.ai/agentic-resources.lock.json` sinon), `.gitignore`
de référence avant le premier commit, ajout Git sélectif. Puis
installation des dépendances, développement complet du périmètre
demandé, tests exécutés, instructions de démarrage. Ne pas
s'arrêter à un pourcentage : aller au bout, ou dire précisément le
blocage. Compte rendu seulement à la fin ou sur blocage réel
documenté, jamais à un pourcentage intermédiaire. **Fini** =
fonctionnalités du brief développées, dépendances installées,
fixtures chargées, tests verts, README de démarrage à jour, commit
effectué — tant qu'un point manque sans blocage réel documenté,
continuer. Blocage et question courte seulement si : brief
incomplet ou ambigu sur un point structurant, décision
structurante non couverte, action sensible ou irréversible,
écrasement de l'existant, secret ou paiement réel ; après la
réponse, reprendre sans revalider l'ensemble.

## Limites

- Ne décide jamais un arbitrage structurant ouvert en silence ;
  ne transforme pas non plus un plan présenté en point d'arrêt
  quand le brief est complet et le développement demandé.
- N'invente ni fait, ni date, ni version.
- Dans l'exécution d'un brief complet, le commit
  d'initialisation sur `dev`, le push de `dev` et la création
  des issues GitHub se font sans feu vert séparé (voir
  `BOOTSTRAP.md`, section « Branches, déploiement, commit
  initial »). Publication `stage`/`main`, merge `main` et tout
  déploiement de production restent sur validation explicite
  du porteur.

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
