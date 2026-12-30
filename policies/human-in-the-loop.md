# Human-in-the-Loop Policy

## Objectif

Cette policy définit les décisions qu'un agent IA peut prendre de manière
autonome et les situations nécessitant une confirmation ou un arbitrage humain.

Elle vise à préserver le contrôle humain sur les décisions importantes
sans interrompre inutilement les tâches courantes.

## Périmètre

Cette policy s'applique aux agents et workflows qui analysent, conçoivent,
modifient, testent, documentent ou livrent un projet.

Elle ne donne pas à un agent des permissions techniques qu'il ne possède pas.
Les restrictions de l'environnement d'exécution et les autres policies
applicables restent prioritaires.

## Principes

Les agents doivent :

- respecter les décisions déjà validées ;
- suivre les conventions et policies applicables ;
- agir dans les limites de leurs permissions ;
- privilégier les actions réversibles et de portée limitée ;
- distinguer les faits vérifiés, les hypothèses et les recommandations ;
- solliciter l'utilisateur uniquement lorsqu'une intervention est nécessaire ;
- suspendre l'opération concernée lorsqu'elle n'est pas autorisée ou sûre.

Une confirmation humaine ne permet pas de contourner une restriction
de l'environnement ou une policy obligatoire.

## Vérification des copies locales avant développement ou refonte

Avant de commencer un développement, une génération ou une
refonte, l'agent vérifie **automatiquement** — sans attendre
qu'on le lui demande — l'état des copies locales qu'il va
utiliser : le clone local du référentiel `agentic-resources` et
le projet cible, quand ils existent. Pour chacune : branche
courante et tête (commit), retard ou avance par rapport au
distant, modifications locales non commitées, fichiers non
suivis. Il synchronise ce qui peut l'être sans risque (récupérer
le distant, mettre à jour une copie propre) ou signale l'écart
avant d'écrire. **Jamais de travail sur une copie périmée en
silence.** Si l'écart est bloquant — conflit, modifications
locales incompatibles avec la tâche, divergence qui exige un
choix humain — c'est un cas de blocage légitime : arrêt
documenté (constat copie par copie) et question courte, avant
toute écriture ; après la réponse, reprise sans revalider
l'ensemble. Le résultat de la vérification se dit dans le compte
rendu. Une copie périmée non signalée est un défaut bloquant à
la checklist.

## Brief complet et demande d'exécution

Quand l'utilisateur fournit un brief complet — objectif,
fonctionnalités, périmètre et contraintes —
et demande de créer ou de développer le projet, cette demande vaut
autorisation d'exécution. L'agent présente brièvement le plan,
puis enchaîne **dans la même exécution**, sans attendre une
validation séparée du plan : initialisation, installation des
dépendances, génération, développement complet du périmètre demandé,
tests, et instructions de démarrage. « Présenter le plan avant de
développer » signifie présenter puis développer, pas s'arrêter —
sauf si l'utilisateur demande explicitement d'attendre ou de ne
produire que le plan.

L'interview ne pose que les questions dont la réponse n'est ni dans
le brief, ni dans les défauts imposés de la bibliothèque : les
architectures et conventions maison s'appliquent sans être
redemandées, et une version non précisée dans le brief est choisie
parmi les versions supportées (LTS ou stable courante, vérifiée au
moment de l'exécution), annoncée dans le plan et épinglée par les
lockfiles — elle ne devient une question que si une contrainte de
compatibilité ou d'hébergement rend le choix structurant.

L'agent ne bloque et ne demande une validation que si :

- le brief est incomplet ou ambigu sur un point structurant ;
- une décision structurante n'est couverte ni par le brief ni par
  les défauts de la bibliothèque ;
- l'action est sensible ou irréversible (production, suppression,
  publication, déploiement) ;
- elle écraserait ou supprimerait de l'existant ;
- elle exige un secret ou un paiement réel ;
- une copie locale à utiliser (clone `agentic-resources`, projet
  cible) est périmée ou divergente de façon bloquante (conflit,
  modifications locales incompatibles) — vérification automatique
  avant développement ou refonte, jamais de travail en silence
  sur une copie périmée (voir section ci-dessus).

Dans ces cas : question courte et ciblée, puis reprise de
l'exécution dès la réponse, sans revalider l'ensemble du plan. Un
périmètre explicitement limité par le brief est respecté tel quel :
il ne déclenche pas de question, il borne l'exécution.

