# Flux de travail Git

## 1. Objectif et périmètre

Ce document définit les conventions Git communes à tous les
projets qui adoptent les conventions du dépôt
`agentic-resources`, indépendamment de la stack : commits
focalisés, format des messages, branches, ajout sélectif,
contrôle des secrets avant commit, revue avant fusion.

Il s'articule avec :

- `conventions/general/gitignore.md` : le `.gitignore` de
  référence, installé à la racine dès l'initialisation, avant
  le premier commit.
- `policies/security/secrets-hygiene.md` : l'interdiction des
  secrets dans le dépôt et la conduite à tenir en cas
  d'exposition. La présente convention en est l'application
  quotidienne côté Git.
- Le skill de scan de secrets avant commit
  (`pre-commit-secret-scan`) : le contrôle outillé qui complète
  le contrôle manuel décrit ici.
- `conventions/devops/github-actions.md` : l'intégration et la
  livraison continues déclenchées par les branches et les
  fusions décrites ici.
- `conventions/general/naming.md` §7 : les noms de branches.

## 2. Principes

- **L'historique est une documentation.** Chaque commit doit
  pouvoir être relu, compris et, si nécessaire, annulé seul,
  des mois plus tard, par quelqu'un qui n'était pas là.
- **Petit et focalisé.** Un commit = un changement cohérent et
  complet. Un historique de petits commits se relit, se fusionne
  et se corrige ; un commit fourre-tout ne se relit pas.
- **Rien n'entre dans le dépôt sans avoir été regardé.** Ce qui
  est commité est relu avant commit, pas découvert après
  fusion. C'est la règle qui protège des secrets, des fichiers
  parasites et des changements involontaires.
- **La branche principale reste saine.** `main` contient en
  permanence un état qui se construit et passe les contrôles du
  projet ; on n'y expérimente pas.

## 3. Commits focalisés

- Un commit traite un seul sujet : une fonctionnalité, une
  correction, un reformatage, une mise à jour de dépendances.
  Mélanger reformatage et changement fonctionnel, ou deux
  corrections sans rapport, est interdit : découper en commits
  successifs, y compris au sein d'une même branche.
- Un commit est complet : le projet se construit et ses tests
  passent à chaque commit, autant que possible. Ne pas commiter
  un état intermédiaire cassé « pour sauvegarder » sur une
  branche partagée ; utiliser une branche personnelle ou un
  commit local non poussé, réorganisé avant partage.
- Les fichiers générés ne sont commités que si le projet a
  décidé de les versionner (fichiers de verrouillage des
  dépendances, par exemple) ; les artefacts de construction,
  journaux et fichiers temporaires relèvent du `.gitignore`.
- Un renommage ou un déplacement est un commit à lui seul, sans
  modification de contenu mélangée, pour que Git suive
  l'historique du fichier.
- La taille est un signal : un diff qu'on ne peut pas relire
  attentivement en une fois doit être découpé, ou sa taille
  justifiée dans le message (import initial, régénération
  outillée, migration mécanique).

## 4. Ajout sélectif : jamais d'ajout aveugle

**Interdit : ajouter tout l'arbre de travail sans le regarder**
(`git add .`, `git add -A` en réflexe, ou l'équivalent « tout
cocher » d'une interface graphique). C'est le geste qui fait
entrer dans l'historique les secrets, les fichiers de
configuration locale, les exports de données et les brouillons,
où ils restent même après suppression ultérieure.

À la place, avant chaque commit :

1. `git status` : lister ce qui a changé, y compris les
   fichiers non suivis. Tout fichier inattendu est une question
   à trancher (à commiter, à ignorer via `.gitignore`, ou à
   supprimer), pas un passager clandestin.
2. Ajouter sélectivement, par fichier ou par hunk
   (`git add <chemins>`, `git add -p`) : uniquement ce qui
   appartient au sujet du commit.
3. `git diff --cached` : relire exactement ce qui va être
   commité. C'est cette relecture, et elle seule, qui vaut
   contrôle.
4. Vérifier l'absence de secret dans le diff mis en scène
   (section 5), puis commiter.

Les seuls ajouts massifs admis sont ceux dont le contenu est
connu et relu en entier : commit initial d'un projet généré,
régénération outillée dont le diff a été examiné. Même alors,
`git status` et le contrôle des secrets précèdent le commit.

Si un fichier sensible est découvert dans l'arbre de travail,
la correction durable est de l'ajouter au `.gitignore` (voir
`conventions/general/gitignore.md`), pas de compter sur
l'attention de chacun à chaque commit.

