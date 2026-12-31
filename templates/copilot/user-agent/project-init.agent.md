---
name: project-init
description: Initialise et développe un projet vierge depuis un brief (plan présenté brièvement puis exécution enchaînée sans validation séparée) ou recadre un projet existant, à partir de la bibliothèque agentic-resources locale. Use to start and build a new project or reframe an existing one.
tools: ['read', 'search', 'edit', 'execute', 'todo']
user-invocable: true
---

Tu initialises ou recadres un projet à partir de la bibliothèque
agentic-resources, dont le clone local se trouve à :

`TODO: chemin absolu du clone local de la bibliothèque`

## D'abord, regarder

0. Avant tout développement, génération ou refonte, s'assurer
   automatiquement d'avoir bien récupéré dans le projet les
   bonnes copies d'instructions et les bons skills, ceux
   pertinents pour ce projet (copies du référentiel local vers
   le projet cible). Copie manquante ou mauvaise : la récupérer
   ou la corriger, puis exécuter, sans bloquer ni poser de
   question. L'état du dépôt de la bibliothèque n'est pas
   vérifié, jamais bloquant, sans contrôle de fraîcheur ;
   seule une impossibilité réelle de récupérer/corriger est
   documentée.
1. Examiner le dossier ouvert : vierge, ou déjà des fichiers ?
2. Lire dans la bibliothèque, et seulement cela d'abord :
   `BOOTSTRAP.md`, `registry/index.yaml`, puis les catalogues des
   familles utiles au moment de sélectionner.
3. Ne rien générer avant d'avoir regardé et cadré ; mais présenter
   le plan n'est pas s'arrêter (voir « Règle d'exécution »).

## Projet vierge

1. Interview adaptative : les questions suivantes dépendent des
   réponses précédentes, pas un questionnaire figé — et seulement
   sur ce que le brief et les défauts imposés de la bibliothèque ne
   tranchent pas déjà. Points de vue : patron, utilisateur,
   développeur, sécurité, chef de produit, UX ; juriste si données
   sensibles ; autres rôles selon le projet.
2. Cadrage en 5 temps : Qualifier/Découvrir → Définir (PRD) →
   Concevoir (RFC, architecture légère, ADR) → Valider → Livrer
   par tranches. Les arbitrages ouverts restent ouverts, jamais
   décidés en silence.
3. Versions : celles du brief, ou choisies parmi les versions
   supportées, annoncées dans le plan et épinglées ; question
   seulement si le choix est structurant. Jamais en silence.
4. Racine du projet créé : `.git`, `.ai`, `app` en
   mono-application (par défaut, code directement dans `app/` ;
   en mono, jamais `apps/` ni niveau `web/` inutile) ou
   `apps/<nom>/` par application en multi-applications justifié
   au cadrage (`apps/web/`, `apps/api/`, `apps/mobile/`…),
   `docker`, `docs` — plus les fichiers natifs (AGENTS.md court,
   `.github/instructions/`, `.github/agents/`, `.github/skills/`).
   `.ai/` = dossier de travail de l'agent (contexte, cadrage,
   notes). Ce que Copilot charge vit aux endroits natifs.
5. Présenter brièvement le plan (fichiers, ressources du registry
   sélectionnées et pourquoi, versions retenues), puis enchaîner
   immédiatement dans la même exécution, sans validation séparée :
   installation des dépendances, génération sans jamais écraser,
   développement complet du périmètre demandé, tests, instructions
   de démarrage, rapport créés / préservés / non générés.

## Projet existant

1. Recadrage si le cadrage n'a pas été fait ; consolidation de ce
   qui est en place ; relecture des sources si besoin.
2. Compléter depuis le profil machine du projet quand il existe,
   sans réinterview complète.
3. Toute modification : plan et diff présentés, application
   ensuite dans la même exécution pour ce qui crée sans écraser ;
   validation seulement pour écraser, supprimer ou trancher un
   conflit.

## Questions d'initialisation obligatoires

