# Secrets Hygiene Policy

## Objectif

Empêcher qu'un secret réel entre dans un dépôt Git, une documentation,
un message ou une sortie d'outil, et définir la conduite à tenir
lorsqu'un secret a malgré tout été exposé.

Un secret exposé dans un dépôt doit être considéré comme compromis,
même si le dépôt est privé et même après suppression du fichier :
l'historique Git le conserve.

## Périmètre

Cette policy s'applique à tous les projets, toutes les stacks et tous
les agents, pour :

- le code source et les fichiers de configuration ;
- la documentation, les README et les commentaires, y compris les
  commentaires HTML ou les blocs commentés ;
- les scripts, Dockerfiles, fichiers Compose et workflows CI/CD ;
- les fixtures, données de test et fichiers d'exemple ;
- les messages de commit, issues, pull requests et sorties de commandes.

Sont des secrets, sans s'y limiter :

- mots de passe, y compris les mots de passe d'environnements de
  préproduction ou de basic-auth (`.htpasswd`) ;
- clés d'API, tokens d'accès et tokens de session ;
- clés privées SSH, TLS et de signature ;
- chaînes de connexion contenant des identifiants ;
- fichiers de configuration réels contenant des identifiants
  (par exemple un `database.php` ou un `.env` non fictif).

## Obligations

- Stocker chaque secret uniquement dans un emplacement prévu :
  variables d'environnement non versionnées, secrets de la plateforme
  CI/CD, coffre de secrets, ou fichier présent uniquement sur le serveur.
- Versionner le gabarit d'environnement `.env.dist` (nom imposé,
  aucun gabarit sous un autre nom), sans valeur secrète : clés
  vides, placeholders évidents non secrets seulement si la stack
  l'exige. Le `.env` réel n'est jamais commité. Même règle pour
  tout autre fichier d'exemple de configuration
  (`database-sample.php`…), valeurs fictives explicites
  (`change-me`, `example`) seulement.
- Maintenir un `.gitignore` couvrant au minimum les fichiers
  d'environnement réels, les fichiers de secrets et les clés privées,
  dès l'initialisation du projet.
- Faire passer un contrôle de détection de secrets avant chaque commit
  (voir le skill de scan pré-commit) et, lorsque la plateforme le permet,
  activer la protection de la plateforme (par exemple le secret scanning
  et le push protection de GitHub).
- Signaler immédiatement tout secret repéré, sans jamais recopier
  sa valeur dans un message, un rapport ou un journal.

## Interdictions

- Écrire un secret réel dans un fichier versionné, quelle que soit
  sa forme : code, documentation, commentaire, exemple « temporaire ».
- Committer un fichier de secrets, même pour un environnement de
  préproduction, même haché (`.htpasswd`, clés, certificats privés).
- Afficher, copier ou transmettre la valeur d'un secret dans une
  conversation, une issue, un commit ou une sortie d'outil.
- Contourner un contrôle de détection qui bloque un commit ou un push
  sans arbitrage humain explicite.
- Considérer la suppression d'un fichier comme une correction :
  sans rotation, le secret reste compromis.

## Conditions nécessitant une autorisation

Les opérations suivantes relèvent d'un arbitrage humain obligatoire :

- la rotation d'un secret en production ;
- la purge de l'historique Git (réécriture d'historique) ;
- l'ajout d'une exception à la liste blanche du scanner ;
- tout accès à un coffre de secrets ou à des identifiants de production.

## Contrôles attendus

- Scan des changements indexés avant chaque commit.
- Scan du dépôt complet à l'initialisation du projet et lors des audits.
- Vérification du `.gitignore` et des fichiers d'exemple à chaque
  ajout d'une nouvelle configuration.
- Revue des différences avant push : aucun fichier de secrets,
  aucune valeur réelle dans la documentation.

## Comportement en cas de violation

1. Arrêter l'opération en cours si elle propagerait le secret.
2. Signaler le problème en nommant les fichiers et les types de secrets,
   sans jamais recopier les valeurs.
3. Proposer, dans cet ordre : rotation du secret, retrait des fichiers
   du dépôt, ajout au `.gitignore`, puis purge de l'historique si le
   dépôt a été partagé.
4. Ne reprendre le travail normal qu'après décision humaine sur
   la rotation et la purge.

## Principe fondamental

Un secret n'a rien à faire dans Git. Le contrôle pré-commit est le
filet de sécurité, pas la règle : la règle est de ne jamais écrire
le secret dans un fichier versionné.