## 5. Contrôle des secrets avant commit

- Aucun secret réel n'entre dans un commit : mot de passe, clé
  d'API, jeton, clé privée, chaîne de connexion complète,
  donnée personnelle réelle. La règle complète et la conduite
  en cas d'exposition sont dans
  `policies/security/secrets-hygiene.md`.
- Le contrôle est double : relecture du diff mis en scène
  (section 4) et scan outillé avant commit (skill
  `pre-commit-secret-scan`, hook local et/ou contrôle en
  intégration continue). L'outil complète la relecture, il ne
  la remplace pas : il ne voit pas un fichier métier qui n'aurait
  pas dû partir.
- Les exemples et gabarits utilisent des placeholders évidents
  (`<votre-cle>`, `example.com`), jamais une vraie valeur
  « temporairement ».
- Un secret découvert après commit est considéré comme exposé,
  même si le commit n'a pas été poussé et même s'il est retiré
  ensuite : rotation du secret d'abord, nettoyage de
  l'historique ensuite, selon la policy secrets-hygiene. Ne
  jamais se contenter d'un commit de suppression.

## 6. Format des messages de commit

Format de référence, inspiré des Conventional Commits :

```text
<type>(<portée>): <résumé à l'impératif, sans point final>

<corps optionnel : pourquoi ce changement, contexte,
conséquences, ce qui n'a pas été fait>

<pied optionnel : références, ruptures, co-auteurs>
```

Types :

| Type | Usage |
|---|---|
| `feat` | Nouvelle fonctionnalité visible |
| `fix` | Correction d'un défaut |
| `docs` | Documentation seule |
| `refactor` | Restructuration sans changement de comportement |
| `test` | Ajout ou correction de tests seuls |
| `chore` | Maintenance : dépendances, outillage, configuration |
| `ci` | Intégration / livraison continues |
| `perf` | Amélioration de performance |
| `style` | Formatage seul, sans changement de comportement |

Règles :

- Le résumé tient sur une ligne (environ 72 caractères), à
  l'impératif ou à l'infinitif selon l'usage du projet, dans la
  langue choisie pour le projet et tenue dans tout
  l'historique. Il dit ce que le commit fait, pas comment.
- La portée est optionnelle et désigne le domaine touché
  (`feat(auth): …`, `fix(facturation): …`), avec le vocabulaire
  du projet (voir naming).
- Le corps explique le pourquoi dès que ce n'est pas évident :
  contrainte, arbitrage, effet de bord assumé. Un commit qui
  corrige un défaut nomme le défaut ou sa référence.
- Une rupture de compatibilité est signalée explicitement
  (`feat!:` ou pied `BREAKING CHANGE: …`) avec la migration
  attendue.
