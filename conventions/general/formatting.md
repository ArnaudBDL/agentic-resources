---
name: formatting
description: Formatage transversal — UTF-8 sans BOM, LF, .editorconfig avec max_line_length par type de fichier, distinction formateur vs linter par stack, échelle éditeur → pre-commit épinglé → CI en mode check, .git-blame-ignore-revs. Cross-stack formatting, formatter vs linter, and enforcement ladder.
status: draft
maturity: experimental
---

# Formatage transversal

## Objet et périmètre

Cette convention définit le formatage commun à tous les projets,
indépendamment du langage : encodage, fins de ligne, indentation de
base, espaces de fin de ligne, ligne finale, longueur des lignes, et
l'articulation avec les formateurs et linters de chaque stack.

Elle ne couvre pas le style interne au code (accolades, ordre des
imports…), qui relève des conventions de langage et de leurs
formateurs. En cas de conflit sur un fichier de code, le formateur de
la stack fait foi ; cette convention fixe le socle commun et les
fichiers que la stack ne formate pas (documentation, configuration,
données).

Fichiers de référence : `.editorconfig` (gabarit
`templates/code/editorconfig/`) et `.gitattributes` (gabarit
`templates/code/gitattributes/`), installés à la racine dès
l'initialisation, avant les premiers fichiers de code.

## Socle commun

- **UTF-8 partout, sans BOM**, pour tous les fichiers texte. Aucun
  encodage hérité (Latin-1, Windows-1252) dans un projet nouveau ;
  dans un projet existant, la conversion est un changement explicite
  et isolé, jamais mélangé à une modification de contenu.
- Les caractères accentués et typographiques du français (é, è,
  « », —, ’) s'écrivent directement en UTF-8 dans la documentation et
  les textes affichés. Les identifiants machine restent sans accents
  (voir `conventions/general/naming.md`).
