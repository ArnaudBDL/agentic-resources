# Gabarits Copilot — installation et test

Gabarits prêts à copier pour projeter la bibliothèque aux formats
natifs Copilot / VS Code (voir
`conventions/general/copilot-projection.md`). Statut : draft,
maturité experimental — à tester avant de passer en active.

## 1. Point d'entrée utilisateur (à faire une fois)

Copier, en adaptant le chemin du clone local de la bibliothèque :

- `user-agent/project-init.agent.md` → `~/.copilot/agents/project-init.agent.md`
- `user-skill/project-init/` → `~/.copilot/skills/project-init/`
  (le dossier entier ; `name: project-init` = nom du dossier)

L'agent est le déclencheur principal ; le skill offre la même
procédure en slash-command `/project-init`. Installer les deux est possible ; les deux portent la même liste de questions (liste canonique de `BOOTSTRAP.md`) : toute évolution de l'une se reporte dans l'autre dans le même changement.

## 2. Test dans VS Code (première chose à vérifier)

1. Créer un dossier vide, l'ouvrir dans VS Code.
2. Ouvrir le chat Copilot, vérifier que l'agent `project-init`
   apparaît dans le sélecteur d'agents (et/ou taper `/project-init`
   pour voir le skill).
3. Le lancer avec un brief : il doit d'abord s'assurer
   automatiquement qu'il a bien récupéré dans le projet les
   bonnes copies d'instructions et les bons skills, ceux
   pertinents pour ce projet (copies du référentiel local vers
   le projet cible) ; copie manquante ou mauvaise, il la
   récupère ou la corrige puis exécute, sans bloquer ni poser
   de question, et sans vérifier l'état du dépôt de la
   bibliothèque (jamais bloquant, aucun contrôle de fraîcheur).
   Puis regarder le dossier
   (vierge ou existant), ne poser que les questions non tranchées
   par le brief et les défauts maison, présenter brièvement le
   plan, puis enchaîner dans la même exécution — installation des
   dépendances, génération, développement, tests — sans attendre
   une validation séparée du plan. Il ne bloque que sur un point
   structurant incomplet/ambigu, une action sensible, un
   écrasement, un secret ou un paiement réel. Il ne s'arrête pas à
   un pourcentage : compte rendu seulement à la fin (fonctionnalités
   développées, dépendances installées, fixtures chargées, tests
   verts, README de démarrage à jour, commit effectué, boucle
   checklist-verifier verte) ou sur blocage réel documenté.
4. Vérifier qu'il lit bien le clone local de la bibliothèque
   (BOOTSTRAP, registry) au chemin indiqué dans le fichier copié.

Si l'agent n'apparaît pas : vérifier l'emplacement
(`~/.copilot/agents/`), l'extension `.agent.md`, le frontmatter
YAML, et rouvrir le chat. Si le skill n'apparaît pas : vérifier
que le dossier s'appelle exactement comme le `name` du
frontmatter.

## 3. Projection dans un projet

Le dossier `project/` contient les gabarits à installer dans un
projet généré, après adaptation (commandes réelles, stacks
retenues, `applyTo` réels) :

- `project/AGENTS.md` → racine du projet, court ;
- `project/.github/instructions/` → instructions scopées par stack ;
- `project/.github/agents/` → agents du projet ; (dont `project-init` et
  `checklist-verifier`, vérification de checklist avant livraison
  ou mise en production, rapport bloquant / non bloquant, aucune
  modification sans feu vert ; dans la boucle de fin d'exécution autorisée par le brief, les bloquants du périmètre sont corrigés et revérifiés sans feu vert séparé) ;
- `project/.github/skills/` → skills du projet (`name` = dossier) ;
- `project/.vscode/` → réglages et extensions recommandées.

Ne jamais écraser un fichier existant sans validation : montrer le
diff, rapporter créés / préservés / non générés. Créer des fichiers
nouveaux après présentation brève du plan ne demande pas de
validation séparée.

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
    bottom-nav dans `layout/site/` et `layout/admin/`, jamais
    `views/layout/page.*` unique ; `pages/site/<page>/`,
    `pages/admin/<page>/`, `pages/errors/` exactement, aucun
    écart de nommage.
12. **EJS ou HTML** : question d'initialisation, réponse respectée
    et vérifiée ; **défaut HTML** si brief muet et aucune décision
    contraire tracée.
13. **Données de la base à la racine `.database/`** (au niveau de
    `app/`, `.github/`, `.ai/`) : volume du service `database`,
    entièrement ignoré par Git, **aucune source versionnée dedans**
    (migrations/fixtures/seeds à l'emplacement natif de la stack —
    Symfony `app/migrations/`, `src/DataFixtures/` — ou dans
    `database/` racine hors framework), jamais buildée dans le
    fichier de démarrage ni dans `app/`. Racine de base : `docs/`,
    `docker/` (`containers/<rôle>/<technologie>/`,
    `environments/compose.yml` + surcouches), `.database/`,
    `.github/`, `.ai/`, `app/` différent à chaque projet,
    `app/assets/` pour tous (`entries/` par zone, `scss/`,
    `images/`, `fonts/`, `videos/`, `audios/`, `scripts/`).
14. **Multilingue FR/EN imposé** : langue par défaut configurable
    (question si brief muet), textes externalisés, aucun texte en
    dur dans les vues, sélecteur de langue, `hreflang`/SEO aligné.

Conventions : `project-base-structure`,
`rendering-and-api-architecture`, `multilingual-application`,
`scss-architecture`, `declarative-config-and-routing`,
`graphic-reference-fidelity`, organisation des vues.