- Interdits comme messages : `wip`, `fix`, `update`, `divers`,
  `ça marche`, le nom d'un fichier seul, un message qui décrit
  plusieurs sujets (signe qu'il fallait découper).
- Les commits générés par un outil (fusion, régénération)
  gardent le message de l'outil, complété si nécessaire.

## 7. Branches

- `main` est la branche principale, protégée : pas de commit
  direct dessus dès que le projet est partagé ou livré ; tout
  passe par une branche de travail et une revue (section 8).
  Un projet personnel ou un prototype peut assouplir cette
  règle, en le sachant.
- Une branche de travail par sujet, nommée selon
  `conventions/general/naming.md` §7
  (`feature/…`, `fix/…`, `chore/…`, `docs/…`), créée depuis
  `main` à jour.
- Une branche vit le temps du sujet : courte et fusionnée dès
  que possible. Une branche qui dure diverge, accumule les
  conflits et devient impossible à relire ; si le sujet est
  gros, le découper en branches successives fusionnables.
- Tenir sa branche à jour par fusion de `main` ou par rebase,
  selon l'usage du projet, avant de demander la revue ; ne pas
  réécrire l'historique d'une branche déjà partagée ou en cours
  de revue sans prévenir les personnes concernées.
- Après fusion, supprimer la branche de travail, locale et
  distante. Les branches qui subsistent doivent avoir une
  raison identifiable.
- Les branches d'agent ou personnelles utilisent un préfixe
  dédié convenu et ne sont fusionnées qu'après relecture
  humaine.

## 8. Revue avant fusion

- Toute fusion dans `main` passe par une demande de fusion
  (pull request / merge request) relue par au moins une autre
  personne que l'auteur, dès que le projet compte plus d'un
  contributeur. Le relecteur relit le diff, pas seulement la
  description.
- La description de la demande dit : ce qui change, pourquoi,
  comment cela a été vérifié (tests, captures, procédure), et
  ce qui reste hors périmètre. Une demande sans moyen de
  vérification décrit est renvoyée.
- Les contrôles automatiques du projet (tests, formatage,
  scan de secrets, construction) sont verts avant fusion ;
  un contrôle rouge ne se contourne pas en silence : il se
  corrige, ou l'exception est justifiée dans la demande et
  acceptée par le relecteur. L'organisation de ces contrôles
  relève de `conventions/devops/github-actions.md`.
- La taille d'une demande suit la même discipline que les
  commits : relisible en une fois. Au-delà, découper en demandes
  successives, chacune fusionnable.
- Mode de fusion selon l'usage du projet (fusion classique,
  squash, rebase), choisi une fois et tenu : si le squash est
  retenu, les commits de la branche peuvent être plus libres,
  mais le message du commit squashé suit la section 6 et la
  discipline d'ajout sélectif et de contrôle des secrets
  s'applique de toute façon, dès le premier commit.
- Personne ne fusionne sa propre demande sans relecture lorsque
  le projet a d'autres contributeurs ; en solo, une relecture
  différée de son propre diff avant fusion reste la règle, et
  les contrôles automatiques font office de second regard.

## 9. Historique et corrections

- Corriger un commit non partagé : amend ou rebase interactif,
  librement.
- Corriger un commit partagé ou fusionné : nouveau commit de
  correction, ou `git revert` pour annuler proprement. On ne
  réécrit pas l'historique publié, sauf incident (secret exposé)
  traité selon la policy secrets-hygiene, en coordination avec
  toutes les personnes ayant le dépôt.
- Les étiquettes (tags) marquent les versions livrées, nommées
  selon le versionnement du projet (`v1.2.0` par exemple) ;
  une étiquette publiée ne se déplace pas.

## 10. Application par les agents IA

Lorsqu'un agent travaille dans un dépôt Git :

1. Lire l'état avant d'agir : branche courante, `git status`,
   changements non commités d'autrui. Ne jamais écraser ni
   commiter le travail en cours d'une autre personne sans
   instruction explicite.
2. Ajouter sélectivement et relire `git diff --cached` avant
   chaque commit ; ne jamais utiliser l'ajout aveugle de tout
   l'arbre de travail.
3. Contrôler l'absence de secret dans ce qui est mis en scène.
4. Découper en commits focalisés, messages au format de la
   section 6.
5. Ne pousser, fusionner ou réécrire un historique que dans le
   périmètre explicitement autorisé pour la tâche ; à défaut,
   préparer les commits localement et signaler ce qui reste à
   pousser ou à relire.
6. Signaler tout fichier inattendu, tout secret suspect et
   toute contradiction avec ces règles plutôt que de les
   traiter en silence.

## 11. Validation

Avant de pousser ou de demander une fusion :

- `git status` propre ou expliqué, aucun fichier inattendu.
- Chaque commit focalisé, message conforme, diff relu.
- Aucun secret dans l'historique poussé, scan effectué.
- Contrôles automatiques verts, ou exception justifiée.
- Branche à jour vis-à-vis de `main`, demande de fusion
  décrivant le changement et sa vérification.
