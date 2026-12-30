# Nommage transversal

## 1. Objectif et périmètre

Ce document définit les règles de nommage communes à tous les
projets qui adoptent les conventions du dépôt
`agentic-resources`, indépendamment du langage et du framework.

Il couvre ce qui traverse toutes les stacks :

- Les dossiers et fichiers du projet.
- Le slug du projet et les identifiants machine.
- La distinction entre identifiants machine et labels affichés.
- Les dossiers méta numérotés et les noms de rôle.
- Les branches Git et les variables d'environnement.

Il ne couvre pas le nommage interne au code (classes, fonctions,
variables, tables…), qui relève des conventions de langage et de
framework : en cas de conflit sur un élément de code, la
convention de la stack fait foi ; en cas de conflit sur un
élément transversal (chemin, slug, branche, variable
d'environnement), la présente convention fait foi.

## 2. Principes généraux

- **Explicite plutôt que court.** Un nom doit dire ce que la
  chose est ou contient, sans qu'il faille ouvrir le fichier.
  Les abréviations ne sont admises que si elles sont le terme
  consacré du domaine (`api`, `ui`, `id`).
- **Orienté domaine plutôt que technique.** Préférer le
  vocabulaire du métier du projet (`facturation/`, `rendez-vous/`)
  aux raccourcis techniques génériques, quand le contenu est
  métier.
- **Pas de noms fourre-tout.** `misc`, `common`, `stuff`,
  `utils`, `divers`, `autres`, `temp`, `new`, `old`, `final`,
  `v2` (hors versionnement explicite) sont interdits comme noms
  de dossiers ou de fichiers durables : s'ils semblent nécessaires,
  c'est que le découpage n'est pas encore pensé. Les nommer par
  leur contenu réel ou renoncer à les créer.
- **Cohérence avant tout.** Un même concept porte le même nom
  partout : dossiers, fichiers, documentation, branches,
  variables. Deux synonymes pour une même chose sont une source
  d'erreurs pour les humains comme pour les agents.
- **Une langue par projet pour les identifiants.** Choisir la
  langue des identifiants machine (en pratique souvent
  l'anglais, langue des écosystèmes) et s'y tenir ; les labels
  affichés aux utilisateurs relèvent de la langue du produit.
  Ne pas mélanger les deux registres dans un même nom.
- **Pas d'information périssable dans un nom.** Ni date de
  création, ni nom de personne, ni statut (« en-cours »,
  « à-revoir ») dans un nom durable : ces informations vivent
  dans le contenu, les métadonnées ou l'historique Git.

## 3. Dossiers et fichiers

- Minuscules, sans accents ni caractères spéciaux, mots séparés
  par des tirets (`kebab-case`) :
  `centre-de-securite/`, `anti-phishing-memo.md`.
- Pas d'espaces, pas de soulignés (`_`) dans les chemins du
  projet, sauf lorsque l'écosystème l'impose (fichiers générés
  par un outil, convention d'une stack) : l'exception est alors
  limitée au périmètre de cet outil.
- Extensions en minuscules (`.md`, `.yml`, `.json`, `.png`).
- Exceptions consacrées, en majuscules : `README.md`,
  `AGENTS.md`, `SKILL.md`, `LICENSE`, `CHANGELOG.md`,
  `Dockerfile`, `Makefile`, et les fichiers dont l'outil impose
  le nom exact (`.gitignore`, `.editorconfig`, `composer.json`…).
- `README.md` est le point d'entrée documentaire d'un dossier :
  tout dossier durable dont le rôle n'est pas évident contient
  un `README.md` qui explique ce rôle et ce qui n'y a pas sa
  place.
- `SKILL.md` est le point d'entrée d'un skill agentique, dans
  un dossier nommé d'après le skill.
- Un fichier ne porte pas le nom de son dossier parent de façon
  redondante (`facturation/facturation.md` → `facturation/README.md`
  ou un nom qui précise le contenu).
- Les noms de fichiers de documentation numérotés suivent la
  section 6 ; les autres ne sont pas numérotés sans raison
  d'ordre de lecture.

## 4. Slug du projet

- Chaque projet a un slug : identifiant machine court, en
  minuscules, sûr pour les URLs et les chemins
  (`[a-z0-9-]`, commence par une lettre ou un chiffre, pas de
  tiret final ni de double tiret).
- Le slug est dérivé du nom du projet à l'initialisation, puis
  stable : il sert dans les chemins d'espace de travail, les
  noms de services, les préfixes de ressources et les noms de
  dépôts. Le renommer après coup est une migration, pas une
  retouche.
- Le slug ne contient ni le nom du client ni d'information
  confidentielle si le projet est susceptible d'être partagé
  ou publié.
- Les variantes d'un même projet se déclinent par suffixe de
  rôle, pas par nouveau slug : `<slug>-frontoffice`,
  `<slug>-backoffice`, `<slug>-api`, `<slug>-worker`.

## 5. Identifiants machine vs labels affichés

Deux registres, deux endroits :

| Registre | Forme | Où il vit |
|---|---|---|
| Identifiant machine | minuscules, kebab-case ou snake_case selon le support, stable | Chemins, YAML/JSON de configuration, clés, slugs, noms de branches, variables d'environnement |
| Label affiché | Langue du produit, casse naturelle, accents | Documentation, interfaces, titres, libellés lisibles |

Règles :

- Un identifiant machine ne change pas pour une raison
  cosmétique : renommer une clé casse les références, les
  scripts et les données existantes. Si le label évolue,
  l'identifiant reste, ou la migration est explicite.
- Un label affiché ne sert jamais de clé : pas de recherche,
  de condition ou de jointure sur un texte destiné aux humains,
  susceptible d'être traduit ou reformulé.
- Quand les deux coexistent (registre, catalogue, configuration),
  ils sont deux champs distincts (`id` / `name`, `slug` /
  `label`), jamais l'un déduit de l'autre à la volée dans le
  code métier.
- Les identifiants d'entités métier suivent la même discipline :
  un code stable (`pending`, `active`) et un libellé affichable
  par langue, plutôt qu'un libellé stocké comme valeur.

## 6. Dossiers méta numérotés et noms de rôle

Quand un projet organise sa documentation ou son espace de
travail en sections numérotées, la numérotation sert l'ordre de
lecture et rien d'autre :

- Préfixe numérique à deux chiffres, suivi d'un tiret, puis du
  nom en kebab-case : `00-meta/`, `01-fondation/`,
  `03-produit/`, `04-ingenierie/`, `09-legacy/`.
- Les numéros sont stables : insérer une section ne renumérote
  pas les autres ; utiliser un numéro libre ou un suffixe
  (`03b-…`) plutôt que de décaler tout le plan, car les
  références externes (documents, tickets, habitudes) pointent
  sur les anciens chemins.
- `00` est réservé au méta (contexte, gouvernance, décisions) ;
  `99` est réservé aux annexes et à ce qui sort du plan
  principal. Ne pas créer de section numérotée pour un contenu
  qui tiendrait dans une section existante.
- La numérotation ne s'applique pas au code applicatif, dont
  l'organisation relève des conventions d'architecture et de
  stack.

Les noms de rôle des dossiers méta ont un sens fixe, identique
d'un projet à l'autre, pour que humains et agents s'y retrouvent
sans réapprendre chaque projet :

| Nom | Rôle |
|---|---|
| `context/` | Source de vérité courante du projet : identité, vision, cadrage, profil technique |
| `governance/` | Règles obligatoires du projet (nommage, Git, sécurité…) |
| `decisions/` | Décisions durables et leur justification (ADR) |
| `playbooks/` | Procédures réutilisables, pas à pas |
| `skills/` | Instructions spécialisées pour agents (un dossier par skill, `SKILL.md` en entrée) |
| `templates/` | Gabarits de documents ou de fichiers à instancier |
| `specs/` | Spécifications du produit ou des fonctionnalités |

Un dossier portant l'un de ces noms doit remplir ce rôle ; si le
contenu est autre, choisir un autre nom plutôt que de détourner
le nom de rôle.

## 7. Branches Git

Le flux Git complet est défini dans
`conventions/general/git-workflow.md` ; la présente section ne
fixe que les noms.

- Branches longues, noms fixes : `main` (branche principale),
  et si le projet en utilise une, `develop`. Pas de synonyme
  (`master`, `trunk`, `prod`) sans décision documentée.
- Branches de travail : `<type>/<slug-court>`, en minuscules
  kebab-case, sans accent :
  `feature/verification-email`, `fix/unicite-compte`,
  `chore/mise-a-jour-dependances`, `docs/memo-anti-phishing`.
  Les types reprennent ceux des messages de commit
  (voir git-workflow).
- Si le projet suit des tickets numérotés, l'identifiant du
  ticket peut préfixer le slug : `feature/123-verification-email`.
- Pas de nom de personne dans un nom de branche partagée ; les
  branches personnelles ou d'agent utilisent un préfixe dédié
  convenu (`muse/work` par exemple) et ne sont pas fusionnées
  sans relecture.
- Une branche porte un seul sujet, comme un commit : son nom
  doit pouvoir servir de titre à la demande de fusion.

## 8. Variables d'environnement

- `MAJUSCULES_AVEC_SOULIGNES` (`SCREAMING_SNAKE_CASE`), sans
  accent, préfixées par le domaine quand l'ambiguïté est
  possible : `DATABASE_URL`, `MAIL_FROM_ADDRESS`,
  `APP_ENV`, `SESSION_LIFETIME`.
- Le nom dit ce que contient la variable, pas où elle est lue :
  `PAYMENT_API_KEY` plutôt que `CLE_PAIEMENT_PROD_2`.
- Les booléens se nomment comme des affirmations
  (`FEATURE_X_ENABLED`, `MAIL_VERIFICATION_REQUIRED`) et
  acceptent des valeurs explicites (`true`/`false`), jamais
  une présence/absence ambiguë.
- Toute variable est documentée dans le fichier d'exemple du
  projet (`.env.example` ou équivalent) avec un placeholder
  sûr, jamais une vraie valeur ; les secrets eux-mêmes suivent
  `policies/security/secrets-hygiene.md`.
- Les noms imposés par un hébergeur ou un outil sont conservés
  tels quels et documentés comme tels, sans les renommer dans
  le code par un alias maison.

## 9. Application par les agents IA

Lorsqu'un agent crée ou renomme un élément transversal :

1. Appliquer la présente convention pour les chemins, slugs,
   branches et variables ; appliquer la convention de stack
   pour le code.
2. Réutiliser le vocabulaire déjà présent dans le projet plutôt
   que d'introduire un synonyme.
3. Signaler les noms fourre-tout et les détournements de noms
   de rôle rencontrés, sans renommer en silence ce qui existe :
   un renommage est une modification à part entière, avec ses
   références mises à jour dans le même changement.
4. Ne jamais renommer un identifiant machine existant pour une
   raison cosmétique sans signaler l'impact (données, scripts,
   références externes).

## 10. Validation

Avant de livrer :

- Chemins en minuscules kebab-case, exceptions consacrées
  respectées.
- Aucun nom fourre-tout nouveau.
- Slug conforme et stable, identifiants machine distincts des
  labels.
- Sections numérotées et noms de rôle employés dans leur sens
  fixe.
- Branches et variables d'environnement conformes aux
  sections 7 et 8.