- **LF (`\n`) partout**, y compris pour les fichiers lus sous
  Windows. Exceptions limitées aux formats qui imposent CRLF
  (`.bat`, `.cmd`, certains `.ps1`, échanges tiers qui l'exigent) :
  l'exception se déclare dans `.gitattributes` (`*.bat text
  eol=crlf`), jamais laissée au hasard des postes. Le dépôt déclare
  `* text=auto eol=lf` pour que Git normalise à l'entrée, quel que
  soit `core.autocrlf` local.
- **Espaces, pas de tabulations**, sauf formats qui l'imposent
  (Makefile, Go). Indentation de base : **2 espaces** pour les
  fichiers transversaux (YAML, JSON, Markdown, HTML, CSS) ; le code
  suit le formateur de sa stack, déclaré dans le `.editorconfig`.
- Aucun espace en fin de ligne, sauf signification explicite du
  format (saut forcé Markdown : préférer une ligne vide ou un `<br>`
  assumé, plus lisible en diff).
- Pas d'alignement manuel en colonnes dans le code ou la
  configuration : il se désynchronise au premier renommage.
- Exactement une ligne vide finale : le fichier se termine par un
  saut de ligne, pas par plusieurs lignes vides.

## Longueur des lignes, et le piège `max_line_length`

- Documentation et texte rédigé : lignes d'environ 72 à 80
  caractères, coupées aux frontières de phrases quand c'est
  possible. Objectif : un diff lisible ligne à ligne, pas une
  contrainte mécanique.
- Code : la limite est celle du formateur de la stack, déclarée dans
  sa configuration ; à défaut, 100 à 120 caractères selon
  l'écosystème.
- Les URLs, chemins et identifiants longs ne se coupent pas : une
  ligne qui dépasse à cause d'eux est acceptable.

**`max_line_length` se déclare par type de fichier, jamais dans
`[*]`.** Certains outils lisent `.editorconfig` pour en déduire leur
propre réglage : Prettier, notamment, transforme `max_line_length` en
`printWidth`. Un `max_line_length = 100` global formaterait donc tout
le JS/TS du projet à 100 caractères sans qu'aucune décision l'ait
choisi. Règles :

- pas de `max_line_length` dans la section `[*]` ;
- une valeur seulement là où elle est décidée : Markdown (80), PHP
  (120), Python (88, aligné sur Black/Ruff), YAML (100) ;
- pour JS/TS, `max_line_length = off` et la largeur vit dans la
  configuration Prettier du projet, où elle est visible et relue ;
- `.editorconfig` et formateur ne se contredisent jamais : quand
  l'un change, l'autre est aligné dans le même changement.

## Formateur vs linter

Deux rôles différents, souvent confondus, à outiller séparément :

- Le **formateur** réécrit la présentation (indentation, retours,
  guillemets, virgules finales) de façon déterministe. Il ne se
  discute pas fichier par fichier : configuration par défaut ou du
  projet, appliquée partout.
- Le **linter** signale des problèmes de qualité ou de correction
  (variable inutilisée, import mort, motif dangereux) sans réécrire
  la présentation. L'**analyse de types** (TypeScript, PHPStan/Psalm,
  mypy…) est un troisième contrôle, distinct des deux.

| Stack | Formateur (réécrit) | Linter / analyse (signale) |
|---|---|---|
| JavaScript, TypeScript, Angular | Prettier (ou Biome format) | ESLint ; `tsc --noEmit` pour les types |
| PHP, Symfony | PHP-CS-Fixer ou Pint | PHPStan ou Psalm ; PHPCS si le projet l'utilise |
| Python | Ruff format (ou Black) | Ruff check ; mypy pour les types |
| Go | `gofmt` / `goimports` | `go vet`, golangci-lint |
| Rust | `rustfmt` | Clippy |
| Markdown, YAML, JSON | Prettier ou l'outil du projet, sans reformatage agressif du texte rédigé | markdownlint, yamllint selon le projet |
| SQL | l'outil du projet s'il existe | casse des mots-clés cohérente dans tout le projet |

Règles :

- Quand un formateur consacré existe pour la stack, on l'utilise ; on
  ne formate pas à la main ce qu'il sait formater, et on ne rediscute
  pas ses choix dans chaque revue (Conventional Comments : un écart
  de formatage n'est pas un sujet de revue, c'est un contrôle
  automatique).
- Les configurations vivent dans le dépôt, versionnées, jamais
  uniquement dans les réglages personnels d'un poste.
- Un linter ne sert pas de formateur de secours : désactiver ses
  règles de présentation quand le formateur les couvre, pour éviter
  deux vérités qui se battent.
- Fichiers générés, vendored et minifiés : exclus du formatage et des
  contrôles, marqués comme tels (`.gitattributes`,
  `linguist-generated`) ; on ne reformate jamais un fichier généré à
  la main.

## Code aéré et commenté simplement

Le formatage ne suffit pas : le code doit se parcourir à l'œil.

- **Sections séparées** par des lignes vides : configuration,
  traitement, rendu, gestion d'erreurs… un bloc logique par section.
- **Un commentaire court en tête de chaque bloc logique**, qui titre
  le bloc (« // Validation des entrées ») et sert de repère visuel.
  Pas de paraphrase : ne jamais commenter ce que la ligne dit déjà.
- Mêmes repères d'un fichier à l'autre du projet, y compris dans la
  configuration et l'infrastructure commentées.
- Un fichier qu'on ne peut pas survoler en lisant ses commentaires de
  section est à redécouper, pas à commenter davantage.

## Échelle d'application

Le formatage se garantit à trois niveaux, du plus proche au plus
ferme ; chaque niveau suppose le précédent :

1. **Éditeur.** `.editorconfig` à la racine (encodage, fins de ligne,
   indentation, ligne finale, `max_line_length` par type) et
   formatage à l'enregistrement avec le formateur du projet. Confort,
   pas garantie : un poste mal réglé passe au travers.
2. **Pre-commit épinglé.** Un hook pre-commit versionné lance
   formateur et linter sur les fichiers du commit, avec des
   **versions d'outils épinglées** dans la configuration du hook :
   sans épinglage, deux postes formatent différemment et se
   renvoient des diffs. Le hook corrige ou bloque avant le commit ;
   il ne remplace pas la CI, car il peut être contourné ou absent.
3. **CI en mode check.** L'intégration continue relance formateur et
   linter en mode contrôle (`--check`, `--dry-run`, `--diff` selon
   l'outil) et échoue si un fichier n'est pas conforme. La CI ne
   reformate pas à la place de l'auteur : elle constate, l'auteur
   corrige avec le formateur, pas à la main.

Un projet sans CI tient au minimum les niveaux 1 et 2, et le dit dans
sa documentation plutôt que de simuler un contrôle inexistant.

## Reformatages massifs et `git blame`

- Reformater un fichier ou un projet existant est un **changement
  isolé**, séparé de toute modification fonctionnelle, annoncé comme
  tel dans le message de commit (type `style` ou `chore` selon la
  convention Git du projet). Jamais noyé dans un commit fonctionnel :
  la revue devient impossible et l'historique inexploitable.
- Chaque commit de reformatage massif est inscrit dans
  **`.git-blame-ignore-revs`** à la racine (un hash complet par ligne,
  commenté), pour que `git blame` saute le reformatage et montre
  l'auteur du contenu. GitHub l'applique automatiquement ; en local :
  `git config blame.ignoreRevsFile .git-blame-ignore-revs`.
- Même discipline pour un changement de fins de ligne ou d'encodage
  sur l'existant : commit isolé, inscrit au fichier d'ignore-revs.
- Les agents formatent les fichiers qu'ils créent ou modifient selon
  ces règles, sans reformater le reste du projet au passage ; un
  reformatage massif proposé par un agent est un changement séparé,
  soumis à relecture comme tel (génération non destructive).

## Exceptions par format

| Périmètre | Exception |
|---|---|
| `Makefile`, `*.mk` | Tabulations obligatoires pour les recettes |
| Go (`.go`) | `gofmt` : tabulations, aucun réglage maison |
| PHP, Symfony | Formateur de l'écosystème ; indentation 4 espaces |
| Python | Formateur de l'écosystème ; indentation 4 espaces |
| JavaScript, TypeScript, Angular | Prettier ou équivalent ; indentation 2 espaces |
| Rust | `rustfmt` ; indentation 4 espaces |
| YAML | 2 espaces, tabulation interdite par le format |
| JSON | 2 espaces ; pas de commentaire, pas de virgule finale |
| Markdown | 2 espaces pour les listes imbriquées ; pas de reformatage automatique agressif du texte rédigé |
| `.bat`, `.cmd`, certains `.ps1` | CRLF déclaré dans `.gitattributes` |
| Fichiers générés, vendored, minifiés | Exclus ; jamais reformatés à la main |

## Validation

- Fichiers texte en UTF-8 sans BOM, LF hors exceptions déclarées
  dans `.gitattributes`.
- Indentation conforme au `.editorconfig`, aucun espace de fin de
  ligne, ligne finale présente, `max_line_length` par type seulement.
- Code passé au formateur de sa stack, linter et types vérifiés, ou
  écart signalé — pas corrigé à la main en silence.
- Aucun reformatage massif mélangé à un changement fonctionnel ;
  reformatages isolés inscrits dans `.git-blame-ignore-revs`.
