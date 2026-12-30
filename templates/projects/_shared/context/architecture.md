# Architecture

Ce document décrit l'architecture technique du projet, telle
qu'elle découle de l'interview technique. Il doit rester aligné
avec `stack.yml` (le profil fait foi) et avec le workspace réel
(`04-ENGINEERING/`).

Structure de référence : convention
`project-workspace-layout` de la bibliothèque (sections
numérotées, ingénierie client/server/shell par défaut, variante
monorepo apps/services/packages/tests/infra documentée).
Tout écart à cette structure est écrit ici, avec sa raison.

## Profil technique généré

Résumé lisible de `stack.yml`, à tenir à jour avec lui :

- Frontoffice : TODO
- Backoffice : TODO
- Serveur : TODO (stack, framework, local/distant, architecture)
- Données : TODO
- Shells : TODO
- Legacy : TODO

## Couches

Ne décrire que les couches que le profil active :

- `client` : les surfaces utilisateur (`<slug>-frontoffice`,
  `<slug>-backoffice`).
- `server/modules` : logique serveur partagée et réutilisable.
- `server/local` : point d'entrée du runtime local.
- `server/remote` : runtime distant — monolithe, ou un service
  par domaine (`<slug>-server-<domaine>-service`).
- `server/assets` : serveur d'assets autonome.
- `shell/desktop`, `shell/mobile`, `shell/web` : coquilles
  d'exécution des plateformes cibles.

TODO — pour chaque couche active : responsabilité, ce qu'elle
contient, ce qu'elle ne contient jamais, et comment elle parle
aux autres couches.

## Architecture des données

### Bases et magasins de données

TODO — chaque base du profil : ce qu'elle stocke, qui y accède,
ce qui n'y va jamais.

### Moteurs de recherche

TODO — ou « aucun ».

## Règles d'architecture

- Garder séparées les responsabilités client, serveur, shell et
  diffusion.
- La composition du runtime appartient aux points d'entrée
  (local ou distant) ; la logique réutilisable appartient aux
  modules partagés quand un backend est sélectionné.
- Un shell expose ou intègre le client dans l'environnement cible ;
  il reste mince et ne contient pas la logique métier.
- Le serveur d'assets est une capacité autonome : la diffusion
  d'assets n'exige ni runtime local, ni runtime distant, ni stack
  backend, et reste séparée des assets du frontend, de la logique
  serveur et du shell web. Sa technologie reste indéfinie tant
  qu'elle n'est pas choisie explicitement.
- Une variante frontend ne sélectionne ni ne remplace jamais
  implicitement le backend ; les capacités serveur exigées par
  une variante restent dans l'intégration client/shell web, sauf
  modélisation explicite en responsabilité backend.
- Bases de données et moteurs de recherche sont des capacités
  d'infrastructure indépendantes.
- Toute règle propre au projet s'ajoute ici, datée si elle résulte
  d'un arbitrage.
