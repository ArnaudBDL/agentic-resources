# Template .editorconfig

## Objectif

Fournir le `.editorconfig` de référence à installer à la racine de
tout projet, quelle que soit la stack, dès l'initialisation et avant
les premiers fichiers de code.

Il matérialise la convention `conventions/general/formatting.md` :
UTF-8 sans BOM, fins de ligne LF, espaces plutôt que tabulations, pas
d'espace en fin de ligne, ligne finale, et `max_line_length` déclaré
**par type de fichier**. Les éditeurs compatibles l'appliquent
automatiquement, sans réglage individuel par poste.

## Technologies

Aucune technologie requise : `.editorconfig` est un format ouvert, lu
nativement ou par extension par les éditeurs courants (VS Code,
JetBrains, Vim, Emacs…). Il ne remplace ni le formateur propre à
chaque stack (Prettier, PHP-CS-Fixer, `gofmt`, Ruff format…), ni le
linter : il fixe le socle commun et les fichiers que le formateur ne
couvre pas. Formateur, linter et analyse de types sont trois
contrôles distincts (voir la convention formatting).

## Structure suggérée

```text
<racine du projet>/
├── .editorconfig
└── .gitattributes
```

Un seul `.editorconfig`, à la racine du dépôt, versionné, installé en
même temps que `.gitattributes` (template
`templates/code/gitattributes/`) : `.editorconfig` guide l'éditeur,
`.gitattributes` garantit le dépôt. Pas de `.editorconfig` personnel
non versionné qui contredirait celui du projet.

## Responsabilités

Le fichier `.editorconfig` fourni déclare :

- Le socle transversal pour tous les fichiers : encodage, fins de
  ligne, indentation par défaut (2 espaces), espaces de fin de
  ligne, ligne finale — **sans `max_line_length` global**.
- `max_line_length` par type seulement : Markdown 80, YAML 100,
  PHP 120, Python 88, et `off` pour JS/TS. Raison : Prettier lit
  `.editorconfig` et transforme `max_line_length` en `printWidth` ;
  une valeur dans `[*]` reformaterait tout le JS/TS du projet à cette
  largeur sans décision explicite. La largeur JS/TS vit dans la
  configuration Prettier du projet, visible et relue.
- Les exceptions par format : Markdown (espaces de fin de ligne
  tolérés pour les sauts forcés), YAML et JSON (2 espaces), Makefile
  et Go (tabulations), PHP, Python et Rust (4 espaces), scripts
  Windows (CRLF, en cohérence avec `.gitattributes`).
- `root = true` : le fichier fait autorité et arrête la recherche de
  configurations parentes, pour qu'un projet se comporte de la même
  façon sur tous les postes.

Il ne déclare pas de style de code (accolades, ordre des imports) :
c'est le rôle des formateurs de stack et des conventions de langage.

## Adaptation et validation

1. Copier le fichier `.editorconfig` de ce template à la racine du
   projet, sans le renommer, avec le `.gitattributes` du template
   associé.
2. Retirer les sections des stacks absentes du projet si on veut un
   fichier minimal ; les conserver est sans effet et facilite
   l'ajout ultérieur d'une stack.
3. Ajuster une valeur uniquement si le formateur du projet est
   configuré autrement, et aligner les deux dans le même changement :
   `.editorconfig` et formateur ne doivent jamais se contredire.
   Ne jamais remettre `max_line_length` dans `[*]`.
4. Valider : ouvrir un fichier de chaque type présent dans le projet
   et vérifier encodage, indentation et fin de ligne ; ou lancer le
   contrôle de formatage du projet s'il existe.
5. L'application complète suit l'échelle de la convention formatting :
   éditeur, puis pre-commit à versions épinglées, puis CI en mode
   `--check`. Ce template ne couvre que le premier niveau.

## Ressources associées

- `conventions/general/formatting.md` — la convention que ce template
  matérialise, y compris le piège `max_line_length` et l'échelle
  d'application.
- `templates/code/gitattributes/` — politique de fins de ligne et de
  fichiers binaires, à installer en même temps.
- `conventions/general/naming.md` — nommage transversal,
  complémentaire.
- `conventions/general/gitignore.md` et le template
  `templates/code/gitignore/` — autre fichier racine installé dès
  l'initialisation, avant le premier commit.

## Limites

- Ne formate pas le code : sans formateur de stack, il ne garantit
  que le socle (encodage, fins de ligne, indentation de base).
- N'est appliqué que par les éditeurs et outils qui le lisent ; le
  pre-commit épinglé et le contrôle CI restent nécessaires pour
  garantir le résultat dans le dépôt.
- Les exceptions listées couvrent les stacks du plan de la
  bibliothèque ; une stack nouvelle ajoute sa section selon ses
  idiomes, sans modifier le socle ni ajouter de `max_line_length`
  global.
