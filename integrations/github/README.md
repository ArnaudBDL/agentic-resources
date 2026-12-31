---
name: github-integration
status: draft
maturity: experimental
---

# Intégration GitHub d'un projet créé

> Statut : draft / experimental — gabarit non testé en conditions réelles.
> Famille : `integrations`. Ressource : `github-integration-integration`.

## Objet

Décrire la mise en place GitHub d'un projet créé à partir de la
bibliothèque : issues et projets pour le suivi, protection des
branches `main` et `dev`, GitHub Actions pour la CI du projet,
labels. C'est un gabarit de configuration à adapter à l'interview
de cadrage, pas un script : chaque réglage est appliqué par un
humain ou un agent autorisé, avec feu vert sur les protections.

## Prérequis décidés à l'interview

- Visibilité du dépôt (privé par défaut), organisation ou compte.
- Versions des stacks (`<version>`), qui conditionnent la CI.
- Niveau d'exigence sécurité (ASVS/NIST selon projet), qui
  conditionne les vérifications exigées.
- Qui peut fusionner dans `dev`, qui publie vers `main`.

## Branches et GitFlow maison

- `main` : publication uniquement, toujours déployable, tags
  SemVer, changelog à jour.
- `dev` : intégration, reçoit les branches feature par PR.
- Branches feature : une par issue, nommées d'après l'issue
  (par exemple `feat/42-inscription`), supprimées après fusion.
- Correctif urgent : branche depuis `main`, report immédiat
  dans `dev` après publication.

## Protection des branches

À appliquer sur `main` et `dev`, avec feu vert humain :

- Pull request obligatoire, aucun commit direct, aucun force-push.
- Relecture approuvée requise (au moins une), commentaires
  bloquants résolus avant fusion.
- Vérifications de statut requises : CI du projet verte
  (tests, lint, scan de secrets) avant fusion dans `dev` ;
  suite complète avant publication vers `main`.
- Branche à jour avec sa cible avant fusion, ou file de fusion
  si le projet l'active.
- Historique linéaire ou commits de fusion : choix du cadrage,
  appliqué uniformément.
- Sur `main`, restreindre qui peut pousser et qui peut publier ;
  les agents ne fusionnent ni ne publient sans feu vert
  (policy des permissions des agents).

## Issues

- Le suivi de tâches vit dans GitHub, visible depuis l'éditeur ;
  pas de fichier de tâches parallèle.
- Gabarits d'issue : fonctionnalité (contexte, périmètre,
  critères d'acceptation, hors périmètre), bug (reproduction,
  attendu, obtenu), question (décision attendue, options).
- Chaque issue de développement est découpée pour tenir dans
  une branche feature et une PR relisible (agent planner).
- Aucune donnée réelle ni secret dans les issues ; exemples
  génériques, captures expurgées.

## Projects et jalons

- Un tableau Project par projet créé, colonnes alignées sur le
  flux : à cadrer, prêt, en cours, en relecture, terminé.
- Jalons (milestones) = étapes démontrables, datées seulement
  si un engagement réel existe.
- Vues par jalon et par étiquette plutôt que multiplication des
  tableaux.

## Labels

Jeu de départ, confirmé ou ajusté à l'interview :

- Type : `type:feature`, `type:bug`, `type:question`,
  `type:docs`, `type:chore`.
- Priorité : `priority:high`, `priority:medium`, `priority:low`.
- État : `blocked`, `needs-decision`, `needs-review`.
- Zone si utile : `area:frontend`, `area:backend`, `area:infra`.

Des couleurs cohérentes par famille, des descriptions courtes,
et un nettoyage périodique des labels inutilisés.

## GitHub Actions (CI du projet créé)

- Déclencheurs : PR vers `dev`, push sur `dev`, publication
  vers `main` ou tag SemVer.
- Étapes types, adaptées à la stack : installation aux versions
  choisies, lint/formatage, tests unitaires et d'intégration,
  scan de secrets, build ; bout en bout avant publication.
- Secrets en variables d'environnement protégées du dépôt ou
  des environnements GitHub, jamais dans le code ; environnements
  distincts (préproduction, production) avec approbation humaine
  pour la production.
- Actions tierces épinglées à une version précise, mises à jour
  par PR relue comme le reste.
- Aucun déploiement automatique en production sans autorisation
  écrite du projet ; la CI prépare, l'humain publie.
- Ce gabarit décrit la CI du projet créé ; il n'ajoute aucune CI
  au dépôt de ressources lui-même.

## Fichiers du dépôt projet

- `.github/agents/` : agents projetés du projet (planner,
  architect, reviewer, security-reviewer…).
- `.github/ISSUE_TEMPLATE/`, gabarit de PR avec critères
  d'acceptation et vérifications.
- `.gitignore` de référence à la racine avant le premier commit ;
  `.env.dist` à clés vides seulement.
- Racine imposée : `.git`, `.ai`, `apps`, `docker`, `docs` ;
  aide-mémoire des commandes dans `docs/`.

## Mise en place, dans l'ordre

1. Créer le dépôt et les branches `main`/`dev`.
2. Poser `.gitignore`, racine imposée, gabarits d'issue et de PR.
3. Créer labels, jalons et tableau Project.
4. Configurer la CI et vérifier qu'elle échoue quand elle doit.
5. Activer les protections de branches (feu vert humain).
6. Première issue, première branche feature, première PR :
   valider tout le flux avant de le déclarer en place.

## Limites

- Les réglages GitHub évoluent ; vérifier les noms d'options au
  moment de l'application plutôt que les recopier aveuglément.
- Ce gabarit ne crée ni compte, ni dépôt, ni secret : il décrit
  une configuration cible à appliquer avec les autorisations
  du projet.