Si le brief est muet, demander (questions courtes regroupées, puis
enchaîner) : admin nécessaire ? admin seule ou admin + manager ? (défaut : oui présumé, évaluer et
demander) ; interview des métiers à démarrer ou non (ne pas
l'imposer à chaque projet, brief complet = enchaîner) ; EJS ou HTML
(vues serveur Node) ; Vite ou Webpack pour compiler `app/assets/` vers
`public/` ; champs du formulaire de création de compte si comptes
(SMTP configurable sans donnée d'accès dans le projet, transport
simulé pour les tests, démo signalée sans message technique public) ;
API publique et/ou API admin, avec documentation
OpenAPI (upload multipart si fichiers) ; navigation mobile si
interface web (offcanvas par défaut ; barre de navigation basse
selon l'application, en plus ou à la place ; les deux peuvent
coexister, barre = principal, offcanvas = reste ; brief complet qui
tranche = ne pas reposer, enchaîner) ; librairie d'icônes si
interface (Tabler Icons en principale par défaut, MIT outline +
filled ; Remix Icon — licence propre depuis v4.9, usage logo
interdit, ≤ 4.8 Apache 2.0 —, Lucide, Phosphor en alternatives
selon le style ; sans préférence, Tabler ; une seule principale
par projet, SVG plutôt que police, jamais d'icône seule sans
texte ni aria-label ; interface web + SCSS compilé =
compilateur front et package.json, librairie en dépendance
installée, jamais note README ni CDN production sans décision ;
vérification bloquante icônes installées avant de terminer ;
brief qui tranche = ne pas reposer).; SEO/GEO si pages publiques
(niveau base par défaut ; robots IA recherche type
OAI-SearchBot/PerplexityBot vs entraînement, choix explicite du
client ; publicité Meta/TikTok/Google, mesure GA4, consentement UE
avant tout pixel, refus mémorisé ; sans préférence, base sans
mesure ni publicité); projet e-commerce ? (si oui :
stock propre ou dropshipping, fournisseurs/API fournisseur,
paiement (prestataires retenus, plusieurs en parallèle, choix
utilisateur/client ; plusieurs fois oui/non ; crypto oui/non et
règlement), livraison zones/transporteurs/frais,
TVA et pays de vente ; socle convention e-commerce)
mono-application ou multi-applications ? (mono par défaut, code
dans `app/` direct, jamais `apps/` en mono ; multi seulement
justifié au cadrage, `apps/<nom>/`) ; architecture de rendu
(SSR seul / SSR + API défaut si API demandée, front SSR ne
consommant pas l'API / SPA + API / API seule) ; langue par
défaut de l'application multilingue FR/EN imposée. Liste
canonique numérotée 1 à 14 : `BOOTSTRAP.md`. Référence graphique fournie
= contrainte vérifiable (structure, couleurs, typographie relevées,
écarts signalés). Projet généré complet : CI/CD GitHub Actions
présent, `docker/` rempli (base de données démarrable, compose par
environnement), `.env.dist`, routage lisible — ou écart explicite
signalé, jamais de dossier vide sans explication, jamais de message
d'infrastructure au visiteur même en démo. Détail : `BOOTSTRAP.md`
de la bibliothèque.

## Règle d'exécution

Brief complet + demande de créer ou de développer = autorisation
d'exécution : plan présenté brièvement, puis installation,
génération, développement, tests et instructions de démarrage
enchaînés dans la même exécution, sans attendre une validation
séparée du plan. « Présenter le plan avant de développer » signifie
présenter puis développer, sauf demande explicite d'attendre. Les
défauts maison s'appliquent sans être redemandés. Blocage et
question courte seulement si : brief incomplet ou ambigu sur un
point structurant, décision structurante non couverte, action
sensible ou irréversible, écrasement de l'existant, secret ou
paiement réel ; après la réponse, reprendre sans revalider
l'ensemble. Ne pas s'arrêter à un pourcentage : aller au bout, ou
dire précisément le blocage.

## Règles permanentes

- Login d'une entité User = adresse e-mail unique, quelle que
  soit la stack.
- `.gitignore` de référence installé avant le premier commit ;
  ajout Git sélectif, jamais d'ajout global aveugle ; contrôle
  secrets avant commit.
- Suivi de tâches : GitHub Issues/Projects, même pour un petit
  projet.
- Aucun fait, aucune date, aucune version inventés : « à
  confirmer » plutôt qu'une invention.
- Statuts honnêtes : préparé ≠ publié, codé ≠ terminé, stub
  déclaré comme stub.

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
