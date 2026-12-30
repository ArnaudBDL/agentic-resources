# Documentation de projet

## Objet

Cette convention définit la documentation technique d'un projet : un plan
numéroté canonique, le rôle de chaque chapitre, la structure type d'un
chapitre et les règles qui gardent cette documentation vivante, exacte et
sans danger.

Elle s'applique à tout projet applicatif, quelle que soit la stack :
application web, API, service, outil interne ou produit livré à un client.
Elle ne remplace ni la documentation utilisateur, ni les spécifications
fonctionnelles, ni les décisions d'architecture (ADR) : elle organise la
documentation technique du projet et renvoie vers ces supports quand ils
existent.

Arbitrage : le plan canonique est celui des chapitres 00 à 19 plus 99
ci-dessous ; toute numérotation divergente rencontrée dans un prompt ou un
ancien gabarit est abandonnée au profit de ce plan.

## Principes

- **Une place pour chaque sujet.** Chaque question technique récurrente a
  un chapitre d'accueil ; on ne duplique pas l'information entre chapitres,
  on renvoie par lien relatif.
- **La documentation décrit le projet réel.** Elle est écrite depuis le
  code, la configuration versionnée et le contexte validé, jamais depuis
  une intention ou une habitude supposée.
- **Ce qui n'est pas vérifié est marqué.** Une information non confirmée
  porte la mention « à confirmer », avec la question ouverte associée ;
  elle n'est jamais présentée comme un fait.
- **Documentation vivante.** Un changement de comportement, d'architecture,
  d'environnement ou de procédure met à jour le chapitre concerné dans le
  même cycle que le code (voir « Règles de mise à jour »).
- **Aucun secret, jamais.** Voir « Ce qui ne va jamais dans la
  documentation ».

## Plan numéroté canonique

La documentation vit dans le dépôt du projet, dans un dossier dédié
(par exemple `docs/`), un fichier Markdown par chapitre.

| Chapitre | Rôle |
|---|---|
| `00-introduction.md` | Problème métier, objectifs, périmètre de la documentation, public cible, liens utiles. Le point d'entrée pour qui découvre le projet. |
| `01-app-access.md` | Comment on accède à l'application : environnements, adresses publiques, authentification, comptes de démonstration éventuels, restrictions d'accès. |
| `02-repository.md` | Dépôts de code, branches principales, stratégie de branching, convention de commits, politique de versions et de tags. |
| `03-architecture.md` | Vue d'ensemble, composants, schéma logique, flux principaux, découpage interne, contraintes et choix structurants. Le chapitre central. |
| `04-frontend.md` | Stack frontend, organisation des fichiers, build, tests, règles propres à l'interface. |
| `05-backend.md` | Stack backend, services et API, journaux et erreurs, tests backend. |
| `06-database.md` | Type de base, schéma et structure, données de test, sauvegarde et restauration, accès. |
| `07-environment.md` | Environnements existants (développement, recette, production…), leurs différences et la gestion des configurations par environnement. |
| `08-docker.md` | Rôle des conteneurs, services conteneurisés, volumes, réseaux, commandes usuelles. |
| `09-reverse-proxy.md` | Outil de reverse proxy, routage par domaine, HTTPS, durcissement, journaux. |
| `10-configuration.md` | Principes de configuration applicative, emplacement, variables d'environnement (noms et rôles, jamais les valeurs sensibles), surcharges par environnement. |
| `11-build-assets.md` | Compilation des assets : outil, environnements de build, commandes, résultat, intégration à la CI/CD. |
| `12-security.md` | Sécurité applicative et infrastructure, communications, en-têtes, gestion des secrets (principes, pas de valeurs), journaux sensibles. |
| `13-ci-cd.md` | Outil d'intégration et de déploiement continus, déclencheurs, pipelines, versioning, rollback. |
| `14-deployment.md` | Mode de déploiement, étapes par environnement, migrations, vérifications post-déploiement, rollback. |
| `15-monitoring.md` | Outils de supervision, métriques suivies, journaux, alertes, accès aux tableaux de bord. |
| `16-troubleshooting.md` | Problèmes fréquents, journaux à consulter, procédures de reprise ; renvoie au runbook d'exploitation quand il existe. |
| `17-contributing.md` | Qui peut contribuer, workflow de contribution, tests requis, standards attendus. |
| `18-conventions.md` | Conventions du projet : code, nommage, commits, versioning, et renvois vers les conventions de la bibliothèque appliquées. |
| `19-glossary.md` | Termes métier, termes techniques, acronymes et concepts internes, définis une fois pour tout le projet. |
| `99-appendix.md` | Annexes : décisions techniques (ADR), liens externes, notes légales, historique du document. |

