---
name: nginx-reverse-proxy
description: exposer une application Docker derrière un reverse-proxy nginx partagé, avec certificats TLS et basic-auth de préproduction. utiliser pour brancher un nouvel environnement, ajouter un domaine ou diagnostiquer un accès HTTP/HTTPS.
---

# Nginx Reverse Proxy

## Objectif

Exposer plusieurs applications et environnements derrière un
reverse-proxy nginx unique et partagé, sans que chaque projet
ait à gérer ses propres ports publics ni ses certificats.

Le proxy est une infrastructure commune : un projet s'y branche,
il ne le redéfinit pas.

## Ressources liées

Le nommage des conteneurs et réseaux sur lequel s'appuie le proxy
suit le modèle de référence maison
`skills/infrastructure/docker/docker-project-layout/SKILL.md`
(`projet__environnement__service`). Les secrets (certificats,
basic-auth) suivent `policies/security/secrets-hygiene.md`.

## Entrées

Selon le projet :

- les domaines de chaque environnement (développement local,
  préproduction, production, variantes `www`) ;
- le nom du conteneur applicatif et son port interne ;
- le réseau Docker externe du proxy ;
- l'emplacement des configurations du proxy et des certificats ;
- la protection attendue sur la préproduction (basic-auth) ;
- les policies de sécurité applicables.

## Instructions

### 1. Séparer les rôles

- Le conteneur applicatif (nginx du projet) sert l'application
  sur le réseau interne du projet.
- Le reverse-proxy partagé termine TLS, route par nom de domaine
  et ne connaît que le conteneur applicatif.
- Aucun port applicatif n'est publié directement sur l'hôte
  en préproduction et production : tout passe par le proxy.

### 2. Brancher le projet au proxy

- Connecter le conteneur applicatif au réseau externe du proxy
  (déclaré `external: true` dans le Compose du projet).
- Nommer conteneurs et réseaux de façon explicite et stable
  (`projet__environnement__service`, `projet__environnement__net`) :
  la configuration du proxy dépend de ces noms.
- Une configuration de proxy par environnement, versionnée avec
  le projet ou avec le proxy, mais à un seul endroit de référence.

### 3. Configurer le routage

- Un bloc serveur par domaine et par environnement, avec redirection
  des variantes (`www`, ancien domaine) vers le domaine canonique.
- Transmettre les en-têtes d'origine (`Host`, `X-Real-IP`,
  `X-Forwarded-For`, `X-Forwarded-Proto`) pour que l'application
  connaisse le vrai client et le vrai schéma.
- Limiter la taille des requêtes et les délais selon les besoins
  réels de l'application, pas par copier-coller.

### 4. Gérer les certificats TLS

- Certificats émis et renouvelés par certbot (webroot) depuis
  l'infrastructure du proxy, jamais commités dans un dépôt.
- Émission idempotente : `--keep-until-expiring` pour ne pas
  réémettre à chaque déploiement.
- Après émission ou changement : tester la configuration
  (`nginx -t`), puis seulement recharger (`nginx -s reload`).

### 5. Protéger la préproduction

- Basic-auth sur l'environnement de préproduction.
- Le fichier `.htpasswd` vit uniquement sur le serveur :
  jamais versionné, même haché (voir la policy d'hygiène des secrets).
- Documenter la procédure de création du fichier, sans jamais
  écrire le mot de passe dans la documentation.

### 6. Vérifier

- `nginx -t` avant tout rechargement, sans exception.
- Tester chaque domaine de l'environnement après branchement :
  réponse HTTP, redirection HTTPS, certificat valide, basic-auth
  actif en préproduction et absent en production.
- En cas d'échec, lire les journaux du proxy et du conteneur
  applicatif avant de modifier la configuration.

## Contraintes

- Ne jamais recharger le proxy sans test de configuration préalable.
- Ne pas modifier les certificats à la main ; passer par certbot.
- Aucun secret (htpasswd, clé privée TLS) dans un dépôt Git.
- Un changement du proxy partagé peut affecter tous les projets :
  le traiter comme une opération sensible, avec autorisation.
- Respecter la policy d'hygiène des secrets applicable.

## Résultat attendu

- Domaines de l'environnement routés vers le bon conteneur.
- TLS valide, redirections canoniques en place.
- Préproduction protégée, production publique.
- Configuration testée avant rechargement, résultats rapportés.