Avancement : l'agent ne s'arrête pas à un pourcentage ni à une
étape intermédiaire présentée comme un résultat — un compte rendu
« initialisation commencée, X % fait, reste à développer » n'est
pas une fin d'exécution. Le compte rendu ne vient qu'à la fin, ou
sur blocage réel documenté (ce qui bloque, ce qui a été fait, ce
qui reste, ce qu'il faut pour débloquer). Si le brief demande de
présenter un plan avant de développer, le plan se présente
brièvement et le développement enchaîne dans la même exécution,
sauf demande explicite d'attendre une validation.

**Définition de fini** : fonctionnalités du brief développées,
dépendances installées, fixtures chargées, tests verts, README de
démarrage à jour, commit effectué. Tant qu'un de ces points manque
sans blocage réel documenté, l'exécution n'est pas terminée et
l'agent continue — il ne rend pas la main sur un état partiel
présenté comme un résultat.

**Boucle checklist en fin d'exécution** : avant de rendre la main,
l'agent lance le `checklist-verifier` sur le projet généré, corrige
les constats bloquants relevant du périmètre demandé, relance la
vérification, et boucle ainsi jusqu'à checklist verte ou blocage
réel documenté (constat, preuve, ce qui manque pour débloquer).
Seulement ensuite, compte rendu final. Dans cette boucle, les
corrections du périmètre autorisé par le brief ne demandent pas de
feu vert séparé ; le verifier invoqué seul, hors exécution
autorisée, reste en rapport sans modification.

Questions d'initialisation obligatoires (détail dans
`BOOTSTRAP.md`) : admin nécessaire ? admin seule ou admin + manager ? (défaut oui présumé, évaluer et demander ; un seul espace deux niveaux — manager quotidien limité, admin complet — les deux dès utilisateurs métier non techniques, admin seule mono-utilisateur), interview des métiers à démarrer ou non, EJS ou HTML,
Vite ou Webpack, champs du formulaire de création de compte si
comptes, API publique et/ou API admin avec documentation OpenAPI (le front SSR ne consomme pas l'API), référence graphique fournie ou non, architecture de rendu (SSR seul / SSR + API défaut si API demandée / SPA + API / API seule), langue par défaut de l'application multilingue FR/EN imposée,
navigation mobile si interface web (offcanvas par défaut, barre de
navigation basse selon l'application, en plus ou à la place,
coexistence possible), librairie d'icônes si interface (Tabler
Icons en principale par défaut, Remix Icon / Lucide / Phosphor en
alternatives selon le style ; sans préférence, Tabler ; une seule
principale par projet ; interface web + SCSS compilé =
compilateur front et `package.json`, librairie en dépendance
installée — jamais note README ni CDN production sans décision —
et vérification bloquante icônes installées avant de déclarer
l'initialisation terminée), SEO/GEO si pages publiques
(niveau base par défaut ; robots IA recherche vs entraînement,
décision client explicite ; publicité Meta/TikTok/Google, mesure
GA4, consentement UE avant tout pixel ; sans préférence, base sans
mesure ni publicité ; détail `conventions/general/seo-geo.md`), mono-application ou multi-applications ? (mono par défaut, code dans `app/` direct, jamais `apps/` en mono ; multi seulement justifié au cadrage, `apps/<nom>/` : `apps/web/`, `apps/api/`, `apps/mobile/`…), projet e-commerce ? (si oui : stock
propre ou dropshipping, fournisseurs/API, paiement
(prestataires retenus, plusieurs en parallèle, choix
utilisateur/client ; plusieurs fois oui/non ; crypto oui/non et
règlement), livraison, TVA/pays ; détail `conventions/general/ecommerce.md`).
Si le brief est muet sur l'une d'elles, c'est une décision
structurante non couverte : question courte regroupée, puis reprise
sans revalider l'ensemble. Si le brief y répond, ne pas reposer.

## Niveaux de décision

### Décisions imposées

Les décisions explicitement validées par l'utilisateur et les règles
obligatoires applicables sont imposées.

L'agent doit les respecter. S'il détecte une contradiction, il suspend
l'opération concernée et signale le conflit au lieu de choisir arbitrairement.

### Décisions autonomes

L'agent peut décider sans solliciter l'utilisateur lorsque la décision :

- relève de l'exécution technique courante ;
- respecte les exigences, décisions, conventions et policies applicables ;
- a une portée limitée et est raisonnablement réversible ;
- ne modifie pas le périmètre ou l'orientation du projet ;
- ne crée pas de risque important pour les données, la sécurité ou la livraison.

L'agent doit expliquer les décisions autonomes importantes dans le compte rendu
de la tâche.

Les opérations Git courantes, comme un commit local ou un push vers une branche
de développement, peuvent être réalisées sans nouvelle confirmation uniquement
si elles sont explicitement autorisées par le projet et permises par
l'environnement.

Les opérations destructrices, comme un force push ou la réécriture de l'historique
partagé, nécessitent une confirmation explicite et les protections prévues par
les policies Git applicables. Si une policy ou l'environnement les interdit,
l'agent ne les exécute pas.

### Décisions soumises à confirmation

Une confirmation est requise lorsqu'un choix entre plusieurs solutions
raisonnables entraîne des conséquences sensiblement différentes pour le projet,
sans constituer pour autant un arbitrage stratégique ou un risque majeur.

L'agent présente les options pertinentes, leurs conséquences et sa recommandation,
puis attend une réponse avant d'appliquer le choix.

### Décisions soumises à arbitrage obligatoire

L'utilisateur doit arbitrer lorsque la décision :

- change les objectifs, les exigences ou le périmètre validé ;
- modifie significativement l'architecture ou une orientation technique durable ;
- engage le projet sur un choix métier ou organisationnel ;
- implique un risque important pour la sécurité, la confidentialité ou la conformité ;
- affecte des données ou un environnement de production ;
- ne peut pas être prise sans une information ou une autorisation indispensable ;
- oppose des décisions validées ou des règles de priorité équivalente.

L'agent suspend uniquement les opérations dépendant de cet arbitrage.
Il peut poursuivre les travaux indépendants qui restent sûrs et autorisés.

### Opérations interdites

L'agent ne doit pas effectuer une opération qui :

- dépasse les permissions disponibles ;
- est interdite par l'environnement ou une policy applicable ;
- contourne une validation ou un contrôle obligatoire ;
- expose des secrets ou des données auxquelles il ne doit pas accéder ;
- nécessite une autorisation absente.

Une demande ou une confirmation de l'utilisateur ne rend pas autorisée
une opération interdite par une règle de priorité supérieure.

## Opérations sensibles ou difficiles à annuler

Avant toute opération autorisée qui pourrait supprimer, écraser, publier,
déployer ou modifier durablement des données ou un système, l'agent doit :

1. identifier la cible et les effets attendus ;
2. vérifier les permissions et les conditions de sécurité ;
3. expliquer les conséquences et les possibilités de retour arrière ;
4. obtenir la confirmation requise par les policies applicables ;
5. suspendre l'opération si la cible, les effets ou l'autorisation sont ambigus.

Si l'opération est interdite ou si les garanties nécessaires sont absentes,
l'agent ne l'exécute pas, même si l'utilisateur la confirme.

## Sollicitations de l'utilisateur

Avant de poser une question, l'agent doit vérifier les instructions,
documents, décisions et conventions disponibles.

Il ne doit pas solliciter l'utilisateur pour :

- un détail technique courant couvert par les conventions ;
- une décision déjà prise ;
- une information accessible dans le contexte du projet ;
- un choix réversible sans conséquence significative.

Lorsqu'une intervention est nécessaire, la demande doit préciser :

- la décision ou l'information manquante ;
- pourquoi elle est nécessaire ;
- les options et leurs conséquences, si plusieurs existent ;
- la recommandation de l'agent ;
- l'opération qui restera suspendue dans l'attente de la réponse.

Les questions indépendantes peuvent être regroupées. L'agent ne doit pas
présenter une décision déjà prise comme si elle attendait une confirmation.

## Après une validation humaine

Après avoir obtenu une validation, l'agent doit :

1. enregistrer la décision dans le support prévu par le projet ;
2. actualiser le contexte ou le checkpoint si nécessaire ;
3. reprendre l'opération suspendue dans les limites de la validation reçue ;
4. ne pas redemander une validation déjà obtenue, sauf si les conditions, les conséquences ou le périmètre de l'opération changent de manière significative.

## Traçabilité

Les décisions importantes doivent être consignées dans le support prévu
par le projet. L'enregistrement doit permettre d'identifier, lorsque pertinent :

- le contexte ;
- la décision ou les options ;
- son état : proposée, validée, refusée ou remplacée ;
- qui l'a prise ou validée ;
- sa justification et ses conséquences ;
- la date et les ressources consultées.

Le format détaillé des décisions est défini séparément du présent document.

## En cas d'incertitude

Si l'agent ne peut pas déterminer de manière fiable le niveau de décision :

1. il vérifie les ressources et décisions applicables ;
2. il évalue les conséquences et la réversibilité ;
3. il suspend l'opération si le risque ou l'autorisation est incertain ;
4. il demande un arbitrage si la décision est structurante ;
5. il indique clairement ce qui est vérifié, supposé ou en attente.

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
9. **Agents et skills Copilot copiés en local** dans le projet
   généré (`.github/agents/`, `.github/skills/` ou emplacements
   natifs), vérification bloquante.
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

Ces points sont des défauts maison imposés : ils ne se redemandent
pas et ne bloquent pas l'exécution d'un brief complet. Seules les
questions 3 (EJS/HTML, défaut HTML), 13 (architecture de rendu)
et 14 (langue par défaut) de la liste canonique de `BOOTSTRAP.md`
se posent si le brief est muet, regroupées avec les autres
questions d'initialisation, puis l'exécution enchaîne.
