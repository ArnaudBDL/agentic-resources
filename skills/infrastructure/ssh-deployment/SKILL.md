---
name: ssh-deployment
description: déployer une application sur un serveur via SSH avec clone propre, bascule atomique et retour arrière. utiliser pour créer ou adapter un déploiement stage ou production déclenché par le push de sa branche.
---

# SSH Deployment

## Objectif

Déployer une version identifiée d'une application sur un serveur,
de façon reproductible et réversible : le nouveau code est préparé
à côté de l'ancien, vérifié, puis basculé d'un bloc. L'ancienne
version reste disponible jusqu'à validation du déploiement.

Ce skill décrit le mécanisme de déploiement. Il ne déclenche aucun
déploiement sans l'autorisation requise par les policies du projet.

## Ressources liées

Ce skill suppose le modèle de référence maison
`skills/infrastructure/docker/docker-project-layout/SKILL.md`
(un `compose.yml` complet par environnement, nommage
`projet__environnement__service`). Les secrets de déploiement
suivent `policies/security/secrets-hygiene.md`.

## Entrées

Selon le projet :

- l'environnement cible (stage, production) et son déclencheur :
  push sur sa branche : `dev` pour l'environnement dev, `stage`
  pour l'environnement de test, `main` pour la production
  (merge sur `main` par le porteur après validation sur `stage`
  et feu vert ; le tag versionné identifie une release, il ne
  conditionne pas le déploiement) ;
- l'hôte, l'utilisateur et la clé SSH, fournis par les secrets
  de la plateforme CI/CD, jamais en clair dans le dépôt ;
- le chemin de déploiement sur le serveur, organisé par projet
  et par environnement ;
- la commande de démarrage de l'application (par exemple
  `docker compose -f docker/environments/<env>/compose.yml up -d --build`) ;
- les vérifications minimales avant bascule ;
- les policies de sécurité et d'autorisation applicables.

## Instructions

### 1. Identifier exactement la version déployée

- Déployer un commit identifié : branche nommée pour la préproduction,
  push sur `main` pour la production.
- Ne jamais déployer un état local non commité ni une branche
  « au hasard » : le serveur doit pouvoir dire quelle version tourne.
- Journaliser la version déployée (tag ou commit) dans la sortie
  du déploiement.

### 2. Préparer à côté, sans toucher à l'existant

- Cloner proprement le dépôt dans un répertoire temporaire
  (par exemple `<app>.tmp`), à côté du répertoire en service.
- Utiliser une clé de déploiement dédiée au projet sur le serveur,
  en lecture seule lorsque c'est possible.
- Échouer tôt : `set -euo pipefail` en tête de script, aucune étape
  critique sans contrôle de son résultat.

### 3. Vérifier avant de basculer

- Contrôles minimaux obligatoires : le clone est complet, le fichier
  de démarrage de l'environnement existe, la configuration est valide
  (par exemple `docker compose config`).
- Si un contrôle échoue, abandonner sans avoir touché à la version
  en service et rapporter l'échec tel quel.

### 4. Basculer de façon atomique

- Renommer le répertoire en service en `<app>.old`, puis le répertoire
  temporaire en `<app>` : la bascule est un renommage, pas une copie.
- Démarrer la nouvelle version, puis vérifier qu'elle répond
  (healthcheck, page d'accueil, journaux) avant de conclure.
- Ne supprimer `<app>.old` qu'après validation du déploiement :
  c'est le retour arrière immédiat en cas de problème.

### 5. Brancher l'environnement

- Reconnecter ce qui dépend du déploiement : réseau du reverse-proxy,
  certificats TLS, rechargement du proxy après test de sa configuration
  (voir le skill reverse-proxy).
- Ne jamais recharger un proxy sans avoir testé sa configuration
  (`nginx -t` avant `nginx -s reload`).

### 6. Rapporter

- Version déployée, environnement, résultat des vérifications.
- En cas d'échec : étape fautive, état laissé sur le serveur,
  et si la version précédente est toujours en service.

## Contraintes

- Aucun secret SSH en clair dans le dépôt, le workflow ou les journaux.
- Aucun déploiement de production sans le déclencheur prévu
  (tag versionné) et l'autorisation requise.
- Ne pas supprimer l'ancienne version avant validation de la nouvelle.
- Ne pas modifier directement les fichiers sur le serveur :
  toute correction passe par Git puis par un nouveau déploiement.
- Respecter la policy d'hygiène des secrets applicable.

## Résultat attendu

- Version identifiée déployée sur l'environnement cible.
- Bascule atomique, ancienne version conservée jusqu'à validation.
- Vérifications effectuées et rapportées, échecs inclus.
- Aucun secret exposé dans le dépôt ou les journaux.
