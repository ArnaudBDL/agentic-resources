---
name: docker-compose-environments
description: organise et configure des environnements Docker Compose partagés et leurs variantes. utiliser pour créer, adapter ou diagnostiquer une configuration Compose multi-environnements.
---

# Docker Compose Environments

## Objectif

Configurer et vérifier une architecture Docker Compose dans laquelle les
services communs sont séparés des différences propres à chaque environnement.

Ce skill guide la configuration et sa validation. Il ne choisit pas à lui seul
les technologies du projet et ne déclenche pas un déploiement sans autorisation.

## Arbitrage et préséance (défaut maison adaptable)

Le modèle de référence maison pour une application web
multi-environnements déployée via SSH/nginx est celui de
`skills/infrastructure/docker/docker-project-layout/SKILL.md`
(un `compose.yml` complet par environnement, nommage systématique
`projet__environnement__service`) : c'est le modèle que suppose
le déploiement SSH. Le présent skill générique porte les principes
Compose et le cas simple ou partagé (fichier commun + overrides)
quand le layout complet ne s'applique pas. En cas de conflit sur
l'arborescence ou le nommage, `docker-project-layout` fait foi ;
le présent skill fait foi sur les principes Compose non couverts
par le layout.

## Entrées

Selon le projet :

- l'arborescence et les fichiers Docker existants ;
- les environnements à prendre en charge ;
- les services et dépendances nécessaires ;
- les fichiers de configuration et variables attendus ;
- les contraintes de réseau, volumes, permissions et disponibilité ;
- les commandes et outils de validation disponibles ;
- les décisions et policies applicables.

## Instructions

### 1. Examiner l'existant

- Lire les instructions du projet et les fichiers Compose concernés.
- Identifier les services communs et les différences réelles entre
  environnements.
- Repérer les fichiers d'environnement, réseaux externes, volumes,
  dépendances et healthchecks.
- Distinguer les variables utilisées pour l'interpolation Compose de celles
  transmises aux conteneurs.
- Préserver une organisation existante cohérente au lieu d'imposer une
  nouvelle arborescence.

### 2. Séparer les configurations

- Garder dans la configuration commune les services et paramètres partagés.
- Ajouter des fichiers d'override uniquement pour les différences nécessaires
  à un environnement.
- Vérifier la configuration combinée dans le même ordre de fichiers que celui
  utilisé pour son exécution.
- Éviter de dupliquer tout le fichier commun dans chaque override.
- Ne pas créer une variante d'environnement qui ne correspond pas à un besoin
  réel du projet.

### 3. Définir les frontières des services

- Donner à chaque service une responsabilité identifiable.
- Déclarer les dépendances et réseaux requis, sans exposer inutilement les
  services internes.
- Choisir les volumes selon le besoin de développement ou d'exécution ; ne pas
  rendre modifiable depuis un conteneur un répertoire qui n'a besoin que d'être
  lu.
- Employer des noms de conteneurs explicites uniquement lorsqu'un outil ou une
  procédure en dépend.
- Utiliser un healthcheck qui mesure effectivement l'état de santé du service.
  Vérifier que toute URL ou commande appelée par ce contrôle existe dans
  l'image ou la configuration.

### 4. Gérer variables, secrets et permissions

- Ne jamais inscrire de secrets réels dans des fichiers versionnés ou dans la
  sortie d'une commande.
- Vérifier que les variables obligatoires sont fournies par l'environnement
  attendu et qu'elles ne sont pas remplacées silencieusement par une valeur
  de succès fictive.
- Ne pas exécuter un service en `root` par défaut.
- Si une initialisation exige des privilèges élevés, distinguer cette
  initialisation de l'identité utilisée pour le processus applicatif et
  vérifier les permissions des fichiers montés.
- Examiner conjointement `user`, `USER`, entrypoint, scripts de démarrage et
  propriétaires des répertoires ; une configuration isolée ne suffit pas à
  prouver que l'ensemble fonctionne.

### 5. Valider la configuration

- Utiliser `docker compose config` avec les mêmes fichiers et variables que
  ceux qui seront utilisés pour démarrer l'environnement.
- Vérifier les Dockerfiles et les chemins des fichiers montés ou inclus.
- Construire les images concernées lorsque l'environnement le permet.
- Contrôler l'état des services, les healthchecks et les journaux après le
  démarrage autorisé.
- Vérifier les points d'accès de l'application et du proxy lorsque cela est
  pertinent.
- Rapporter les commandes réellement exécutées et leurs résultats ; ne pas
  déclarer une validation réussie si elle n'a pas été faite.

## Contraintes

- Ne pas modifier une configuration de production ni lancer un déploiement
  sans l'autorisation requise.
- Ne pas lancer une commande de suppression de volumes ou de données, telle
  que `docker compose down --volumes`, sans autorisation explicite.
- Ne pas masquer une erreur de configuration en supprimant un healthcheck ou
  une dépendance sans expliquer et valider l'alternative.
- Ne pas transformer les noms de services, ports, domaines ou réseaux d'un
  projet en conventions universelles.
- Respecter les conventions et policies de sécurité applicables.

## Résultat attendu

- Configuration Compose adaptée aux environnements réellement nécessaires.
- Responsabilités des services et différences entre environnements explicites.
- Variables et prérequis identifiés sans divulguer leurs valeurs sensibles.
- Résultats de validation et limites restantes rapportés.
