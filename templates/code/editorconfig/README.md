# Template .editorconfig

## Objectif

Fournir le `.editorconfig` de référence à installer à la racine
de tout projet, quelle que soit la stack, dès l'initialisation
et avant les premiers fichiers de code.

Il matérialise la convention
`conventions/general/formatting.md` : UTF-8 sans BOM, fins de
ligne LF, espaces plutôt que tabulations, pas d'espace en fin
de ligne, ligne finale. Les éditeurs compatibles l'appliquent
automatiquement, sans réglage individuel par poste.

## Technologies

Aucune technologie requise : `.editorconfig` est un format
ouvert, lu nativement ou par extension par les éditeurs
courants (VS Code, JetBrains, Vim, Emacs…). Il ne remplace pas
le formateur propre à chaque stack (Prettier, PHP-CS-Fixer,
`gofmt`, Black…) : il fixe le socle commun et les fichiers que
le formateur ne couvre pas.

## Structure suggérée

```text
<racine du projet>/
└── .editorconfig
```

Un seul fichier, à la racine du dépôt, versionné. Pas de
`.editorconfig` personnel non versionné qui contredirait celui
du projet sur les mêmes fichiers.

## Responsabilités

Le fichier `.editorconfig` fourni déclare :

- Le socle transversal pour tous les fichiers : encodage,
  fins de ligne, indentation par défaut (2 espaces), espaces
  de fin de ligne, ligne finale.
- Les exceptions par format : Markdown (espaces de fin de ligne
  tolérés pour les sauts forcés), YAML et JSON (2 espaces),
  Makefile et Go (tabulations), PHP, Python et Rust
  (4 espaces).
- `root = true` : le fichier fait autorité et arrête la
  recherche de configurations parentes, pour qu'un projet se
  comporte de la même façon sur tous les postes.

Il ne déclare pas de style de code (accolades, longueur de
ligne de code, ordre des imports) : c'est le rôle des
formateurs de stack et des conventions de langage.

## Adaptation et validation

1. Copier le fichier `.editorconfig` de ce template à la racine
   du projet, sans le renommer.
2. Retirer les sections des stacks absentes du projet si on
   veut un fichier minimal ; les conserver est sans effet et
   facilite l'ajout ultérieur d'une stack.
3. Ajuster l'indentation d'une stack uniquement si le formateur
   du projet est configuré autrement, et aligner les deux :
   `.editorconfig` et formateur ne doivent jamais se contredire.
4. Déclarer en parallèle la politique de fins de ligne dans
   `.gitattributes` (`* text=auto eol=lf`), comme le prévoit
   `conventions/general/formatting.md` §3 : `.editorconfig`
   guide l'éditeur, `.gitattributes` garantit le dépôt.
5. Valider : ouvrir un fichier de chaque type présent dans le
   projet et vérifier encodage, indentation et fin de ligne ;
   ou lancer le contrôle de formatage du projet s'il existe.

## Ressources associées

- `conventions/general/formatting.md` — la convention que ce
  template matérialise.
- `conventions/general/naming.md` — nommage transversal,
  complémentaire.
- `conventions/general/gitignore.md` et le template
  `templates/code/gitignore/` — autre fichier racine installé
  dès l'initialisation, avant le premier commit.
- `conventions/general/git-workflow.md` — notamment la règle
  du reformatage en commit isolé.

## Limites

- Ne formate pas le code : sans formateur de stack, il ne
  garantit que le socle (encodage, fins de ligne, indentation
  de base).
- N'est appliqué que par les éditeurs et outils qui le lisent ;
  le contrôle en intégration continue reste nécessaire pour
  garantir le résultat dans le dépôt.
- Les exceptions listées couvrent les stacks du plan de la
  bibliothèque ; une stack nouvelle ajoute sa section selon
  ses idiomes, sans modifier le socle.