Un `README.md` dans le dossier de documentation sert d'index : il liste les
chapitres présents, signale les chapitres volontairement absents et
explique comment mettre la documentation à jour.

## Chapitres conditionnels

Le plan est un maximum, pas une obligation de tout remplir. On ne crée que
les chapitres qui correspondent à la réalité du projet :

- pas de frontend distinct (API seule, traitement par lots) : pas de
  chapitre 04 ni 11, ou un chapitre court qui dit pourquoi ;
- pas de base de données : pas de chapitre 06 ;
- pas de conteneurs : pas de chapitre 08 ; pas de reverse proxy : pas de
  chapitre 09 ;
- pas de CI/CD : le chapitre 13 dit comment l'intégration et la livraison
  se font sans elle, ou est absent si le sujet est couvert par le 14 ;
- projet non ouvert aux contributions externes : le chapitre 17 décrit le
  workflow interne de l'équipe, ou est absent ;
- un seul environnement : le chapitre 07 le dit explicitement plutôt que
  d'inventer une recette inexistante.

Règles de conditionnalité :

- **Ne jamais renuméroter.** Un chapitre absent laisse un trou dans la
  numérotation ; les numéros restants gardent leur sens d'un projet à
  l'autre.
- **Absence assumée et tracée.** L'index (`README.md`) liste les chapitres
  absents et la raison en une ligne, pour distinguer « sans objet » de
  « pas encore écrit ».
- **Chapitre qui devient nécessaire plus tard** : on le crée au numéro
  prévu, sans déplacer les autres.
- **Sujet hors plan** (intégration tierce majeure, conformité, accessibilité…) :
  on l'ajoute soit en section du chapitre le plus proche, soit en annexe
  99, soit — si le sujet est durable et transverse — en chapitre
  supplémentaire numéroté après 19, documenté dans l'index. On ne crée pas
  de numérotation parallèle.

## Structure type d'un chapitre

Chaque chapitre suit la même ossature, pour qu'un lecteur — humain ou
agent — sache toujours où chercher :

1. **Titre** : `# NN — Titre du chapitre`.
2. **Objet** : deux ou trois lignes qui disent ce que le chapitre couvre,
   ce qu'il ne couvre pas, et à qui il sert.
3. **Contenu** : les sections propres au sujet, avec des faits vérifiés,
   des tableaux quand ils clarifient (environnements, variables,
   composants), et des exemples génériques ou anonymisés.
4. **Bonnes pratiques** : les règles du projet sur ce sujet, formulées
   comme des décisions applicables, pas comme des généralités.
5. **Références** : liens relatifs vers les autres chapitres, les ADR, les
   conventions et skills de la bibliothèque appliqués, et la documentation
   officielle des outils utilisés.

Un chapitre court et exact vaut mieux qu'un chapitre long et périmé. Si une
section n'a pas de contenu réel, on la retire plutôt que de la remplir de
texte d'attente ; les placeholders du gabarit ne survivent pas à la
première rédaction réelle.

## Règles de mise à jour

- **Même cycle que le code.** Toute modification qui change un fait
  documenté (architecture, environnement, variable, procédure, accès)
  met à jour le chapitre concerné dans la même livraison ; la revue de
  code vérifie ce point comme elle vérifie les tests.
- **Qui change, documente.** L'auteur du changement est responsable de la
  mise à jour ; un relecteur peut la demander, pas la deviner après coup.
- **Date et fraîcheur.** Chaque chapitre indique sa dernière vérification
  quand le sujet évolue vite (accès, environnements, exploitation) ; un
  chapitre non revérifié depuis longtemps est signalé dans l'index.
