# Initialisation d'un projet depuis agentic-resources

## Ce qu'est cette bibliothèque

`agentic-resources` est la source de référence : conventions,
skills, agents, workflows, policies, templates et schémas
réutilisables, catalogués dans `registry/index.yaml` puis un
catalogue par famille. Un projet généré reçoit une **projection**
des ressources sélectionnées, aux emplacements natifs de
l'assistant (voir `conventions/general/copilot-projection.md`).
Copilot n'indexe pas un dépôt externe : depuis un projet vide, le
déclencheur est l'agent `project-init` installé au niveau
utilisateur (`~/.copilot/agents/`, gabarits dans
`templates/copilot/`), qui pointe vers le clone local de la
bibliothèque.

## Ordre de lecture

Et seulement cela d'abord — divulgation progressive :

1. Ce document.
2. `registry/index.yaml`, puis les catalogues des familles utiles
   au moment de sélectionner (dépendances déclarées suivies).
3. `workflows/development/project-framing.md` (cadrage 5 temps).
4. `agents/development/project-init.md` (l'agent qui conduit).

## À l'ouverture d'un projet

L'agent regarde d'abord ce qui existe.

**Projet vierge** : interview adaptative (les questions dépendent
des réponses et ne portent que sur ce que le brief et les défauts
imposés de la bibliothèque ne tranchent pas déjà), cadrage
multi-points de vue seulement s'il est accepté ou si un point
structurant reste ouvert (question 15), plan présenté brièvement, puis génération non
destructive et développement dans la même exécution (voir
« Règle d'exécution »). Racine créée : `.git/`, `.ai/`, `.database/`, `.github/` (instructions scopées, agents, skills, workflows CI/CD), `app/` en mono-application (par défaut, code directement dans `app/`, dont `app/assets/`) ou `apps/<nom>/` par application en multi-applications justifié au cadrage, `docker/`, `docs/`, plus `AGENTS.md` court, `.github/` (instructions
scopées, agents, skills, workflows), `.vscode/`, `.gitignore` de
référence avant le premier commit.

**Projet existant** : recadrage si le cadrage n'a pas été fait,
consolidation de l'existant, relecture des sources si besoin,
complétion depuis le profil machine (`.ai/stack.yml`) sans
réinterview complète. Jamais de régénération par-dessus : plan et
diff présentés, application ensuite dans la même exécution pour
tout ce qui crée sans écraser, validation seulement pour écraser,
supprimer ou trancher un conflit, rapport créés / préservés / non
générés.

## Auto-évaluation des copies dans le projet avant exécution

Règle imposée, automatique, sans attendre qu'on la demande. Les
copies vont du référentiel local vers le projet cible : avant de
commencer un développement, une génération ou une refonte,
l'agent s'assure qu'il a bien récupéré **dans le projet** les
bonnes copies d'instructions et les bons skills, ceux pertinents
pour ce projet, aux emplacements natifs. Copie manquante,
conforme ou périmée mais non modifiée localement : il la
récupère ou la corrige automatiquement depuis le référentiel
local, puis exécute — sans bloquer ni poser de question. Copie
personnalisée localement : jamais d'écrasement silencieux, la
correction demande validation (voir
`policies/non-destructive-generation.md`) ; le reste de
l'exécution continue sans bloquer.
L'agent ne vérifie pas l'état du dépôt `agentic-resources` :
cet état n'est jamais bloquant et aucun contrôle de fraîcheur
ne s'applique. Seule une impossibilité réelle de récupérer ou
corriger une copie pertinente est documentée, et alors
seulement signalée.

## Règle d'exécution

Brief complet + demande de créer ou de développer = autorisation
d'exécution. L'agent présente brièvement le plan, puis enchaîne
immédiatement, dans la même exécution et sans validation séparée
du plan : installation des dépendances, génération, développement
complet du périmètre demandé, tests, instructions de démarrage.
« Présenter le plan avant de développer » ne veut pas dire
s'arrêter : présenter puis développer, sauf demande explicite
d'attendre. Les défauts maison (architectures, conventions)
s'appliquent sans être redemandés ; une version non précisée est
choisie parmi les versions supportées, annoncée dans le plan et
épinglée. Blocage et question courte seulement si : brief
incomplet ou ambigu sur un point structurant, décision
structurante non couverte, action sensible ou irréversible,
écrasement de l'existant, secret ou paiement réel. Ne pas
s'arrêter à un pourcentage : aller au bout, ou dire précisément le
blocage. Compte rendu seulement à la fin ou sur blocage réel
documenté, jamais à un pourcentage intermédiaire. **Fini** =
fonctionnalités du brief développées, dépendances installées,
fixtures chargées, tests verts, README de démarrage à jour, commit
effectué. **Boucle checklist** : en fin d'exécution, lancer le
`checklist-verifier`, corriger les bloquants du périmètre, relancer,
jusqu'à checklist verte ou blocage réel documenté ; seulement
ensuite rendre la main. Détail et autorité :
`policies/human-in-the-loop.md`.

## Questions d'initialisation obligatoires

**Liste canonique** : c'est ici, et nulle part ailleurs, que les
questions sont définies. Les autres ressources (AGENTS.md,
project-init, project-framing, human-in-the-loop, framing-interview,
gabarits Copilot) renvoient à cette liste par ses numéros, sans la
recopier. Tous les chemins de structure sont donnés depuis la racine
du projet : en mono-application `app/assets/`, `app/config/routes`,
`app/src/`, `app/public/`, `app/views/layouts/site|admin/`,
`app/views/pages/site|admin/<page>/`, `app/views/pages/errors/`,
`app/views/components/<composant>/` ; en multi, remplacer `app/` par
`apps/<nom>/`. `.database/`, `docker/`, `docs/`, `.ai/`, `.github/`
sont toujours à la racine. Réponses enregistrées dans le profil du
projet (`.ai/stack.yml`).

Si le brief y répond déjà, ne pas reposer la question. S'il est muet,
ces points se demandent — regroupés en questions courtes — avant de
générer, car ce sont des décisions structurantes non couvertes par
les défauts maison ; après la réponse, l'exécution enchaîne sans
revalider l'ensemble :

1. **Type de projet et stack ?** En tête, avant tout le reste : type
   (application web, API seule, CLI, bibliothèque, statique,
   prototype, outil interne…), stack retenue et **versions
   LTS/stable proposées d'office, annoncées explicitement dans le
   plan** ; question seulement si le choix est structurant ou si
   une préférence est exprimée. Défauts si brief muet : **Vite**,
   **pas d'API**, **pas d'e-commerce**, **français** par défaut.
   Les clauses « sans objet » ci-dessous découlent du type.
2. **Mono-application ou multi-applications ?** Par défaut
    **mono-application** : le code vit directement dans `app/` à la
    racine (`app/src`, `app/public`, `app/config`, `.database (racine)`,
    `app/assets` selon la stack), avec `.ai/`, `docker/`, `docs/` à
    la racine — en mono, jamais `apps/`, jamais un niveau `web/`
    inutile. Multi-applications seulement si le cadrage le justifie
    (front et API séparés, application mobile, workers distincts) :
    alors `apps/<nom>/` pour chacune (`apps/web/`, `apps/api/`,
    `apps/mobile/`…). Si le brief est muet et qu'un doute
    réel existe, demander ; sans justification, mono-application
    sans question. Réponse tracée dans le profil du projet.
    Détail : `conventions/architecture/general/project-workspace-layout.md`.

3. **Architecture de rendu ?** SSR seul, **SSR + API (défaut si
    API demandée ; le front SSR ne consomme pas l'API en HTTP)**,
    SPA + API, API seule. Réponse au profil du projet.
4. **API publique et/ou API admin ?** En plus du rendu retenu
   (question 3) : faut-il exposer une API de la partie publique,
   une API de l'admin, les deux, ou aucune ? **Défaut : non**
   pour l'API publique. Si oui : API **versionnée dans l'URL**
   (`/api/v1/…`), **clés par compte à droits limités**, **doc
   générée** (OpenAPI) obligatoire, **rate limit par clé**,
   upload multipart si des fichiers sont envoyés ; proposer
   alors aussi les **webhooks sortants signés** (question
   regroupée, défaut non ; réessais et journal admin si oui).
   Le front SSR ne consomme pas l'API en HTTP (défaut SSR + API).
   Détail : `conventions/general/backend-services.md`.
5. **Projet e-commerce ?** Si le brief est muet, demander. Si oui,
    questions de cadrage e-commerce avant de générer : **stock
    propre ou dropshipping** (ou mixte, produit par produit),
    **fournisseurs et API fournisseur** (import catalogue,
    synchronisation stock/prix, envoi de commandes, suivi de colis,
    webhooks ; clés API en `.env`, jamais commitées), **paiement** (prestataires retenus, plusieurs
    intégrations possibles en parallèle — cartes/wallets, PayPal, plusieurs
    fois, SEPA, cryptomonnaie — choix laissé à
    l'utilisateur/client ; plusieurs fois oui/non ; crypto oui/non
    et règlement fiat ou conservation ; 3D Secure, jamais de carte
    stockée, adaptateur par prestataire),
    **livraison** (zones, transporteurs, frais, retours et
    rétractation UE), **TVA et pays de vente**. Le socle
    e-commerce s'applique alors en entier : catalogue/variantes/
    prix TTC/promotions, stocks et réservations, panier, checkout,
    commandes et statuts, facturation et avoirs, comptes clients et
    adresses, e-mails transactionnels avec mémo anti-phishing,
    admin e-commerce, recherche et filtres, avis réels, SEO produit
    et catalogues Meta/TikTok/Google Merchant si publicité,
    conformité CGV/RGPD, sécurité et fraude de base, métriques.
    Réponses tracées dans le profil du projet. Brief complet qui
    tranche déjà : ne pas reposer, enchaîner. Détail :
    `conventions/general/ecommerce.md`.

6. **Admin ? Admin seule ou admin + manager ? (question regroupée obligatoire si le brief est muet)** Par défaut on part
   du principe qu'il faut une administration : évaluer le projet et
   demander si une admin est nécessaire. Si oui, demander le(s)
   niveau(x) : **un seul espace, deux niveaux de rôles** — manager
   (métier du quotidien, limité : commandes/statuts, catalogue
   courant, stocks, clients, rapports simples) et admin (CRUD
   complets toutes entités, workflows/transitions,
   rôles/permissions, fournisseurs/synchronisations, zones/frais,
   promotions, paramètres, journaux d'audit, imports/exports),
   menus filtrés par permission, contrôle serveur, jamais deux
   applications séparées. Défaut : **les deux** dès des utilisateurs
   métier non techniques ; **admin seule** pour un petit projet
   mono-utilisateur. Si oui : `pages/admin/` + `layouts/admin/` dès
   la génération ; si non, décision tracée. Détail :
   `conventions/general/admin-manager.md`.
7. **Comptes : quels champs au formulaire de création de compte ?**
   Question obligatoire dès qu'il y a des comptes ; inscription
   légère par défaut : e-mail (login unique) et mot de passe, plus
   seulement si besoin nom/prénom, date de naissance, genre
   (optionnel ; femme / homme / non-binaire / autre (champ libre si « autre ») / je préfère
   ne pas répondre), adresse, téléphone. Mémo anti-phishing :
   champ du profil (pas à l'inscription sauf cas particulier),
   barre d'alerte tant qu'il est vide, retranscrit dans tous les
   e-mails ; emplacement dans l'e-mail (début ou fin) configurable
   par projet, à demander. Envoi d'e-mails : SMTP configurable
   sans donnée d'accès dans le projet, transport simulé pour les
   tests, mode démo/fictif signalé sans message technique public.
   **Périmètre du compte utilisateur** : demander à
   l'initialisation chacune des fonctions à injecter dans le
   compte (profil, sécurité, données dont factures, préférences,
   droits) selon le socle de
   `conventions/identity/user-account-scope.md` ; isolation entre
   utilisateurs toujours, hors question.
8. **Vues serveur : EJS ou HTML ?** (projets Node rendus côté
   serveur) Question posée si le brief est muet ; **défaut HTML**
   si aucune préférence n'est exprimée et qu'aucune décision
   contraire n'est tracée. Réponse enregistrée au profil et vérifiée.
9. **Bundler assets et SCSS : Vite ou Webpack, SCSS ou non ?** SCSS par défaut si interface web (petit statique type CV : question) ; **défaut Vite** si brief muet. Pour compiler/copier
   `app/assets/` (entries par zone, scss, images, fonts, video, audio, scripts si
   nécessaire) vers `app/public/`.
10. **Navigation mobile ?** (projets avec interface web) Menu
   **offcanvas par défaut** ; selon l'application, **barre de
   navigation basse** en plus ou à la place — les deux peuvent
   coexister (barre = actions principales au pouce, offcanvas =
   reste de la navigation). Si le brief est muet, demander :
   offcanvas seul, barre basse seule, ou les deux ? Réponse
   enregistrée dans le profil du projet ; administration :
   offcanvas par défaut. Brief complet qui tranche déjà : ne pas
   reposer, enchaîner. Détail : convention d'organisation des vues,
   section « Navigation mobile et responsive ».
11. **Librairie d'icônes ?** (projets avec interface) **Tabler
   Icons en principale par défaut** (MIT, outline + filled) ;
   alternatives proposées selon le style du projet : Remix Icon
   (licence propre depuis v4.9, usage logo interdit ; ≤ 4.8
   Apache 2.0), Lucide, Phosphor. Si le brief est muet,
   demander ; sans préférence, Tabler. Une seule bibliothèque
   principale par projet, SVG plutôt que police quand le build
   le permet, jamais d'icône seule sans texte ni `aria-label`.
   Interface web + SCSS compilé = compilateur front (Vite ou
   Webpack) et `package.json` : la librairie y est une
   dépendance **installée**, jamais une note README ni un CDN
   en production sans décision (repli local `app/assets/icons/`
   seulement PHP vanilla / WordPress si build refusé).
   Réponse enregistrée dans le profil du projet. Brief complet
   qui tranche déjà : ne pas reposer, enchaîner. Détail :
   `conventions/general/icon-library.md`.

12. **Langue par défaut ?** Multilingue FR/EN imposé si interface
   utilisateur (sans objet : CLI, bibliothèque, API seule sans
   textes, prototype jetable ; outil interne : question, défaut une
   langue si équipe francophone) ; langue par défaut configurable,
   **français par défaut**, réponse au profil.
13. **SEO/GEO, mesure et publicité ?** (projets avec pages
    publiques) Niveau SEO/GEO (aucun si outil interne, **base par
    défaut** : title/description uniques, canonical, OpenGraph/
    Twitter Card image 1200 × 630, JSON-LD Organization/WebSite/
    BreadcrumbList, `robots.txt`, `sitemap.xml` généré, favicon/
    manifest ; poussé ou e-commerce selon le projet), **robots IA**
    (recherche type OAI-SearchBot/PerplexityBot vs entraînement :
    choix explicite par robot, décision du client, jamais en
    silence), **publicité** Meta / TikTok / Google ou aucune,
    **mesure GA4** ou aucune, **consentement** UE avant tout pixel
    (bandeau, refus aussi simple que l'acceptation et mémorisé,
    Consent Mode v2 si Google). Sans préférence : SEO/GEO de base,
    robots de recherche autorisés, **robots d'entraînement refusés par défaut** si le client n'a pas décidé (réversible), recherche autorisée,
    ni mesure ni publicité tant qu'aucun compte n'est fourni
    (emplacements et consentement préparés, identifiants par
    l'environnement). Réponses enregistrées dans le profil du
    projet. Brief complet qui tranche déjà : ne pas reposer,
    enchaîner. Détail : `conventions/general/seo-geo.md`.

14. **Référence graphique fournie ?** Contrainte vérifiable
   renforcée : structure, mise en page, composants, couleurs,
   typographie repris ; écart documenté et justifié, jamais
   ressemblance de loin.
15. **Interview des métiers ?** Demander d'abord si l'interview
   multi-points de vue doit démarrer ; ne pas l'imposer à chaque
   projet. Brief complet : elle ne se lance que si elle est demandée
   ou si un point structurant reste ouvert.
16. **Construire ou accompagner ?** Demander à l'initialisation si
    l'agent **construit** l'application (défaut : il génère et
    développe lui-même, voir « Règle d'exécution ») ou
    **accompagne** pas à pas (mode accompagnement : il guide,
    explique et laisse l'utilisateur écrire). Le mode
    accompagnement ne s'applique que s'il est explicitement
    choisi ; jamais imposé ni supposé. Réponse au profil.
17. **Avec quel outil IA travailles-tu sur ce projet ?** Si
    **Copilot** : agents, skills et instructions copiés en local
    dans `.github/agents/`, `.github/skills/`,
    `.github/instructions/` (emplacements natifs Copilot). Si
    **autre IA** : agents, skills et instructions dans `.ai/`
    (`.ai/agents/`, `.ai/skills/`, `.ai/instructions/`).
    `.github/workflows/` (CI/CD) reste dans `.github/` dans tous
    les cas. Réponse au profil ; détail :
    `conventions/general/copilot-projection.md`.

18. **Recherche ?** (projets avec contenu cherchable) Recherche
    dans le header avec autocomplétion : oui/non, **défaut oui
    si contenu cherchable**, sans objet sinon. Si gros contenu :
    moteur plein texte — **index de la base d'abord**
    (MariaDB/PostgreSQL), moteur dédié type Meilisearch
    seulement si volume ou tolérance aux fautes l'exige.
    Détail : `conventions/general/frontend-experience.md` et
    `conventions/general/backend-services.md`.
19. **Notifications in-app ?** (projets avec comptes) Cloche
    avec compteur, lu/non-lu, préférences au profil : oui/non,
    **défaut oui si comptes et événements à signaler**, sans
    objet sans comptes. Détail :
    `conventions/general/frontend-experience.md`.
20. **PWA ?** (projets avec interface web) Application
    installable : **défaut non pour un site vitrine**, **oui
    proposé pour une application à usage mobile quotidien**
    (icônes, hors-ligne basique, jamais de cache agressif
    périmé en silence). Détail :
    `conventions/general/frontend-experience.md`.
21. **Protection des données personnelles ?** (projets avec
    comptes utilisateurs) Chiffrement au repos champ par
    champ des données personnelles relues (e-mail, nom,
    adresse, téléphone, mémo anti-phishing), clé hors base,
    index aveugle HMAC pour retrouver le compte sans e-mail
    en clair, secrets (mot de passe, codes de secours, clés
    API) hachés Argon2id : oui/non, **défaut oui recommandé
    dès qu'il y a des comptes utilisateurs**, sans objet si
    aucune donnée personnelle n'est collectée. Détail :
    `conventions/identity/authentication.md`, section
    « Protection des données personnelles ».

22. **Passkeys : dès l'initialisation ou option du profil ?**
    (projets avec comptes) Passkeys **optionnelles, en plus du
    TOTP** : les proposer dès la création du compte, ou seulement
    en option du profil une fois le compte créé — **défaut option
    du profil**. Le reste du socle sécurité n'est pas une
    question : en-têtes, sessions durcies, alerte de connexion,
    mot de passe compromis, CI sécurité, uploads isolés, tests
    d'autorisation, sauvegardes chiffrées, SPF/DKIM/DMARC,
    security.txt et procédure d'incident sont imposés (sources :
    `conventions/general/security.md`,
    `conventions/identity/authentication.md`,
    `conventions/general/backend-services.md`,
    `conventions/devops/github-actions.md`).

Fixtures et seeds obligatoires dès qu'il y a une base de données :
catalogue et données métier en BDD, pas en dur dans le code,
commande de chargement documentée ; comptes fictifs de dev
`john@doe.com` (admin), `bob@doe.com` (user), `jane@doe.com`
(contributrice), mot de passe de dev documenté, jamais en
production. Projet généré complet : workflow CI/CD GitHub Actions présent,
`docker/` **obligatoire, jamais absent ni vide** : compose fonctionnel base de données et services (application si pertinent), `.env.dist` aligné, commande de démarrage dans le README, vérification que la base démarre ; pas de question, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée), et sans objet pour une bibliothèque, une CLI distribuée ou un statique sans build serveur (clause « sans objet » ci-dessous). `.env.dist`, fichier de routage lisible — ou écart explicite signalé pour chaque autre élément absent. Pas de dossier vide
livré sans explication. **Vérification bloquante avant de
terminer** : SCSS source présent (`app/assets/scss/main.scss`), script `build:css` fonctionnel et exécuté, aucun CSS manuscrit dans `app/public/` (compilé = artefact, `.gitignore` par défaut ; exception petit projet statique décidé à l'initialisation) ; icônes installées — librairie présente dans le
manifeste front, lockfile généré, build SCSS `app/assets/` →
répertoire servi qui passe, icône de contrôle rendue (ou repli
local `app/assets/icons/` vérifié, PHP vanilla / WordPress
seulement). Sinon l'initialisation n'est pas terminée.

## Impositions et clauses « sans objet »

- **Multilingue** : imposé si interface utilisateur ; sans objet
  CLI, bibliothèque, API seule sans textes, prototype jetable ;
  outil interne : question, défaut une langue si équipe francophone.
- **Docker** : imposé si service ; sans objet bibliothèque, CLI
  distribué, statique sans build serveur ; prototype : question,
  défaut sans si jetable, avec si montré à un client. Compose :
  `compose.yml` + `compose.dev.yml` / `compose.staging.yml` /
  `compose.production.yml`, extension `.yml` partout.
- **CI** : toujours dès la génération, **même sans dépôt GitHub
  encore lié** (le dossier `.github/workflows/` attend et s'active
  à la liaison) ; absence jamais silencieuse, écart tracé possible.
- **Tests découpés** : imposés si logique métier, bibliothèque et
  CLI inclus ; statique/prototype : seulement ce qui peut casser
  en silence ; jamais un fichier fourre-tout multi-domaines.
- **Agents/skills copiés** : imposés si travail avec IA ; sans
  objet seulement si le brief dit pas d'IA.
- **Assets/SCSS** : imposés si interface web ; sans objet API
  seule, bibliothèque, CLI ; exception petit statique.
- **Socle front/back** : conventions
  `conventions/general/frontend-experience.md` (pagination,
  upload, accessibilité, états, images…) et
  `conventions/general/backend-services.md` (miniatures, file
  de tâches, audit, sauvegardes, PDF, recherche…) imposées
  selon leur clause sans objet ; connexion Google + Apple et
  2FA TOTP selon `conventions/identity/authentication.md`
  (pas des questions d'initialisation).
- **Sécurité** : socle imposé sans question (en-têtes CSP/HSTS/
  anti-iframe/referrer, sessions durcies et appareils connectés,
  alerte de nouvelle connexion avec mémo anti-phishing, mot de
  passe compromis en k-anonymat, CI audit/scan de secrets
  bloquante sur critique, uploads vérifiés jamais exécutables
  servis isolés, tests d'autorisation IDOR par domaine,
  sauvegardes chiffrées clé séparée, SPF/DKIM/DMARC en checklist
  de déploiement, security.txt + procédure d'incident) ; seules
  les passkeys font l'objet de la question 22. Sources uniques :
  `conventions/general/security.md` et renvois qu'elle porte.
- **Non-dérogeables** : aucun secret versionné, aucune bannière
  démo ni message d'infrastructure au visiteur, aucune copie
  périmée silencieuse, l'agent dit toujours quand il s'écarte.
- **Exceptions framework** : exception écrite par stack dans chaque
  convention concernée ; alignement sur la convention maison
  seulement sans bricolage (ex. emplacement natif des migrations
  du framework, documenté comme écart).
- **Versions** : LTS/stable proposées d'office, annoncées dans le
  plan ; question seulement si structurant ou préférence.

## Branches, déploiement, commit initial

- `main` = application finale publiée ; `stage` = copie de la
  finale sur l'environnement de test ; `dev` = application avec
  toutes les features en cours ; une branche `feature/<nom>` par
  feature. Flux : **feature → dev → stage → main**.
- Déploiement par branche : push `dev` met à jour l'environnement
  dev, push `stage` l'environnement de test, merge sur `main`
  par le porteur après validation sur stage, push `main` en
  production. Les workflows CI suivent ce modèle (un workflow par
  environnement, déclenché par sa branche).
- Commit d'initialisation sur `dev` créée dès l'init ; dans
  l'exécution d'un brief complet, push de `dev` et création des
  issues GitHub sans feu vert séparé ; publication `stage`/`main`
  sur feu vert, merge `main` par le porteur.

## Principe anti-dérive

Éviter toute conception qui permet des dérives : **une seule
source de vérité par information**, renvois plutôt que copies,
exemples schématiques fictifs jamais recopiés du réel, aucun
compte ni liste recopiés à plusieurs endroits. Quand une
information doit apparaître ailleurs, on renvoie à sa source.

## Identité, fixtures, mesure

- Admin = administration globale, accès complet ; manager = accès
  métier limité. Brief muet : question regroupée obligatoire
  (question 6).
- Fixtures de dev : `john@doe.com`, `bob@doe.com`,
  `jane@doe.com`, mot de passe `dev-password`, dev uniquement,
  jamais en production.
- Hachage des mots de passe : **Argon2id** partout où la stack le
  permet ; bcrypt seulement en écart tracé si la stack l'impose.
- Genre optionnel : femme, homme, non-binaire, autre (**champ
  libre si « autre »**), je préfère ne pas répondre.
- Indicateur de force de mot de passe à l'inscription et à la
  recréation/réinitialisation : évaluation **côté client**
  (type zxcvbn), jauge + libellé, modèle
  https://bitwarden.com/password-strength/ ; jamais d'envoi du
  mot de passe à un tiers pour évaluation.
- Robots d'entraînement IA refusés par défaut si le client n'a
  pas décidé, réversible ; robots de recherche autorisés.
- Emplacements mesure/publicité préparés sans compte et sans code
  mort : consentement + variables d'environnement en place,
  activation quand le client fournit ses identifiants.

## Rôles

- `agents/development/project-init.md` : conduit l'initialisation
  (découvrir → cadrer → planifier → appliquer).
- `agents/review/checklist-verifier.md` : vérifie le projet généré
  contre les checklists de la bibliothèque avant livraison ou mise
  en production (SEO/GEO, icônes installées, CI, docker rempli,
  fixtures, admin, navigation mobile, config/routes, code aéré,
  SOLID/DRY/SCSS, aucun message technique public, aucun secret),
  rapport bloquant / non bloquant, corrections proposées ; invoqué seul il ne modifie
  rien sans feu vert, mais dans la boucle de fin d'exécution
  autorisée par le brief, l'agent corrige les bloquants du
  périmètre et relance jusqu'à checklist verte ou blocage réel
  documenté. Lancé en fin d'initialisation avant de déclarer le
  projet terminé, et avant publication.
- `skills/methodology/framing-interview/` : l'interview de cadrage.
- `skills/resource-installer/` : installe et adapte les ressources
  sélectionnées aux formats natifs, vérifie, trace la provenance
  dans le manifeste unique de provenance
  (`.github/agentic-resources.lock.json` avec Copilot,
  `.ai/agentic-resources.lock.json` sinon).
- `policies/human-in-the-loop.md` fait foi pour les validations
  humaines ; `policies/non-destructive-generation.md` pour le
  non-écrasement.

## Règles permanentes

- `.ai/` = dossier de travail de l'agent (contexte, cadrage,
  notes) ; le chargé automatiquement vit aux endroits natifs.
- Login User = adresse e-mail unique, quelle que soit la stack.
- SOLID et DRY respectés peu importe le projet, sans dogme ni
  abstraction prématurée ; bonnes pratiques SCSS (jetons,
  partials, imbrication limitée, nommage, pas de valeurs en dur
  répétées, ordre des imports) :
  `conventions/general/code-principles.md`.
- Suivi de tâches GitHub Issues/Projects partout, visible dans
  VS Code.
- Versions : précisées par le brief ou choisies parmi les versions
  supportées et annoncées dans le plan ; question seulement si le
  choix est structurant (compatibilité, hébergement). Épinglées
  ensuite (lockfiles).
- Aucun projet réel cité dans la bibliothèque ; exemples
  génériques ; aucun secret ; faits non vérifiés = « à confirmer ».
- Ressources `draft`/`experimental` : sélection jamais silencieuse
  pour de la production sans validation humaine explicite.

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
   `.github/skills/` ou emplacements natifs). Copie manquante,
   conforme ou périmée non modifiée : correction automatique
   puis exécution, sans bloquer ni poser de question ; copie
   personnalisée : validation avant tout remplacement, jamais
   d'écrasement silencieux ; l'état du dépôt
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
    (migrations/fixtures/seeds à l'emplacement natif de la stack —
    Symfony `app/migrations/`, `src/DataFixtures/` — ou dans
    `database/` racine hors framework), jamais buildée dans le
    fichier de démarrage ni dans `app/`. Racine de base : `docs/`,
    `docker/` (`containers/<rôle>/<technologie>/`,
    `environments/compose.yml` + surcouches), `.database/`,
    `.github/`, `.ai/`, `app/` différent à chaque projet,
    `app/assets/` pour tous (`entries/` par zone, `scss/`,
    `images/`, `fonts/`, `video/`, `audio/`, `scripts/`).
14. **Multilingue FR/EN imposé** : langue par défaut configurable
    (question si brief muet), textes externalisés, aucun texte en
    dur dans les vues, sélecteur de langue, `hreflang`/SEO aligné.
15. **Sources aérées et documentées, maquette respectée** :
    règles courtes bloquantes. Code aéré (blocs séparés par des
    lignes vides, une responsabilité par fichier) et documenté
    (commentaire court en tête de bloc logique, jamais de
    paraphrase ligne à ligne). Maquette fournie : **inventaire
    obligatoire dans `.ai/` avant de coder le front** (écrans,
    composants, jetons), puis **passe de vérification et revue
    d'interface une fois la partie technique terminée** ;
    écarts listés et justifiés.
16. **Pages d'erreur imposées** : `pages/errors/` contient un
    fichier par type — **401, 403, 404, 405, 500** partout, plus
    la page **CSRF** dès qu'il y a un formulaire. Le handler
    mappe le statut vers la bonne vue ; page générique seulement
    en repli. Messages publics neutres, multilingues, aucune
    stack trace ni détail technique.
17. **`public/` plat, dossiers nécessaires seulement** :
    `css/`, `scripts/` (jamais `js/`), `images/`, `fonts/`,
    `audio/`, `video/`. Aucun `public/assets/` imbriqué sauf
    contrainte de framework documentée. Mapping source → servi
    explicite dans la configuration du bundler ; sources
    `assets/` aux mêmes noms.
18. **`config/` déclaratif pur, arbre canonique** : `config/app`,
    `config/database` (paramètres seulement, jamais de
    connexion), `config/mail` si e-mails, `config/routes` en
    **tableau déclaratif** (méthode, chemin, nom, surface,
    gardes, référence contrôleur en chaîne `domaine.action`
    résolue par un registre dans `src/`). Aucune fonction de
    branchement, aucune logique, aucun effet de bord dans
    `config/`.
19. **Contrôleur et modèle par domaine métier dès la
    génération** : **un fichier par domaine**, même nom de
    domaine dans routes, contrôleur, service, modèle et vues.
    Site et admin séparés, découpés par métier dans chaque
    surface, jamais un fichier monolithique par surface.
    Infrastructure (connexion, session store, mailer) séparée du
    métier.
20. **Traductions dans `app/translations/`**, découpées **par
    domaine et par langue dès le départ** :
    `domaine.fr.yml`, `domaine.en.yml`. Chargeur dans `src/`,
    clés identiques entre langues, contrôle de parité. Framework
    imposant son emplacement : le suivre, écart documenté.
21. **Base de données versionnée dans `app/database/`** :
    `app/database/migrations/`, `app/database/fixtures/`,
    `app/database/seeds/` ; un fichier de fixtures et un fichier
    de seed **par métier**. Format de l'ORM si ORM, sinon SQL.
    Jamais de données en dur dans le code, fichiers rejouables
    sans doublon, comptes fictifs de dev hachés, jamais en
    production. `.database/` racine reste les données du moteur,
    ignorées par Git.
22. **Environnement séparé application / Docker** :
    `app/.env.dist` pour l'application, `docker/.env.dist` pour
    Docker ; **une variable dans un seul fichier**. Variable
    partagée : vérité côté application, Docker lit `app/.env` ;
    `docker/.env` ne garde que le propre à Docker (ports,
    volumes, noms de conteneurs, proxy).

Conventions : `project-base-structure`,
`rendering-and-api-architecture`, `multilingual-application`,
`scss-architecture`, `declarative-config-and-routing`,
`graphic-reference-fidelity`, organisation des vues.

