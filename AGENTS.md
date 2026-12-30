# Instructions pour les agents — agentic-resources

## Nature du dépôt

Bibliothèque centralisée de ressources agentiques réutilisables
(agents, skills, workflows, conventions, policies, templates,
schémas, registry). Ce n'est pas une application, et le dépôt
n'exécute pas lui-même les workflows qu'il décrit.

Point d'entrée du processus d'initialisation d'un projet :
`BOOTSTRAP.md`. Catalogue des ressources : `registry/index.yaml`,
puis un catalogue par famille.

## Carte

- `agents/`, `skills/`, `workflows/` : rôles, procédures, processus.
- `conventions/` : règles par domaine et par stack.
- `policies/` : gouvernance (validation humaine, secrets,
  génération non destructive, baseline sécurité).
- `templates/` : gabarits installés dans les projets, dont
  `templates/copilot/` (projection aux formats natifs Copilot).
- `schemas/` : contrats machine (profil projet, registry…).
- `registry/` : découverte et dépendances ; une ressource qui
  n'y est pas n'est pas sélectionnable.

N'annoncer une famille que si elle contient au moins une ressource.

## Règles de contribution

- Exemples génériques uniquement : aucun projet réel cité par son
  nom dans une ressource commune.
- Ne jamais copier un fichier source tel quel : générer un fichier
  neuf à partir de la matière.
- Honnêteté d'état : stub déclaré, skill générique déclaré,
  préparé ≠ publié, codé ≠ terminé ; aucun fait ni date inventés.
- Statuts `draft` / maturité `experimental` par défaut ; passer en
  `active` est la décision du mainteneur.
- Skill : `name` du frontmatter = nom du dossier, description
  quoi + quand (FR et EN). Agent : frontmatter natif
  (`description`, `tools` restreints), installé en
  `.github/agents/<nom>.agent.md`.
- Toute ressource ajoutée, déplacée ou retirée met à jour le
  registry dans le même changement : identifiant unique,
  dépendances déclarées et existantes.
- Suppression d'une ressource : retirer l'entrée du registry et
  vider le fichier en y laissant un commentaire
  `TODO: supprimer le fichier`, pour que le mainteneur le retrouve.
- Ne pas ajouter de logiciel, script de maintenance ou pipeline CI
  pour ce dépôt sans demande explicite du mainteneur. Les outils
  destinés aux projets utilisateurs restent des ressources.

## Règles que la bibliothèque impose aux projets

- Racine d'un projet créé : `.git`, `.ai`, `app` (mono) ou
  `apps` (multi), `docker`, `docs`. Mono-application par défaut :
  `app/` au singulier, code directement dedans (`app/src`,
  `app/public`, `app/config`, `app/database`, `app/assets` selon
  la stack) — en mono, jamais `apps/` ni `apps/web/`, jamais un
  niveau `web/` inutile. Multi-applications seulement si le
  cadrage le justifie (front/API séparés, mobile, workers) :
  alors `apps/<nom>/` pour chacune (`apps/web/`, `apps/api/`,
  `apps/mobile/`…), question à l'initialisation
  si le brief est muet et qu'un doute réel existe. `.ai/` = dossier de travail de l'agent ; ce que Copilot
  charge vit aux endroits natifs (`AGENTS.md` court, instructions
  scopées `applyTo`, skills/agents natifs).
- Vérification des copies locales : avant un développement, une
  génération ou une refonte, l'agent vérifie automatiquement les
  copies locales utilisées (clone local d'`agentic-resources` et
  projet cible) : branche et tête, retard/avance sur le distant,
  modifications locales non commitées, fichiers non suivis. Il
  synchronise sans risque ou signale l'écart avant d'écrire ;
  jamais de travail sur une copie périmée en silence. Écart
  bloquant (conflit, modifications locales incompatibles) : arrêt
  documenté et question. Copie périmée non signalée = bloquant à
  la checklist (`policies/human-in-the-loop.md`).
- Génération non destructive : jamais d'écrasement sans validation
  explicite, plan et diff présentés avant application, rapport
  créés / préservés / non générés.
- Exécution : brief complet + demande de créer/développer = plan
  présenté brièvement puis enchaînement immédiat dans la même
  exécution (installation, génération, développement, tests,
  instructions de démarrage), sans validation séparée du plan.
  Blocage seulement si brief incomplet/ambigu sur un point
  structurant, décision structurante non couverte, action
  sensible/irréversible, écrasement, secret ou paiement réel
  (`policies/human-in-the-loop.md`). Compte rendu seulement à la
  fin ou sur blocage réel documenté, jamais à un pourcentage
  intermédiaire. Fini = fonctionnalités du brief développées,
  dépendances installées, fixtures chargées, tests verts, README
  de démarrage à jour, commit effectué. Boucle checklist en fin
  d'exécution : verifier, corrections des bloquants du périmètre,
  revérification, jusqu'à checklist verte ou blocage réel
  documenté, puis seulement rendre la main. Compte rendu seulement à la
  fin ou sur blocage réel documenté, jamais à un pourcentage
  intermédiaire. Fini = fonctionnalités du brief développées,
  dépendances installées, fixtures chargées, tests verts, README
  de démarrage à jour, commit effectué. Boucle checklist en fin
  d'exécution : verifier, corrections des bloquants du périmètre,
  revérification, jusqu'à checklist verte ou blocage réel
  documenté, puis seulement rendre la main. Compte rendu seulement à la
  fin ou sur blocage réel documenté, jamais à un pourcentage
  intermédiaire. Fini = fonctionnalités du brief développées,
  dépendances installées, fixtures chargées, tests verts, README
  de démarrage à jour, commit effectué. Boucle checklist en fin
  d'exécution : verifier, corrections des bloquants du périmètre,
  revérification, jusqu'à checklist verte ou blocage réel
  documenté, puis seulement rendre la main.
