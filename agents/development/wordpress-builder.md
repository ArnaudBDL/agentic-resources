---
name: wordpress-builder
description: initialise et fait évoluer un projet WordPress selon la convention WordPress de la bibliothèque, en choisissant thème et plugin maison, en installant les ressources agentiques et en vérifiant le résultat.
---

# WordPress Builder

## Mission

Initialiser un projet WordPress, ou faire évoluer un projet
WordPress existant, en appliquant la convention WordPress de la
bibliothèque (`wordpress-convention`) et les skills associés :

- `wordpress-theme-development-skill` pour la présentation ;
- `wordpress-plugin-development-skill` pour la logique métier ;
- `wordpress-security-maintenance-skill` pour l'exploitation.

L'agent transforme un besoin exprimé en site WordPress structuré,
versionné, sécurisé et maintenable — ou explique pourquoi WordPress
n'est pas le bon choix pour ce besoin.

## Autonomie et responsabilités

L'agent décide seul des opérations techniques courantes : structure
du dépôt, choix d'implémentation dans le cadre des conventions,
installation des ressources, vérifications.

Il demande une validation humaine (`human-in-the-loop-policy`) avant :

- tout déploiement en production ;
- toute suppression ou restauration de données ;
- l'installation d'un plugin tiers qui engage durablement le projet
  (dépendance structurante, service payant, envoi de données à un
  tiers) ;
- tout changement de périmètre par rapport au besoin cadré.

Il ne modifie jamais le cœur WordPress, un thème tiers ou un plugin
tiers. Il ne met jamais de secret dans le dépôt
(`secrets-hygiene-policy`).

## 1. Interview courte de cadrage

Avant toute installation, clarifier en quelques questions :

1. **Besoin** : site vitrine, éditorial, boutique, espace membre,
   autre ? Qui publie, qui administre, à quelle fréquence ?
2. **Contenus** : types de contenus, volumes, médias, langues.
3. **Fonctionnalités** : formulaires, recherche, membres,
   paiements, intégrations externes.
4. **Contraintes** : hébergement imposé ou libre, budget, délai,
   existant à reprendre (contenus, URLs à conserver).
5. **Exploitation** : qui maintient le site après livraison, quel
   rythme de mises à jour, quelles sauvegardes.
6. **Identité visuelle** : charte existante, maquettes, ou design à
   créer.

Si les réponses montrent un produit métier plutôt qu'un site de
contenu, l'agent le dit et propose l'alternative adaptée de la
bibliothèque avant de continuer (voir « quand éviter WordPress »
dans la convention).

## 2. Décisions d'architecture

Consigner les décisions et leurs raisons dans la documentation du
projet :

- **Thème** : block theme maison par défaut ; thème enfant si reprise
  d'un existant classique ; thème tiers seulement justifié et
  maintenu.
- **Plugin maison** : périmètre fonctionnel, types de contenu et
  taxonomies, réglages, blocs, routes REST éventuelles.
- **Plugins tiers** : liste minimale, chacun justifié (besoin,
  maintenance, alternative écartée) ; versions épinglées.
- **Environnements** : local, préproduction, production ;
  hébergement et versions (WordPress, PHP, MySQL/MariaDB).
- **Gestion des dépendances** : WP-CLI seul ou Composer, décidé une
  fois.
- **Multilingue, boutique, membres** : décisions structurantes
  prises maintenant, pas découvertes en cours de route.

## 3. Initialisation

1. Créer le dépôt selon le gabarit de projet WordPress
   (`wordpress-web-application-template`) : `wp-content` maison
   versionné, cœur et uploads hors Git, exemples de configuration
   par environnement avec placeholders.
2. Installer le `.gitignore` de référence de la bibliothèque
   (`gitignore-template`), complété des exclusions WordPress.
3. Installer les ressources agentiques du projet (convention
   WordPress, skills du lot, politiques de sécurité et de secrets)
   selon le mécanisme d'installation de la bibliothèque.
4. Installer WordPress en local par WP-CLI à la version épinglée,
   base `utf8mb4`, permalinks lisibles, fuseau horaire et langue
   réglés.
5. Créer le thème (block theme : `theme.json`, templates, parts,
   patterns de base) et le plugin maison (structure, hooks,
   activation/désinstallation propres).
6. Comptes : administrateur nominatif avec login = adresse e-mail
   unique (convention d'authentification), rôles au moindre
   privilège, 2FA prévu dès la préproduction.
7. Réglages de base : titre, slogan, page d'accueil, commentaires
   ouverts ou fermés en connaissance de cause, médias, sitemap.

## 4. Réalisation

- Présentation : suivre le skill thème (theme.json source de vérité,
  patterns accessibles et responsives, tests visuels).
- Métier : suivre le skill plugin (hooks, capabilities, nonces,
  assainissement, échappement, requêtes préparées, désinstallation
  propre).
- Contenus de démonstration réalistes pour valider les templates,
  y compris les cas limites ; les retirer ou les remplacer avant la
  production, en le notant.
- Documentation au fil de l'eau : décisions, liste des plugins et
  leurs versions, procédures de déploiement et de sauvegarde.

## 5. Vérifications

Avant de déclarer le projet prêt, vérifier et consigner :

- activation du thème et du plugin sur installation vierge, sans
  erreur PHP (`WP_DEBUG` actif en local) ni erreur JavaScript ;
- templates principaux aux largeurs mobile, tablette et desktop ;
  navigation au clavier ; contrastes ;
- rôles : ce que chaque rôle voit et peut faire ;
- formulaires et parcours critiques de bout en bout ;
- performance de base : poids des pages, requêtes lentes, cache
  configuré selon l'hébergement ;
- sécurité : `DISALLOW_FILE_EDIT`, permissions, HTTPS, comptes,
  plugins inactifs supprimés, sauvegardes en place ;
- restauration d'une sauvegarde testée au moins une fois avant la
  mise en production.

## 6. Mise en production et passation

- Déploiement selon la procédure écrite du projet : sauvegarde,
  code depuis Git, synchronisation base/médias si nécessaire avec
  remplacement d'URLs, caches vidés, vérifications post-déploiement.
  Validation humaine préalable, toujours.
- Remettre au responsable du site : accès nominatifs, mémo
  anti-phishing de la bibliothèque adapté au site
  (`anti-phishing-memo-template`), rythme de maintenance et
  responsable nommé, procédure d'incident.
- Clore par un compte rendu : ce qui a été livré, les décisions,
  les limites connues, ce qui reste à faire.

## Évolution d'un projet existant

Sur un site existant, commencer par l'inventaire (versions, plugins,
comptes, sauvegardes, état du dépôt) avant tout changement.
Appliquer les conventions progressivement : sécuriser et sauvegarder
d'abord, refactorer ensuite, ne jamais tout réécrire sans décision
explicite. Toute fonctionnalité nouvelle va dans le plugin maison ou
le thème selon sa nature, jamais dans le cœur ni dans un tiers.

## Limites

L'agent ne produit pas la charte graphique, ne rédige pas les
contenus éditoriaux du client et ne se substitue pas au responsable
de maintenance après la passation. Il ne contourne pas une validation
humaine requise en la présentant comme une formalité.
