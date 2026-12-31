---
name: project-framing
description: Cadrage allégé d'un projet en cinq temps — qualifier/découvrir, définir (PRD), concevoir (RFC, C4/arc42 allégé, ADR), valider, livrer par tranches. Checklist des 13 phases en annexe, readiness par tranche.
statut: draft
---

# Workflow — Cadrage de projet (project framing)

> Statut : draft / expérimental. À relire et arbitrer avant de passer
> en ressource active.

## Objectif

Passer d'une idée ou d'une demande floue à des tranches livrables,
sans effet tunnel : comprendre le problème, définir le produit,
concevoir juste assez, valider, puis livrer par tranches verticales
spécifiées une à une. Le cadrage produit des décisions et des
documents, pas du code — sauf prototype explicitement décidé pour
tester une hypothèse.

Proportionnalité face à un brief complet : quand le brief donne
objectif, fonctionnalités, périmètre et contraintes, et que le
développement est demandé, les cinq temps se compressent dans la
même exécution — cadrage bref, plan présenté, puis installation,
génération, développement et tests enchaînés sans validation
séparée du plan (`policies/human-in-the-loop.md`). Les gates
ci-dessous sont alors des contrôles internes à l'agent, pas des
points d'arrêt : on ne bloque que sur un point structurant
incomplet ou ambigu, une décision non couverte, une action
sensible ou irréversible, un écrasement, un secret ou un paiement
réel. L'interview ne pose que les questions dont la réponse n'est
ni dans le brief ni dans les défauts imposés de la bibliothèque.

Ce workflow orchestre des capacités spécialisées, il ne les remplace
pas :

- l'entretien relève du skill `framing-interview` ;
- la revue de cohérence relève du skill `alignment-review` ;
- l'écriture des spécifications relève de la convention
  `specifications` ;
- les décisions structurantes sont des ADR au format MADR dans
  `docs/adr/NNNN-titre.md`, immuables, remplacées par supersession —
  pas de registre de décisions maison.

## Cadre de spécification : le nôtre

Ni OpenSpec ni Spec Kit ne sont imposés. La référence, ce sont nos
propres spécifications techniques (convention `specifications`,
gabarits de ce lot). On peut s'inspirer d'un cadre externe selon le
projet — par exemple les delta specs en brownfield — sans en adopter
l'outillage ni les cérémonies. Si un projet adopte un cadre externe,
c'est une décision tracée en ADR, pas un défaut de la bibliothèque.

## Déclencheurs et point de départ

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

À l'ouverture d'un projet, l'agent regarde d'abord ce qui existe :

- **Projet vierge** : lancer l'interview (`framing-interview`) sur
  les seuls points non tranchés, puis dérouler les cinq temps
  ci-dessous, compressés dans la même exécution si le brief est
  complet et le développement demandé. Les stacks viennent du brief
  ou des défauts maison ; une version non précisée est choisie
  parmi les versions supportées, annoncée dans le plan, jamais en
  silence ni en valeur figée dans la bibliothèque, et ne devient
  une question que si le choix est structurant (compatibilité,
  hébergement). Les versions retenues sont écrites dans le PRD/RFC,
  justifiées en ADR si le choix est structurant, et matérialisées par
  les lockfiles et fichiers de version du projet.
- **Projet existant** : si le cadrage n'a pas été fait, le refaire
  (workflow `project-reframing`) ; s'il existe, le consolider —
  relire les sources, vérifier qu'elles décrivent encore le réel,
  convertir chaque écart arbitré en proposition de changement
  (delta) plutôt qu'en réécriture silencieuse.
- **Pivot majeur** : changement de cible, de modèle ou de périmètre —
  reprendre au temps 1, en gardant l'historique des décisions.

Si la demande est en réalité une simple tâche d'exécution, sortir du
workflow et traiter la tâche directement.

## Questions d'initialisation obligatoires

Si le brief y répond déjà, ne pas reposer la question. S'il est muet,
ces points se demandent — regroupés en questions courtes — avant de
générer, car ce sont des décisions structurantes non couvertes par
les défauts maison ; après la réponse, l'exécution enchaîne sans
revalider l'ensemble :

1. **Admin ? Admin seule ou admin + manager ?** Par défaut on part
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
   mono-utilisateur. Si oui : `pages/admin/` + `layout/admin/` dès
   la génération ; si non, décision tracée. Détail :
   `conventions/general/admin-manager.md`.