- Login User = adresse e-mail unique, quelle que soit la stack.
- Principes de code, tous projets : **SOLID** décliné par stack
  sans dogme, **DRY** sans abstraction prématurée (règle de
  trois, source unique de vérité), **SCSS source obligatoire**
  dans `assets/scss/` (`main.scss`), compilé vers `public/css/`
  (`build:css` exécuté), jamais de CSS écrit à la main dans
  `public/` ; compilé = artefact en `.gitignore` par défaut,
  commité avec en-tête « généré » seulement si hébergement sans
  build (décision tracée) ; exception petit projet statique décidé
  à l'initialisation. **Bonnes pratiques SCSS**
  (jetons, partials, imbrication limitée, nommage, pas de
  valeurs en dur répétées, ordre des imports) —
  `conventions/general/code-principles.md`.
- `.gitignore` de référence avant le premier commit ; ajout Git
  sélectif ; contrôle secrets avant commit.
- Versions des stacks : précisées par le brief ou choisies parmi
  les versions supportées, annoncées dans le plan et épinglées ;
  question à l'interview seulement si le choix est structurant.
  Jamais en silence.

- Questions d'initialisation obligatoires si le brief est muet :
  admin nécessaire ? admin seule ou admin + manager ? (défaut : admin présumée, évaluer et demander ; un seul espace deux niveaux de rôles — manager métier quotidien limité, admin CRUD complets/workflows/configurations — menus filtrés par permission, contrôle serveur, jamais deux applications ; les deux dès utilisateurs métier non techniques, admin seule petit projet mono-utilisateur ; détail `conventions/general/admin-manager.md`),
  interview des métiers à démarrer ou non, EJS ou HTML (vues serveur
  Node), Vite ou Webpack pour `assets/` → `public/`, champs du
  formulaire de création de compte (si comptes), version API de la
  partie publique et de l'admin avec documentation OpenAPI (upload
  multipart si fichiers), navigation mobile si interface web
  (offcanvas par défaut ; barre de navigation basse selon
  l'application, en plus ou à la place ; coexistence possible —
  barre = principal, offcanvas = reste), librairie d'icônes si
  interface (Tabler Icons en principale par défaut ; Remix Icon,
  Lucide, Phosphor en alternatives selon le style ; une seule
  principale par projet, SVG plutôt que police, jamais d'icône
  seule sans texte ni `aria-label` ; interface web + SCSS
  compilé = compilateur front et `package.json`, librairie en
  dépendance installée, jamais note README ni CDN production
  sans décision). Brief complet qui tranche : ne pas reposer,
  enchaîner. Détail : `BOOTSTRAP.md` et
  `conventions/general/icon-library.md`., SEO/GEO si pages publiques
  (niveau : base par défaut ; robots IA recherche vs entraînement,
  choix explicite du client ; publicité Meta/TikTok/Google, mesure
  GA4, consentement UE avant tout pixel — sans préférence, base
  sans mesure ni publicité ; détail
  `conventions/general/seo-geo.md`), mono-application ou multi-applications ? (mono par défaut, `app/` direct ; multi seulement justifié au cadrage, `apps/<nom>/`), projet e-commerce ? (si oui :
  stock propre ou dropshipping, fournisseurs/API, paiement
  (prestataires retenus, plusieurs en parallèle, choix
  utilisateur/client ; plusieurs fois oui/non ; crypto oui/non et
  règlement), livraison, TVA/pays ; socle
  `conventions/general/ecommerce.md`)
- Fixtures et seeds obligatoires si base de données : catalogue et
  données métier en BDD, pas en dur dans le code, commande de
  chargement documentée ; comptes fictifs de dev `john@doe.com`
  (admin), `bob@doe.com` (user), `jane@doe.com` (contributrice),
  mot de passe de dev documenté, jamais en production.
- Projet généré complet : CI/CD GitHub Actions présent, `docker/`
  **obligatoire dès la génération, jamais absent ni vide** (compose
  fonctionnel base de données et services, application si pertinent
  selon la stack, `.env.example` aligné, commande de démarrage
  documentée dans le README, vérification que la base démarre ; pas
  de question d'initialisation, défaut présent, exception seulement
  si le brief tranche explicitement contre Docker, décision
  tracée), `.env.example`, routage lisible — ou écart explicite
  signalé pour les autres éléments.
  Jamais de message d'infrastructure au visiteur, même en démo.

## Validation

Avant de terminer : registry cohérent (identifiants uniques,
dépendances existantes, schéma respecté), grep anti-noms de
projets et anti-secrets sur les fichiers touchés, contradictions
avec les ressources existantes signalées plutôt que masquées.
Pour un projet généré : vérification bloquante icônes installées
(manifeste front, lockfile, build SCSS, icône de contrôle
rendue) avant de déclarer l'initialisation terminée.
Pour un projet généré, l'agent `checklist-verifier`
(`agents/review/checklist-verifier.md`) vérifie le projet contre
les checklists de la bibliothèque avant livraison ou mise en
production — SEO/GEO (title/description uniques, image de partage,
JSON-LD valide, sitemap, consentement), icônes installées, CI,
docker rempli, fixtures, admin, navigation mobile, config/routes,
code aéré, SOLID/DRY/SCSS, aucun message technique public, aucun
secret — rapport bloquant / non bloquant, corrections proposées,
aucune modification sans feu vert.
