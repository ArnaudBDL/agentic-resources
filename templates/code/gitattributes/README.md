# Template .gitattributes

## Objectif

Fournir le `.gitattributes` de référence à installer à la racine de
tout projet, dès l'initialisation et avant le premier commit, en même
temps que `.editorconfig`.

Il déclare dans le dépôt la politique de fins de ligne, les fichiers
binaires et les fichiers générés. C'est lui qui garantit le dépôt :
Git normalise à l'entrée selon ces règles, quel que soit le réglage
`core.autocrlf` de chaque poste. `.editorconfig` guide l'éditeur,
`.gitattributes` tranche pour le dépôt (voir
`conventions/general/formatting.md`).

## Technologies

Aucune technologie requise : `.gitattributes` est un fichier Git
natif, lu par Git et par GitHub (attributs `linguist-generated`,
`export-ignore`). Aucun outil à installer.

## Structure suggérée

```text
<racine du projet>/
├── .editorconfig
├── .gitattributes
└── .gitignore
```

Un seul `.gitattributes`, à la racine, versionné. Des
`.gitattributes` de sous-dossier restent possibles pour un périmètre
particulier, mais le socle vit à la racine et n'y est pas contredit
sans raison documentée.

## Responsabilités

Le fichier `.gitattributes` fourni déclare :

- **Fins de ligne** : `* text=auto eol=lf` — tout fichier texte est
  stocké et ressorti en LF, sur tous les systèmes. Exceptions CRLF
  pour les scripts Windows (`.bat`, `.cmd`, `.ps1`), LF forcé pour
  les scripts shell, qu'un CRLF casse à l'exécution.
- **Binaires** : images, polices, archives, médias et bases locales
  marqués `binary` — jamais de conversion de fins de ligne, jamais de
  diff texte illisible.
- **Fichiers générés** : verrous de dépendances en
  `linguist-generated=true` (à décommenter selon les verrous
  présents) — diffs repliés sur GitHub, statistiques de langage
  honnêtes, et rappel qu'on ne reformate pas un fichier généré à la
  main.
- **Diff par langage** : pilotes xdiff intégrés (`diff=markdown`,
  `diff=php`…) pour des hunks découpés selon la syntaxe.
- **Exports** : `export-ignore` en commentaire, à activer si le
  projet distribue des archives via `git archive`.

Il ne déclare ni style de code ni indentation : c'est le rôle de
`.editorconfig` et des formateurs de stack.

## Adaptation et validation

1. Copier le fichier `.gitattributes` de ce template à la racine du
   projet, sans le renommer, avec le `.editorconfig` du template
   associé.
2. Décommenter les verrous de dépendances réellement présents ;
   ajouter les types binaires propres au projet ; retirer ce qui est
   sans objet si on veut un fichier minimal.
3. **Sur un dépôt existant** : renormaliser une fois, en commit
   isolé et annoncé comme tel —
   `git add --renormalize .`, vérifier le diff fichier par fichier,
   committer seul, et inscrire le commit dans
   `.git-blame-ignore-revs` pour garder `git blame` exploitable
   (voir la convention formatting). Ne jamais mélanger cette
   renormalisation à un changement fonctionnel.
4. Valider : `git check-attr -a -- <fichier>` montre les attributs
   effectifs d'un fichier ; vérifier un script shell (LF), un script
   Windows (CRLF) et un binaire (`binary`).

## Ressources associées

- `conventions/general/formatting.md` — fins de ligne, échelle
  d'application, reformatages isolés et `.git-blame-ignore-revs`.
- `templates/code/editorconfig/` — le pendant côté éditeur, à
  installer en même temps.
- `conventions/general/naming.md` — pièges portables (Windows,
  casse, Unicode) que ce fichier complète côté dépôt.
- `conventions/general/gitignore.md` et le template
  `templates/code/gitignore/` — ce qui n'entre pas dans le dépôt ;
  `.gitattributes` régit ce qui y entre et sous quelle forme.

## Limites

- Ne corrige pas rétroactivement l'historique : les fichiers déjà
  stockés en CRLF le restent jusqu'à la renormalisation explicite.
- `text=auto` laisse Git deviner texte vs binaire pour les types non
  listés : un format binaire nouveau doit être ajouté à la liste,
  sinon une conversion peut le corrompre.
- Les attributs `linguist-*` et `export-ignore` ne servent que sur
  GitHub et `git archive` ; ils sont sans effet, et sans danger,
  ailleurs.
