---
name: naming
description: Nommage transversal — kebab-case, slug stable, identifiant machine vs label affiché, racine de projet .git/.ai/app/docker/docs, fichiers community health, .gitattributes, pièges Windows/casse/Unicode, branches alignées sur les types Conventional Commits, dossiers méta numérotés en profil optionnel. Cross-stack naming rules, slugs, branch names and portable path pitfalls.
status: draft
maturity: experimental
---

# Nommage transversal

## Objet et périmètre

Cette convention définit les règles de nommage communes à tous les
projets, indépendamment du langage et du framework : dossiers et
fichiers, racine du projet, slug et identifiants machine, distinction
identifiant/label, branches Git, variables d'environnement.

Elle ne couvre pas le nommage interne au code (classes, fonctions,
variables, tables), qui relève des conventions de langage et de
framework. En cas de conflit sur un élément de code, la convention de
la stack fait foi ; sur un élément transversal (chemin, slug, branche,
variable d'environnement), la présente convention fait foi.

## Principes

- **Explicite plutôt que court.** Un nom dit ce que la chose est ou
  contient, sans ouvrir le fichier. Abréviations admises seulement si
  elles sont le terme consacré (`api`, `ui`, `id`).
- **Orienté domaine plutôt que technique** quand le contenu est
  métier : le vocabulaire du projet plutôt que des raccourcis
  génériques.
- **Pas de noms fourre-tout.** `misc`, `common`, `stuff`, `utils`,
  `divers`, `autres`, `temp`, `new`, `old`, `final`, `v2` (hors
  versionnement explicite) sont interdits comme noms durables : s'ils
  semblent nécessaires, le découpage n'est pas encore pensé.
- **Cohérence.** Un même concept porte le même nom partout :
  dossiers, fichiers, documentation, branches, variables. Deux
  synonymes pour une même chose sont une source d'erreurs pour les
  humains comme pour les agents.
- **Une langue par projet pour les identifiants machine** (en
  pratique souvent l'anglais, langue des écosystèmes), tenue partout ;
  les labels affichés relèvent de la langue du produit.
- **Pas d'information périssable dans un nom durable** : ni date de
  création, ni nom de personne, ni statut (« en-cours », « à-revoir »).
  Ces informations vivent dans le contenu, les métadonnées, le suivi
  GitHub Issues/Projects ou l'historique Git.

## Racine du projet

La racine de référence d'un projet créé est fixe, identique d'un
projet à l'autre :

```text
<projet>/
├── .git/        versionnement
├── .ai/         travail de l'agent : contexte, cadrage, notes
├── app/        l'application (mono) — apps/<nom>/ si multi justifié
├── docker/      conteneurisation
├── docs/        documentation du projet
├── README.md    point d'entrée humain
├── AGENTS.md    point d'entrée agent, court
└── .github/     emplacements natifs GitHub et Copilot
```

- `.ai/` garde le travail de l'agent. Ce qu'un outil charge
  automatiquement vit à son emplacement natif (`.github/agents/`,
  `.github/instructions/`, `AGENTS.md` racine) : on ne duplique pas
  ces fichiers dans `.ai/`, et on n'installe rien « pour Copilot »
  dans `.ai/`.
- Les fichiers racine imposés par les outils (`.gitignore`,
  `.editorconfig`, `.gitattributes`, `composer.json`, `package.json`…)
  gardent leur nom exact, à la racine.
- En multi-applications justifié, chaque application va dans
  `apps/<slug>/` (`apps/web/`, `apps/api/`, `apps/mobile/`…) ;
  mono-application par défaut : code directement dans `app/` au
  singulier, jamais `apps/` en mono. Pas d'application à la
  racine ; un service d'infrastructure va dans `docker/`, pas dans
  `app/` ni `apps/`.

## Dossiers et fichiers

- Minuscules, sans accents ni caractères spéciaux, mots séparés par
  des tirets (**kebab-case**) : `centre-de-securite/`,
  `anti-phishing-memo.md`.
- Pas d'espaces, pas de soulignés (`_`) dans les chemins du projet,
  sauf lorsque l'écosystème l'impose (fichiers générés, convention
  d'une stack) : l'exception est limitée au périmètre de cet outil.
- Extensions en minuscules (`.md`, `.yml`, `.json`, `.png`).
- Exceptions consacrées, casse imposée par l'outil ou l'usage :
  `README.md`, `AGENTS.md`, `SKILL.md`, `LICENSE`, `CHANGELOG.md`,
  `Dockerfile`, `Makefile`, et les fichiers dont l'outil impose le
  nom exact.
- `README.md` est le point d'entrée documentaire d'un dossier : tout
  dossier durable dont le rôle n'est pas évident en contient un, qui
  dit aussi ce qui n'y a pas sa place.
- `SKILL.md` est le point d'entrée d'un skill, dans un dossier nommé
  d'après le skill ; un agent Copilot installé est un fichier
  `<name>.agent.md`.
- Un fichier ne répète pas le nom de son dossier parent
  (`facturation/facturation.md` → `facturation/README.md` ou un nom
  qui précise le contenu).
- On ne numérote pas les fichiers sans raison d'ordre de lecture
  (voir « Dossiers méta numérotés », profil optionnel).

### Fichiers community health (GitHub)

GitHub surface certains fichiers à des emplacements précis ; les
nommer et les placer là où ils sont reconnus, à la racine, dans
`.github/` ou dans `docs/` :

| Fichier | Rôle |
|---|---|
| `README.md` | Présentation et démarrage |
| `CONTRIBUTING.md` | Comment contribuer, workflow, tests requis |
| `CODE_OF_CONDUCT.md` | Code de conduite, si le projet est ouvert |
| `SECURITY.md` | Comment signaler une vulnérabilité, versions supportées |
| `SUPPORT.md` | Où demander de l'aide |
| `CHANGELOG.md` | Historique des versions, format Keep a Changelog |
| `LICENSE` | Licence, si le projet en a une |
| `.github/CODEOWNERS` | Responsables par zone, relecture automatique |
| `.github/pull_request_template.md` | Gabarit de demande de fusion |
| `.github/ISSUE_TEMPLATE/` | Formulaires d'issue |

On ne crée que ceux qui correspondent à la réalité du projet : un
`SECURITY.md` sans canal de signalement réel, ou un
`CODE_OF_CONDUCT.md` copié sans intention, dégrade la confiance au
lieu de l'établir. Un fichier absent parce que sans objet n'a pas à
être simulé (honnêteté d'état).

### `.gitattributes`

Le dépôt déclare sa politique de fins de ligne et de fichiers
binaires dans `.gitattributes` à la racine (gabarit :
`templates/code/gitattributes/`) : `* text=auto eol=lf` par défaut,
exceptions CRLF déclarées pour les scripts Windows, types binaires
marqués `binary`, fichiers générés marqués `linguist-generated`.
C'est `.gitattributes` qui garantit le dépôt, quel que soit le réglage
`core.autocrlf` de chaque poste ; `.editorconfig` ne guide que
l'éditeur (voir `conventions/general/formatting.md`).

## Pièges portables : Windows, casse, Unicode

Un nom valide sur le poste de l'auteur peut casser le projet sur un
autre système. À vérifier pour tout nouveau chemin :

- **Noms réservés Windows** : `CON`, `PRN`, `AUX`, `NUL`, `COM1` à
  `COM9`, `LPT1` à `LPT9` sont interdits comme nom de fichier ou de
  dossier, avec ou sans extension (`con.md` aussi). Un dossier
  `aux/` casse tout clone Windows.
- **Caractères interdits Windows** : `< > : " / \ | ? *` et les
  caractères de contrôle ne vont jamais dans un nom, même si Linux
  les tolère.
- **Point ou espace final** : `notes.` et `notes ` sont tronqués
  silencieusement sous Windows ; interdits.
- **Casse des systèmes de fichiers** : Windows et macOS (par défaut)
  sont insensibles à la casse, Linux y est sensible. Deux chemins qui
  ne diffèrent que par la casse (`Docs/` et `docs/`) sont le même
  dossier sur un poste et deux sur l'autre : interdits. Le kebab-case
  minuscule supprime le problème à la racine.
- **Unicode et normalisation** : un accent peut s'encoder en un
  caractère (NFC) ou en deux (NFD, forme produite par macOS) ; deux
  noms visuellement identiques deviennent deux fichiers différents.
  Les identifiants machine restent en ASCII sans accents ; les labels
  affichés portent les accents, dans le contenu.
- **Longueur de chemin** : garder les chemins courts et peu profonds ;
  les chemins très longs cassent encore des outils Windows et des
  archives.

## Slug du projet

- Chaque projet a un slug : identifiant machine court, minuscules,
  sûr pour les URLs et les chemins (`[a-z0-9-]`, commence par une
  lettre ou un chiffre, pas de tiret final ni de double tiret).
- Dérivé du nom du projet à l'initialisation, puis **stable** : il
  sert dans les chemins, noms de services, préfixes de ressources et
  noms de dépôts. Le renommer après coup est une migration, pas une
  retouche.
- Ni nom de client ni information confidentielle dans le slug si le
  projet peut être partagé ou publié.
- Les variantes se déclinent par suffixe de rôle, pas par nouveau
  slug : `<slug>-frontoffice`, `<slug>-backoffice`, `<slug>-api`,
  `<slug>-worker`.

## Identifiant machine vs label affiché

| Registre | Forme | Où il vit |
|---|---|---|
| Identifiant machine | minuscules, kebab-case ou snake_case selon le support, stable | Chemins, YAML/JSON de configuration, clés, slugs, branches, variables d'environnement |
| Label affiché | langue du produit, casse naturelle, accents | Documentation, interfaces, titres, libellés lisibles |

- Un identifiant machine ne change pas pour une raison cosmétique :
  renommer une clé casse références, scripts et données. Si le label
  évolue, l'identifiant reste, ou la migration est explicite.
- Un label affiché ne sert jamais de clé : pas de recherche, de
  condition ou de jointure sur un texte destiné aux humains,
  traduisible et reformulable.
- Quand les deux coexistent, ce sont deux champs distincts (`id` /
  `name`, `slug` / `label`), jamais l'un déduit de l'autre à la volée
  dans le code métier.
- Même discipline pour les entités métier : un code stable
  (`pending`, `active`) et un libellé affichable par langue.

## Branches Git

Le flux complet est défini par la convention Git du projet ; la
présente section ne fixe que les noms. Flux de référence : **GitFlow**
— une branche par feature, fusionnée dans `dev` une fois validée ;
`main` ne sert qu'à la publication.

- Branches longues, noms fixes : `main` (publication) et `dev`
  (intégration). Pas de synonyme (`master`, `trunk`, `prod`,
  `develop`) sans décision documentée.
- Branches de travail : `<type>/<slug-court>`, minuscules kebab-case
  sans accent, où `<type>` est un **type Conventional Commits** — le
  même vocabulaire que les messages de commit, pour que branche,
  commits et changelog racontent la même chose :

  | Type | Usage | Exemple |
  |---|---|---|
  | `feat` | nouvelle fonctionnalité | `feat/verification-email` |
  | `fix` | correction de bug | `fix/unicite-compte` |
  | `docs` | documentation seule | `docs/aide-memoire-commandes` |
  | `refactor` | restructuration sans changement de comportement | `refactor/extraction-service-mail` |
  | `perf` | performance | `perf/cache-page-accueil` |
  | `test` | tests seuls | `test/couverture-inscription` |
  | `build` | build, dépendances | `build/mise-a-jour-dependances` |
  | `ci` | intégration continue | `ci/cache-dependances` |
  | `chore` | entretien divers | `chore/nettoyage-fichiers-generes` |
  | `revert` | annulation d'un changement | `revert/feat-verification-email` |

  `feature/…` n'est pas un type : on écrit `feat/…`, aligné sur le
  commit `feat: …` qui en sortira.
- Branches GitFlow de livraison : `release/<version>` (préparation
  d'une version, ex. `release/1.4.0`) et `hotfix/<slug-court>`
  (correction urgente depuis `main`, répercutée dans `dev`).
- Si le suivi est numéroté (GitHub Issues), l'identifiant peut
  préfixer le slug : `feat/123-verification-email`.
- Pas de nom de personne dans une branche partagée ; une branche
  personnelle ou d'agent utilise un préfixe dédié convenu et n'est
  pas fusionnée sans relecture.
- Une branche porte un seul sujet, comme un commit : son nom doit
  pouvoir servir de titre à la demande de fusion.

## Variables d'environnement

- `MAJUSCULES_AVEC_SOULIGNES` (`SCREAMING_SNAKE_CASE`), sans accent,
  préfixées par le domaine quand l'ambiguïté est possible :
  `DATABASE_URL`, `MAIL_FROM_ADDRESS`, `APP_ENV`, `SESSION_LIFETIME`.
- Le nom dit ce que contient la variable, pas où elle est lue.
- Les booléens se nomment comme des affirmations
  (`FEATURE_X_ENABLED`) et acceptent des valeurs explicites
  (`true`/`false`), jamais une présence/absence ambiguë.
- Toute variable est documentée dans le gabarit d'environnement
  du projet (`.env.dist`, nom imposé, aucun autre nom de gabarit)
  à clés vides, jamais une vraie valeur ; les secrets suivent la
  policy d'hygiène des secrets.
- Les noms imposés par un hébergeur ou un outil sont conservés tels
  quels et documentés comme tels, sans alias maison dans le code.

## Dossiers méta numérotés : profil optionnel

La numérotation de dossiers ou de chapitres (`00-…`, `01-…`, `99-…`)
n'est **pas une règle universelle** : c'est un profil, choisi quand
l'ordre de lecture stable sert le projet — typiquement le profil
reprise/passation de la documentation (plan 00-19+99, voir
`templates/documentation/reprise/README.md`), ou un espace de
travail méta assumé comme tel.

Quand le profil est choisi :

- préfixe numérique à deux chiffres, tiret, nom kebab-case :
  `00-introduction.md`, `14-deployment.md` ;
- numéros stables : insérer ne renumérote pas les autres, les
  références externes pointent sur les anciens chemins ;
- `00` ouvre (introduction, méta), `99` ferme (annexes) ;
- les absences sont tracées dans l'index du dossier, avec leur
  raison, pour distinguer « sans objet » de « pas encore écrit » ;
- la numérotation ne s'applique pas au code applicatif, dont
  l'organisation relève des conventions d'architecture et de stack.

Hors profil choisi, on ne numérote pas « parce que c'est rangé » :
la racine de référence (`.ai/`, `app/`, `docker/`, `docs/`) et les
noms de rôle usuels (`docs/adr/`, `docs/runbooks/`, `docs/commands/`)
suffisent, et un dossier portant un nom de rôle doit remplir ce rôle
ou changer de nom.

## Application par les agents

Quand un agent crée ou renomme un élément transversal :

1. Appliquer cette convention aux chemins, slugs, branches et
   variables ; la convention de stack au code.
2. Réutiliser le vocabulaire déjà présent dans le projet plutôt
   qu'introduire un synonyme.
3. Signaler les noms fourre-tout et les pièges portables rencontrés,
   sans renommer en silence ce qui existe : un renommage est une
   modification à part entière, références mises à jour dans le même
   changement (génération non destructive).
4. Ne jamais renommer un identifiant machine existant pour une raison
   cosmétique sans signaler l'impact (données, scripts, références
   externes).

## Validation

- Chemins en minuscules kebab-case, exceptions consacrées respectées,
  racine de référence tenue.
- Aucun nom fourre-tout nouveau ; aucun piège portable (nom réservé
  Windows, casse dupliquée, accent dans un identifiant).
- Slug conforme et stable ; identifiants machine distincts des
  labels.
- Branches en types Conventional Commits (ou `release/`/`hotfix/`
  GitFlow) ; variables d'environnement en `SCREAMING_SNAKE_CASE`
  documentées dans le fichier d'exemple.
- Numérotation seulement si le profil est choisi et tracé.
