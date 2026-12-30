---
name: mongodb
description: Modélise et utilise MongoDB : documents, index, requêtes, migrations. Utiliser quand le choix documentaire est fait à l'interview. / Models and uses MongoDB when the document choice is made.
status: draft
maturity: experimental
---

# Mongodb

## Objectif

Des documents pensés pour les lectures réelles du projet,
avec contraintes et index assumés, pas un schéma relationnel
déguisé en JSON.

Statut : draft / experimental, non testé sur un projet réel.
Skill de création de projet : il décrit un geste répétable,
pas une architecture complète ni un cours sur l'outil.

## Entrées

- Les concepts métier et les requêtes prévues, lectures d'abord.
- La convention `mongodb-convention` (lot 1) et la version
  choisie à l'interview, sinon `<version>`.
- `database-designer-agent` pour la conception d'ensemble.

Les versions sont celles choisies à l'interview du projet ;
à défaut, placeholder `<version>` et question à l'humain,
jamais une version figée devinée.

## Instructions

1. Modéliser par agrégat lu ensemble : imbriquer ce qui est
   lu et écrit ensemble, référencer ce qui vit sa vie propre
   ou grossit sans borne.
2. Validation de schéma côté base pour les champs critiques ;
   l'application valide aussi, la base reste le dernier rempart.
3. Entité User si comptes : login = e-mail unique avec index
   unique, champ mémo anti-phishing retranscrit dans les
   e-mails, genre optionnel selon l'application ; jamais de
   mot de passe en clair ni de mémo journalisé.
4. Index déduits des requêtes, chacun nommé par la requête
   servie ; vérifier avec `explain` sur des données réalistes.
5. Transactions seulement quand l'atomicité multi-documents
   est un vrai besoin métier ; sinon concevoir l'agrégat.
6. Migrations de données scriptées, idempotentes, testées sur
   copie ; jamais de correction manuelle non tracée en base.
7. Sauvegarde et restauration documentées et essayées avant
   toute mise en production.

## Vérification

- Les requêtes critiques ont un plan sans balayage complet.
- L'index unique du login rejette un doublon testé.
- Une restauration depuis sauvegarde a été essayée.

Ne jamais annoncer un contrôle réussi s'il n'a pas été exécuté ;
préciser ce qui reste non vérifié et pourquoi.

## Limites

- Ne pas choisir MongoDB par habitude : le choix documentaire
  se justifie à l'interview contre le relationnel.
- Ne pas stocker de donnée sensible sans durée de conservation
  ni base décidée.
- Aucune écriture directe en production sans feu vert humain.

- Génération non destructive : diff avant écrasement, feu vert
  humain avant push, publication ou déploiement.
- Aucun secret dans le code ou la configuration versionnée ;
  `.env.example` ne contient que des clés vides.
- Exemples génériques uniquement ; aucun projet réel cité.
- Ne pas ajouter de dépendance sans utilité identifiée et
  alternative écartée en une phrase.

## Résultat attendu

- Le geste décrit est appliqué ou prêt à appliquer, avec les
  fichiers touchés listés.
- Les commandes de vérification et leur résultat sont donnés.
- Les décisions prises, hypothèses et questions restantes
  sont explicites ; le suivi se fait dans GitHub.
