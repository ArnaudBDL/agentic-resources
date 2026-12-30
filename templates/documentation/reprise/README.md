# Profil reprise — dossier de passation numéroté

> **TODO déplacement** : les gabarits de chapitres de ce profil vivent
> encore dans `templates/documentation/technical/project-documentation/`
> (fichiers `00-*.md` à `19-*.md`, `99-appendix.md` et leur index).
> Ils sont à déplacer sous `templates/documentation/reprise/` lors de
> la migration du dépôt ; en attendant, ce README est la référence du
> profil et renvoie vers les gabarits à leur emplacement actuel. Ne
> pas dupliquer les chapitres ici : un seul exemplaire, déplacé une
> fois.

## Objet

Le profil reprise est le **dossier de reprise et de passation** d'un
projet : un plan numéroté stable, `00` à `19` plus `99`, qui couvre
accès, environnements, architecture, déploiement, monitoring,
dépannage et glossaire — tout ce qu'il faut pour reprendre un projet
qu'on ne connaît pas, ou le passer à un client ou à un autre
développeur, sans dépendre de la mémoire de celui qui part.

C'est un **profil optionnel**, pas la documentation par défaut. Au
quotidien, la documentation légère suffit : README racine,
aide-mémoire commandes par stack, `docs/` typé Diátaxis à la demande,
ADR MADR, runbooks, CHANGELOG (voir
`conventions/general/documentation.md`). Le profil reprise s'ajoute
par-dessus quand la situation l'exige ; il référence le cœur léger
par liens, il ne le remplace pas et ne le duplique pas.

## Quand l'utiliser

- **Reprise** : on reprend un projet existant, documenté ou non, et
  il faut un état des lieux structuré et vérifiable.
- **Passation** : le projet change de mains (client, autre
  développeur, autre équipe) et le repreneur doit être autonome.
- **Exigence contractuelle ou d'exploitation** : le client ou
  l'hébergeur demande un dossier d'exploitation complet.
- **Projet durable à plusieurs environnements** : accès,
  déploiement et monitoring méritent des chapitres dédiés et stables.

À l'inverse, pour un projet personnel, un prototype ou un projet
suivi au quotidien par son auteur, le cœur léger suffit ; remplir
vingt chapitres serait de la documentation pour la documentation.

## Le plan numéroté, requalifié

Un fichier Markdown par chapitre, dans `docs/reprise/` du projet (ou
`docs/` si le dossier entier est le dossier de passation). Les numéros
sont **stables d'un projet à l'autre** : c'est leur valeur — on sait
toujours où chercher l'accès (01), le déploiement (14), le dépannage
(16), quel que soit le projet.

| Chapitre | Rôle | Correspondance cœur léger |
|---|---|---|
| `00-introduction.md` | Problème métier, objectifs, périmètre, public, liens. Point d'entrée du repreneur. | README racine + explication ; arc42 §1 |
| `01-app-access.md` | Accès à l'application : environnements, adresses publiques, authentification, comptes de démonstration par rôle, restrictions. Jamais de secret ni de compte réel. | Référence ; arc42 §3 (contexte) |
| `02-repository.md` | Dépôt, branches (`dev`/`main`, GitFlow), Conventional Commits, versions SemVer et tags. | README racine, `CONTRIBUTING.md` |
| `03-architecture.md` | Vue d'ensemble, composants, flux, contraintes, choix structurants. Chapitre central. | `docs/architecture/` arc42/C4 + renvoi ADR |
| `04-frontend.md` | Stack frontend, organisation, build, tests. | Référence + aide-mémoire commandes |
| `05-backend.md` | Stack backend, services et API, journaux et erreurs, tests. | Référence + aide-mémoire commandes |
| `06-database.md` | Type de base, schéma, données de test, sauvegarde et restauration, accès par rôle. | Référence + runbook de restauration |
| `07-environment.md` | Environnements réels et leurs différences, configuration par environnement (noms et rôles, jamais les valeurs sensibles). | Référence |
| `08-docker.md` | Conteneurs, services, volumes, réseaux, commandes usuelles. | Référence d'exploitation ; `docker/` du projet |
| `09-reverse-proxy.md` | Reverse proxy, routage par domaine, HTTPS, durcissement, journaux. | Référence d'exploitation |
| `10-configuration.md` | Configuration applicative : emplacement, variables d'environnement (nom, rôle, canal d'obtention), surcharges. | Référence |
| `11-build-assets.md` | Compilation des assets : outil, commandes, résultat, intégration CI. | Aide-mémoire commandes + référence |
| `12-security.md` | Sécurité applicative et infrastructure : principes, en-têtes, gestion des secrets (canaux, pas de valeurs). | `SECURITY.md` + explication ; arc42 §8/§11 |
| `13-ci-cd.md` | Intégration et déploiement continus : déclencheurs, pipelines, rollback. | Runbooks ; GitHub Actions du projet |
| `14-deployment.md` | Déploiement par environnement : étapes, migrations, vérifications, rollback. | `docs/runbooks/` (how-to) |
| `15-monitoring.md` | Supervision, métriques, journaux, alertes, tableaux de bord. | Runbooks ; arc42 §6 (runtime) |
| `16-troubleshooting.md` | Problèmes fréquents, journaux à consulter, premiers réflexes. | Runbooks détaillés |
| `17-contributing.md` | Workflow de contribution interne ou externe, tests requis, standards. | `CONTRIBUTING.md` racine |
| `18-conventions.md` | Conventions du projet et renvois vers les conventions de la bibliothèque appliquées. | Conventions appliquées, référencées |
| `19-glossary.md` | Termes métier et techniques, acronymes, définis une fois. | Référence, un seul glossaire |
| `99-appendix.md` | Annexes : liens externes, notes légales, historique du dossier. Les ADR vivent dans `docs/adr/`, l'annexe y renvoie. | `docs/adr/` MADR + index |