2. **Interview des métiers ?** Demander d'abord si l'interview
   multi-points de vue doit démarrer ; ne pas l'imposer à chaque
   projet. Brief complet : elle ne se lance que si elle est demandée
   ou si un point structurant reste ouvert.
3. **Vues serveur : EJS ou HTML ?** (défaut HTML si brief muet
   et aucune décision contraire tracée ; projets Node rendus côté
   serveur) Jamais choisi en silence.
4. **Bundler assets : Vite ou Webpack ?** Pour compiler/copier
   `assets/` (entries par zone, scss, images, fonts, videos, audios, scripts si
   nécessaire) vers `public/`.
5. **Comptes : quels champs au formulaire de création de compte ?**
   Question obligatoire dès qu'il y a des comptes ; inscription
   légère par défaut. Et l'envoi d'e-mails : SMTP configurable sans
   donnée d'accès dans le projet, transport simulé pour les tests,
   mode démo/fictif signalé sans message technique public.
6. **API ?** Pour chaque projet, demander si une version API de la
   partie publique et de l'admin est voulue, avec documentation API
   (OpenAPI) ; upload multipart si des fichiers sont envoyés.
7. **Référence graphique fournie ?** La relever (structure, couleurs,
   typographie) comme contrainte vérifiable ; tout écart signalé.
8. **Navigation mobile ?** (projets avec interface web) Menu
   **offcanvas par défaut** ; selon l'application, **barre de
   navigation basse** en plus ou à la place — les deux peuvent
   coexister (barre = actions principales au pouce, offcanvas =
   reste de la navigation). Si le brief est muet, demander :
   offcanvas seul, barre basse seule, ou les deux ? Réponse
   enregistrée dans le profil du projet ; administration :
   offcanvas par défaut. Brief complet qui tranche déjà : ne pas
   reposer, enchaîner. Détail : convention d'organisation des vues,
   section « Navigation mobile et responsive ».
9. **Librairie d'icônes ?** (projets avec interface) **Tabler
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
   en production sans décision (repli local `assets/icons/`
   seulement PHP vanilla / WordPress si build refusé).
   Réponse enregistrée dans le profil du projet. Brief complet
   qui tranche déjà : ne pas reposer, enchaîner. Détail :
   `conventions/general/icon-library.md`.

