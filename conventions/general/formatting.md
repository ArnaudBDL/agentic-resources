# Formatage transversal

## 1. Objectif et périmètre

Ce document définit les règles de formatage communes à tous les
projets qui adoptent les conventions du dépôt
`agentic-resources`, indépendamment du langage et du framework.

Il couvre ce qui traverse toutes les stacks : encodage, fins de
ligne, indentation de base, espaces de fin de ligne, ligne
finale, et l'articulation avec les formateurs propres à chaque
stack.

Il ne couvre pas le style interne au code (accolades, longueur
des lignes de code, ordre des imports…), qui relève des
conventions de langage et de framework et de leurs formateurs.
En cas de conflit sur un fichier de code, le formateur de la
stack fait foi ; la présente convention fixe le socle commun et
les fichiers que la stack ne formate pas (documentation,
configuration, données).

Le `.editorconfig` de référence qui matérialise ces règles est
fourni par le template `templates/code/editorconfig/` : tout
projet l'installe à sa racine dès l'initialisation, adapté selon
la section 6.

## 2. Encodage

- **UTF-8 partout**, sans BOM, pour tous les fichiers texte :
  code, documentation, configuration, données, scripts.
- Aucun fichier texte en encodage hérité (Latin-1, Windows-1252)
  dans un projet nouveau. Dans un projet existant, la conversion
  est un changement explicite et isolé, jamais mélangée à une
  modification de contenu.
- Les caractères accentués et typographiques du français (é, è,
  « », —, ’) s'écrivent directement en UTF-8 dans la
  documentation et les textes affichés ; on ne les remplace pas
  par des équivalents ASCII appauvris. Les identifiants machine
  restent, eux, sans accents (voir
  `conventions/general/naming.md`).

## 3. Fins de ligne

- **LF (`\n`) partout**, y compris pour les fichiers destinés à
  être lus sous Windows : les outils modernes gèrent LF, et un
  dépôt mixte produit des diffs illisibles.
- Exceptions limitées aux fichiers dont le format impose CRLF
  (certains scripts Windows `.bat`/`.cmd`, fichiers d'échange
  avec un système tiers qui l'exige) : l'exception est déclarée
  dans `.gitattributes` (`*.bat text eol=crlf`), pas laissée au
  hasard des postes de travail.
- Le dépôt déclare sa politique dans `.gitattributes`
  (`* text=auto eol=lf` par défaut) afin que Git normalise à
  l'entrée, quel que soit le réglage local `core.autocrlf`.
- Un changement de fins de ligne sur un fichier existant est un
  commit isolé, annoncé comme tel, jamais noyé dans un commit
  fonctionnel.

## 4. Indentation et espaces

- **Espaces, pas de tabulations**, sauf exception de la
  section 6 (Makefile et formats qui l'imposent).
- Indentation de base : **2 espaces** pour les fichiers
  transversaux (YAML, JSON, Markdown, HTML, CSS) ; le code suit
  le formateur de sa stack (souvent 2 ou 4 espaces selon
  l'écosystème), déclaré dans le `.editorconfig` du projet.
- Aucun espace en fin de ligne, sauf signification explicite du
  format (saut de ligne forcé en Markdown : préférer alors une
  ligne vide ou un `<br>` assumé, plus lisible en diff).
- Pas d'alignement manuel en colonnes avec des espaces dans le
  code ou la configuration : il se désynchronise au premier
  renommage. Les tableaux Markdown peuvent être alignés si
  l'outil du projet le fait automatiquement, sans obligation.
- Une ligne vide finale à la fin de chaque fichier texte
  (exactement une : le fichier se termine par un saut de ligne,
  pas par plusieurs lignes vides).

## 5. Longueur des lignes

- Documentation et texte rédigé : lignes d'environ 72 à 80
  caractères, coupées aux frontières de phrases ou de
  propositions quand c'est possible. L'objectif est un diff
  lisible ligne à ligne, pas une contrainte mécanique.
- Code : la limite est celle du formateur de la stack ; à
  défaut, 100 à 120 caractères selon l'écosystème, déclarée
  dans la configuration du formateur, pas dans les habitudes
  de chacun.
- Les URLs, chemins et identifiants longs ne se coupent pas :
  une ligne qui dépasse à cause d'eux est acceptable.

## 6. Exceptions par stack et par format

Le socle ci-dessus s'applique sauf lorsque le format ou
l'écosystème impose autre chose. Les exceptions connues, à
déclarer dans le `.editorconfig` du projet :

| Périmètre | Exception |
|---|---|
| `Makefile`, `*.mk` | Tabulations obligatoires pour les recettes |
| Go (`.go`) | Formatage par `gofmt` : tabulations, aucun réglage maison |
| PHP, Symfony | Formateur de l'écosystème (PHP-CS-Fixer / Pint) ; indentation 4 espaces |
| Python | Formateur de l'écosystème (Black / Ruff) ; indentation 4 espaces |
| JavaScript, TypeScript, Angular | Formateur de l'écosystème (Prettier ou équivalent) ; indentation 2 espaces |
| Rust | `rustfmt` ; indentation 4 espaces |
| YAML | 2 espaces, jamais de tabulation (interdite par le format) |
| JSON | 2 espaces ; pas de commentaire, pas de virgule finale |
| Markdown | 2 espaces pour les listes imbriquées ; pas de reformatage automatique agressif du texte rédigé |
| SQL | Mots-clés en majuscules ou minuscules de façon cohérente dans tout le projet, selon la convention de base de données applicable |
| Fichiers générés, vendored, minifiés | Exclus du formatage et des contrôles ; ne jamais reformater à la main un fichier généré |

Règle d'arbitrage : quand un formateur officiel ou consacré
existe pour la stack, on l'utilise avec sa configuration par
défaut ou la configuration du projet, et on ne rediscute pas
ses choix fichier par fichier. La présente convention ne
s'applique alors qu'à ce que le formateur ne couvre pas.

## 7. Outillage et contrôle

- Le `.editorconfig` à la racine (template
  `templates/code/editorconfig/`) déclare encodage, fins de
  ligne, indentation et ligne finale : les éditeurs l'appliquent
  sans configuration individuelle.
- Chaque stack déclare son formateur et sa configuration dans
  le dépôt (fichier de configuration versionné), jamais
  uniquement dans les réglages personnels d'un poste.
- Le formatage est vérifié en intégration continue (mode
  « check ») lorsque le projet en a une ; un écart de formatage
  se corrige par le formateur, pas à la main.
- Reformater un fichier existant est un changement isolé,
  séparé de toute modification fonctionnelle, pour garder des
  diffs relisibles et un historique exploitable (`git blame`
  reste utilisable, au besoin via un fichier
  `.git-blame-ignore-revs`).
- Les agents IA formatent les fichiers qu'ils créent ou
  modifient selon ces règles, sans reformater le reste du
  projet au passage.

## 8. Validation

Avant de livrer :

- Fichiers texte en UTF-8 sans BOM, fins de ligne LF (hors
  exceptions déclarées dans `.gitattributes`).
- Indentation conforme au `.editorconfig` du projet, aucun
  espace de fin de ligne, ligne finale présente.
- Code passé au formateur de sa stack, ou écart signalé.
- Aucun reformatage massif mélangé à un changement fonctionnel.