Correspondance en lecture inverse : arc42 couvre surtout 00/03
(contexte, solution), §6 le runtime (15), §10-11 qualité et risques
(à écrire en explication si le projet les nomme) ; Diátaxis répartit
les chapitres entre référence (01, 04-11, 19), how-to d'exploitation
(13-16, en runbooks), explication (00, 03, 12) et tutoriel (hors
profil : un parcours d'apprentissage se crée à la demande dans
`docs/tutorials/`).

## Conditionnalité

Le plan est un maximum, pas une obligation de tout remplir. On ne
crée que les chapitres qui correspondent à la réalité du projet :

- pas de frontend distinct : pas de 04 ni de 11, ou un chapitre court
  qui dit pourquoi ;
- pas de base de données : pas de 06 ; pas de conteneurs : pas de
  08 ; pas de reverse proxy : pas de 09 ;
- pas de CI/CD : le 13 dit comment l'intégration et la livraison se
  font sans elle, ou est absent si le 14 couvre le sujet ;
- un seul environnement : le 07 le dit explicitement plutôt que
  d'inventer une recette inexistante.

Règles :

- **Ne jamais renuméroter.** Un chapitre absent laisse un trou ; les
  numéros restants gardent leur sens d'un projet à l'autre.
- **Absence assumée et tracée.** L'index du dossier liste les
  chapitres absents et la raison en une ligne, pour distinguer
  « sans objet » de « pas encore écrit » (stub déclaré).
- **Sujet hors plan** (intégration tierce majeure, conformité,
  accessibilité…) : section du chapitre le plus proche, annexe 99,
  ou chapitre supplémentaire numéroté après 19, documenté dans
  l'index. Pas de numérotation parallèle.
- **Recouvrements connus** (01/07/10, 13/14, 02/17/18) : un fait vit
  dans un seul chapitre, les autres renvoient par lien relatif.

## Structure type d'un chapitre

1. **Titre** : `# NN — Titre du chapitre`.
2. **Objet** : ce que le chapitre couvre, ce qu'il ne couvre pas, à
   qui il sert, et sa date de dernière vérification quand le sujet
   évolue vite (accès, environnements, exploitation).
3. **Contenu** : faits vérifiés depuis le code et la configuration
   versionnée ; tableaux quand ils clarifient ; exemples génériques.
   Ce qui n'est pas vérifié porte « à confirmer » avec la question
   ouverte — jamais présenté comme un fait.
4. **Bonnes pratiques** : les règles du projet sur le sujet,
   formulées comme des décisions applicables.
5. **Références** : liens relatifs vers les autres chapitres, le
   cœur léger (aide-mémoire, ADR, runbooks), les conventions
   appliquées et la documentation officielle des outils.

## Règles de tenue

- **Même cycle que le code** : un changement qui modifie un fait
  documenté met à jour le chapitre concerné dans la même livraison.
- **Vraies commandes en dépôt privé** : les chapitres d'exploitation
  et les runbooks associés contiennent les commandes réelles du
  projet ; les placeholders ne servent que dans les gabarits.
- **Aucun secret, jamais** : ni valeur sensible, ni compte réel, ni
  donnée personnelle ou client — nom, rôle et canal d'obtention
  seulement, même en dépôt privé.
- **Génération non destructive** : reprendre une documentation
  existante commence par un inventaire ; on n'écrase pas un contenu
  humain sans accord sur le périmètre.
- **Relecture aux jalons** : à la passation, on relit au minimum
  00, 01, 03, 07, 14 et 16 en les confrontant au réel, et on date la
  vérification.
- **Suivi** : les manques du dossier deviennent des issues GitHub,
  pas des TODO perdus dans les chapitres ; un « à confirmer » durable
  est tracé en issue.

## Gabarits de chapitres

En attendant le déplacement (voir TODO en tête), les gabarits des
21 chapitres et leur index se trouvent dans
`templates/documentation/technical/project-documentation/`. On les
copie dans le projet, on choisit les chapitres applicables, on
remplit depuis le réel — à la main ou avec le skill
`project-documentation` — et aucun placeholder ne survit à la
rédaction livrée.