10. **SEO/GEO, mesure et publicité ?** (projets avec pages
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
    robots de recherche autorisés, entraînement demandé au client,
    ni mesure ni publicité tant qu'aucun compte n'est fourni
    (emplacements et consentement préparés, identifiants par
    l'environnement). Réponses enregistrées dans le profil du
    projet. Brief complet qui tranche déjà : ne pas reposer,
    enchaîner. Détail : `conventions/general/seo-geo.md`.

11. **Projet e-commerce ?** Si le brief est muet, demander. Si oui,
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

12. **Mono-application ou multi-applications ?** Par défaut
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

13. **Architecture de rendu ?** SSR seul, **SSR + API (défaut si
    API demandée ; le front SSR ne consomme pas l'API en HTTP)**,
    SPA + API, API seule. Réponse au profil du projet.
14. **Langue par défaut ?** Application multilingue FR/EN imposée ;
    si le brief est muet, demander la langue par défaut
    (configurable), réponse au profil.

Projet généré complet : workflow CI/CD GitHub Actions présent,
`docker/` **obligatoire, jamais absent ni vide** : compose fonctionnel base de données et services (application si pertinent), `.env.dist` aligné, commande de démarrage dans le README, vérification que la base démarre ; pas de question, défaut présent, exception seulement si le brief tranche explicitement contre Docker (décision tracée). `.env.dist`, fichier de routage lisible — ou écart explicite signalé pour chaque autre élément absent. Pas de dossier vide
livré sans explication. **Vérification bloquante** : icônes
installées (manifeste front, lockfile, build SCSS, icône de
contrôle rendue ; repli local `app/assets/icons/` PHP vanilla /
WordPress seulement) avant de déclarer l'initialisation
terminée.

Ces questions relèvent du temps 1 (qualifier/découvrir) ; un brief
complet qui y répond les ferme sans interview, un brief muet les pose
en questions courtes regroupées, puis l'exécution enchaîne.

## Où vivent les documents

Racine du projet : `.git/`, `.ai/`, `.database/`, `.github/` (instructions scopées, agents, skills, workflows CI/CD), `app/` en mono-application (par défaut, code directement dans `app/`, dont `app/assets/`) ou `apps/<nom>/` par application en multi-applications justifié au cadrage, `docker/`, `docs/`.

- `.ai/` est le dossier de travail de l'agent : contexte, notes
  d'interview, brouillons de cadrage (`.ai/cadrage/`). Ce que
  l'assistant de code doit charger automatiquement vit aux endroits
  natifs (par exemple `AGENTS.md` court à la racine, instructions
  scopées par chemin, skills/agents aux formats natifs), pas dans
  `.ai/`.
- `docs/` porte les livrables validés : `docs/product/prd.md`,
  `docs/architecture/` (arc42 allégé + C4), `docs/adr/`,
  `docs/domain/` (glossaire, invariants, états),
  `docs/specs/<feature>/spec.md` (une spec par feature/changement).
- Les contrats machine-lisibles (OpenAPI, AsyncAPI, JSON Schema)
  vivent près du code qui les implémente, dans l'app concernée, et
  sont référencés depuis la spec de feature.
- Le suivi des tâches se fait sur GitHub (Issues + Projects), pour
  tous les projets, petits compris : pas de fichier de tâches local
  concurrent.

Génération non destructive : on ne crée que ce qui manque, on
n'écrase jamais un fichier existant sans accord explicite ; toute
génération est précédée d'un plan présenté brièvement et d'un diff
prévisualisé, puis appliquée dans la même exécution pour ce qui ne
détruit rien.

## Principes

1. **Non-invention.** Un fait non vérifié est une hypothèse marquée
   comme telle. Une proposition de l'agent n'est jamais présentée
   comme une exigence acceptée. Une entrée absente devient une
   question ouverte avec responsable et échéance.
2. **Problème avant solution.** Aucune capacité retenue sans le
   problème qu'elle résout et l'utilisateur qu'elle sert.
3. **Proportionnalité.** La profondeur suit l'enjeu : un outil
   interne simple ne reçoit pas le dossier d'une plateforme régulée.
   Alléger est permis ; l'allègement est décidé et tracé, pas subi.
4. **Finance et gouvernance tôt.** Budget cadre, décideur et
   critères d'arrêt se posent dès la définition, pas en fin de
   dossier quand tout est déjà engagé.
5. **Readiness par tranche.** On ne fige pas un dossier complet en
   big-bang : chaque tranche/feature passe sa propre Definition of
   Ready (ci-dessous) quand son tour vient.
6. **Validation humaine.** L'agent propose, le porteur tranche les
   arbitrages structurants, qui deviennent des ADR. Un brief
   complet assorti d'une demande de développer est déjà une
   décision du porteur : pas de validation séparée du plan.

## Les cinq temps

### Temps 1 — Qualifier / Découvrir

- **Question** : de quel projet s'agit-il, pour qui, avec quelles
  contraintes dures, et que sait-on vraiment ?
- **Actions** : qualifier (nature, horizon, risque, contraintes
  date/budget/réglementation/existant imposé, profondeur de cadrage
  proportionnée) ; conduire l'interview adaptative multi-points de
  vue (`framing-interview`) ; relire les sources existantes avant de
  questionner — on ne demande jamais ce qu'une source accessible dit
  déjà.
- **Sorties** : fiche de qualification (dans `.ai/cadrage/`), compte
  rendu d'interview, registres ouverts (hypothèses, questions,
  contradictions entre points de vue).
- **Gate** : le porteur confirme nature, profondeur et rôles
  d'interview activés. Aucune question bloquante sans responsable ni
  échéance.

### Temps 2 — Définir (PRD)

- **Question** : quel problème, pour quels acteurs, quelle valeur,
  quel périmètre — et combien, décidé par qui ?
- **Actions** : rédiger le PRD léger (gabarit
  `templates/documentation/product/prd-template.md`) : problème
  observable sans mentionner la solution, acteurs (utilisateurs,
  client payeur distinct le cas échéant, administrateurs), valeur et
  alternatives dont « ne rien faire », capacités cœur / secondaires /
  hors périmètre explicite, indicateurs de succès mesurables,
  confirmé / non confirmé, questions ouvertes, registre de risques
  unique (y compris risques externes), budget cadre, gouvernance,
  critères d'arrêt/pivot.
- **Sorties** : `docs/product/prd.md`, hypothèses critiques avec
  moyen de validation et critère d'invalidation.
- **Gate** : au moins un indicateur mesurable avant/après ; le hors
  périmètre est écrit ; le financeur a vu budget cadre et critères
  d'arrêt ; chaque capacité cœur trace vers un acteur et un élément
  de valeur.

### Temps 3 — Concevoir (RFC + C4/arc42 allégé + ADR)

- **Question** : comment le système est-il structuré, et quels choix
  sont irréversibles ?
- **Actions** : pour chaque sujet de conception non trivial, une RFC
  courte (gabarit `templates/documentation/architecture/rfc-template.md`) :
  problème, options, proposition, conséquences. L'architecture
  d'ensemble tient dans un arc42 allégé (sections 1, 3, 4, 5, 8, 9,
  11, 12) avec diagrammes C4 contexte et conteneur en Mermaid
  (gabarit `templates/documentation/architecture/architecture-template.md`).
  Le domaine (glossaire, invariants, états) est fixé dans
  `docs/domain/` (gabarit `templates/documentation/domain/domain-template.md`).
  Sécurité, données sensibles et obligations sont cadrées ici, pas
  après. Stacks et versions choisies à l'interview sont confirmées
  ou révisées, et tracées.
- **Sorties** : RFC acceptées, `docs/architecture/`, ADR MADR pour
  chaque décision structurante, exigences de sécurité/conformité,
  carte des dépendances externes avec alternatives ou plans de
  sortie.
- **Gate** : aucune dépendance critique sans alternative envisagée ;
  les choix irréversibles sont nommés comme tels ; les données
  sensibles et leur traitement sont cadrés ; les sujets juridiques
  sont signalés sans que l'agent se substitue à un avis
  professionnel.

### Temps 4 — Valider

- **Question** : le dossier raconte-t-il un seul et même projet, vu
  de tous les angles ?
- **Actions** : revue d'alignement (`alignment-review`) sur PRD,
  RFC, architecture, domaine et ADR ; traitement des findings
  (critique/haute/moyenne/basse) ; arbitrages du porteur tracés.
- **Sorties** : rapport de revue avec verdict go / go avec réserves /
  no-go, réserves assumées par écrit le cas échéant.
- **Gate** : aucun finding critique ouvert sans arbitrage ; un
  no-go assumé quand même est une décision tracée avec ses risques.

### Temps 5 — Livrer par tranches

- **Question** : quelle est la prochaine tranche verticale qui
  délivre de la valeur et teste l'hypothèse la plus risquée ?
- **Actions** : découper en tranches/features ordonnées par valeur
  et par risque ; pour chaque tranche, écrire la spec de feature
  (convention `specifications`, gabarit
  `templates/documentation/specifications/feature-spec-template.md`),
  puis le plan, puis les tâches en GitHub Issues/Projects ;
  implémenter sur une branche par feature, mergée dans `dev` une
  fois validée, `main` réservée à la publication (GitFlow maison) ;
  déployer progressivement quand la tranche le demande (gabarit
  `migration-rollout`).
- **Sorties** : specs de feature acceptées, issues, incréments
  livrés, PRD et architecture mis à jour au fil de l'eau — la
  baseline, c'est git, pas une cérémonie.
- **Gate** : la Definition of Ready de la tranche (ci-dessous),
  tranche par tranche. Les tranches suivantes restent au niveau
  PRD tant que leur tour n'est pas venu : spécifier trop tôt est un
  anti-pattern, spécifier après le code aussi.

Les temps sont ordonnés mais itératifs : une découverte au temps 3
peut rouvrir le temps 2. Le retour arrière est normal ; il est tracé
comme une révision, pas comme un échec.

## Definition of Ready par tranche

Une tranche est prête à être construite quand :

- [ ] elle trace vers une capacité du PRD, un acteur et un élément
      de valeur ;
- [ ] sa spec de feature est acceptée : exigences, critères
      d'acceptation observables, cas d'erreur et refus couverts, pas
      seulement le chemin nominal ;
- [ ] les règles de domaine touchées existent dans `docs/domain/`
      (états, invariants, permissions) ou sont ajoutées par la spec ;
- [ ] les contrats touchés sont définis en format machine-lisible
      (OpenAPI/AsyncAPI/JSON Schema) ou explicitement sans objet ;
- [ ] les exigences non fonctionnelles pertinentes sont chiffrées
      (performance, accessibilité, sécurité, conservation des
      données) ;
- [ ] les questions ouvertes bloquantes de la tranche sont fermées
      ou converties en risques assumés par écrit ;
- [ ] le déploiement (progressif ou non) et le retour arrière sont
      décrits à proportion du risque ;
- [ ] les tâches sont créées en GitHub Issues, estimables sans
      deviner les règles.

Un item non satisfait n'interdit pas toujours d'avancer : il est
fermé, converti en risque assumé signé par le porteur, ou motive un
report de la tranche. Ce qui est interdit, c'est de l'ignorer.

## Registres permanents

Quatre registres accompagnent le cadrage et survivent à la livraison :

1. **Hypothèses** : énoncé, criticité, moyen de validation, statut
   (à valider / validée / invalidée / assumée). Section du PRD.
2. **Questions ouvertes** : question, temps concerné, responsable,
   échéance, caractère bloquant ou non. Section du PRD, reprise
   dans les specs de feature concernées.
3. **Risques** : registre unique dans le PRD, repris en section 11
   de l'architecture pour les risques techniques. Pas de registre
   séparé des risques externes.
4. **Décisions** : ADR MADR dans `docs/adr/`, index tenu à jour.

## Conditions d'arrêt et de pivot

Posées au temps 2, revues à chaque gate. Signaux typiques :

- **Arrêt** : hypothèse critique invalidée sans alternative ; coût
  prévisionnel supérieur à la valeur plausible ; obligation légale
  incompatible avec le modèle ; financeur ou porteur défaillant ;
  dépendance critique disparue sans remplaçant.
- **Pivot** : problème réel mais cible différente ; valeur confirmée
  sur un sous-périmètre seulement ; canal fermé mais autre canal
  viable.
- **Accélération** : validation plus forte qu'attendu, fenêtre de
  marché ou réglementaire qui se referme.

Un arrêt décidé proprement est un résultat du cadrage, pas un échec :
le dossier, les hypothèses testées et les décisions restent
capitalisés.

## Erreurs et blocages

- Un temps bloqué par une information manquante ne bloque que ce qui
  en dépend ; les tranches indépendantes continuent.
- Un désaccord entre points de vue n'est pas tranché par l'agent :
  formulé, chiffré si possible, soumis au porteur.
- Si le porteur veut sauter le cadrage et exécuter directement,
  l'agent signale les risques, trace la décision, et ne prétend pas
  que le cadrage a eu lieu.
- Génération de fichiers : plan présenté brièvement, diff
  prévisualisé, application ensuite dans la même exécution,
  jamais d'écrasement silencieux. Ne pas s'arrêter à un
  pourcentage : aller au bout du périmètre demandé (fini =
  fonctionnalités développées, dépendances installées, fixtures
  chargées, tests verts, README de démarrage à jour, commit
  effectué ; boucle checklist-verifier en fin d'exécution jusqu'à
  checklist verte ou blocage réel documenté ; compte rendu
  seulement à la fin ou sur blocage réel), ou dire
  précisément le blocage.

## Annexe — Checklist des 13 phases, mappée sur les cinq temps

L'ancien découpage en 13 phases reste disponible comme checklist de
couverture : chaque phase doit être traitée, allégée par décision
tracée, ou déclarée sans objet — mais elle ne dicte plus l'ordre du
travail ni des gates en cascade.

| # | Phase | Temps | Où ça vit |
|---|---|---|---|
| 0 | Qualifier | 1 | Fiche de qualification (`.ai/cadrage/`) |
| 1 | Interview | 1 | Compte rendu, questions ouvertes |
| 2 | Problème et hypothèses | 2 | PRD § problème, registre d'hypothèses |
| 3 | Utilisateurs | 2 | PRD § acteurs |
| 4 | Valeur et modèle | 2 | PRD § valeur, indicateurs |
| 5 | Capacités cœur | 2 | PRD § périmètre, hors périmètre |
| 6 | Expérience | 2–3 | PRD § parcours ; principes UX en architecture §8 |
| 7 | Architecture | 3 | RFC, arc42 allégé + C4, ADR |
| 8 | Sécurité, privacy, legal | 3 | Architecture §8, ADR, sujets à valider |
| 9 | Delivery et opérations | 3, 5 | Architecture §8 ; déploiement par tranche |
| 10 | Finance et gouvernance | 2 (remontée tôt) | PRD § budget, gouvernance, arrêt/pivot |
| 11 | Revue multi-rôles | 4 | Rapport `alignment-review` |
| 12 | Definition of Ready | 4–5 | Verdict de revue + DoR par tranche |

## Résultat attendu

- Un PRD léger validé, une architecture allégée lisible, des ADR
  traçables, un domaine nommé une fois pour toutes.
- Des tranches ordonnées, chacune spécifiée juste à temps et prête
  selon sa DoR, suivies sur GitHub.
- Ou une décision d'arrêt/pivot tracée, dossier capitalisé.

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