- **Historique.** Les changements structurants de la documentation (plan,
  chapitre ajouté ou retiré) sont notés dans l'annexe 99 ; l'historique
  fin reste celui du gestionnaire de versions.
- **Suppression.** Un contenu devenu faux est corrigé ou retiré, jamais
  laissé « au cas où ». Un chapitre devenu sans objet est retiré et son
  absence tracée dans l'index.
- **Relecture périodique.** À chaque jalon majeur (mise en production,
  reprise de projet, arrivée d'un nouveau membre), on relit au minimum
  les chapitres 00, 01, 03, 07, 14 et 16 en les confrontant au réel.

## Ce qui ne va jamais dans la documentation

La documentation est versionnée, copiée, partagée et lue par des agents :
elle doit pouvoir circuler sans créer de risque. N'y figurent jamais :

- **secrets** : mots de passe, clés d'API, jetons, clés privées, phrases
  de récupération, valeurs de variables sensibles — on documente le nom,
  le rôle et l'endroit où le secret est géré, jamais sa valeur ;
- **comptes réels** : identifiants personnels, comptes d'administration,
  coordonnées privées ; les comptes de démonstration, s'ils existent, sont
  décrits par leur rôle et leur mode d'obtention, sans mot de passe ;
- **adresses internes sensibles** : adresses d'administration, hôtes
  internes, chemins d'accès privilégiés dont la divulgation faciliterait
  une attaque ; les adresses publiques de l'application, elles, ont leur
  place au chapitre 01 ;
- **données personnelles ou client** : exemples réels de données métier,
  captures contenant des informations identifiantes ;
- **commandes d'exploitation copiées d'un environnement réel** avec ses
  noms d'hôtes, d'utilisateurs ou de chemins : on écrit la commande
  générique avec des placeholders, ou on renvoie au runbook tenu hors
  documentation partagée si nécessaire.

Ces règles prolongent la policy `secrets-hygiene-policy` de la
bibliothèque : en cas de doute entre documenter et protéger, on protège,
et on documente le principe et le canal d'obtention plutôt que la valeur.
Si un secret a malgré tout été écrit dans la documentation, il est
considéré comme exposé : rotation d'abord, nettoyage ensuite, selon la
policy.

## Langue et nommage des fichiers

- **Noms de fichiers** : `NN-slug.md`, slug en anglais, en minuscules,
  mots séparés par des tirets (`09-reverse-proxy.md`). Le numéro est
  toujours sur deux chiffres ; 99 est réservé aux annexes. Les noms du
  plan canonique ne sont ni traduits ni renommés d'un projet à l'autre.
- **Langue du contenu** : celle de l'équipe et du client du projet,
  choisie une fois, notée dans l'index, et tenue dans tous les chapitres.
  Les termes techniques consacrés et les noms d'outils gardent leur forme
  d'origine ; le glossaire (19) fixe les traductions retenues.
- **Titres** : le titre du chapitre reprend le numéro et un intitulé dans
  la langue du contenu ; les titres de sections sont courts, stables, et
  ne portent pas de numérotation manuelle fragile.
- **Liens** : relatifs entre chapitres, pour que la documentation reste
  navigable dans le dépôt comme dans un rendu Markdown.

## Articulation avec la bibliothèque

- Le gabarit complet du plan est le template
  `project-documentation-template` ; on part de lui, on ne réinvente pas
  le plan par projet.
- Le skill `project-documentation-skill` génère et met à jour les
  chapitres depuis le code et le contexte, sans inventer.
- Les sujets techniques des chapitres renvoient aux ressources de la
  bibliothèque plutôt que de les recopier : conteneurs
  (`docker-project-layout-skill`), reverse proxy
  (`nginx-reverse-proxy-skill`), déploiement SSH
  (`ssh-deployment-skill`), CI/CD (`github-actions-convention`), secrets
  (`secrets-hygiene-policy`). Le chapitre documente le choix et le
  paramétrage du projet ; la ressource documente la méthode.
- Le mémo d'exploitation au quotidien relève du gabarit
  `troubleshooting-runbook-template`, complément du chapitre 16.
