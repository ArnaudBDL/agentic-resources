# Agentic Resources

**Agentic Resources** est un référentiel centralisé, versionné et réutilisable de ressources destinées à l'ingénierie logicielle assistée par intelligence artificielle.

Son objectif est de permettre à des agents IA de **concevoir, développer, tester, documenter, livrer et maintenir des applications**, en appliquant les méthodes, conventions, politiques et compétences préalablement définies.

Le système couvre l'ensemble du cycle de vie logiciel, depuis l'expression du besoin jusqu'à la livraison et la maintenance, tout en préservant le contrôle humain sur les décisions structurantes.

Les ressources sont indépendantes des projets, réutilisables entre différentes technologies et sélectionnables selon le contexte technique et les besoins du projet. Elles peuvent être exploitées par plusieurs environnements agentiques compatibles.


## Overview

Agentic Resources propose une collection structurée de composants réutilisables destinés à l'ingénierie logicielle assistée par IA et aux workflows agentiques.

Le dépôt comprend:

- **Agents** : rôles spécialisés avec des responsabilités, une autonomie et des limites d’intervention.
- **Skills** : compétences techniques ou méthodologiques réutilisables.
- **Prompts** : instructions système et modèles de prompts.
- **Workflows** : processus spécialisés et mécanismes d’orchestration.
- **Tools** : utilitaires exécutables.
- **MCP** : serveurs et configurations du Model Context Protocol.
- **Integrations** : connecteurs vers des plateformes externes.
- **Orchestration** : mécanismes de coordination, délégation et reprise.
- **Memory** : gestion du contexte, des décisions et de la persistance.
- **Templates** : structures réutilisables de projets et de code.
- **Schemas** : structures de données et contrats de validation.
- **Examples** : implémentations de référence.
- **Policies** : règles de sécurité, permissions et arbitrage humain.
- **Evaluations** : tests, benchmarks et contrôles de qualité.
- **Registry** : métadonnées permettant la découverte des ressources.
- **Conventions** : règles communes de conception et de développement.


## Cycle de vie d'un projet

Agentic Resources vise à accompagner l'ensemble du cycle de développement logiciel.

| Phase | Objectif | Livrables principaux |
|---|---|---|
| 1. Découverte | Comprendre l'idée et les objectifs | Vision et contexte initial |
| 2. Cadrage | Analyser les besoins et définir le périmètre | Exigences et périmètre validé |
| 3. Conception fonctionnelle | Définir les fonctionnalités attendues | Spécifications et critères d'acceptation |
| 4. Conception technique | Déterminer l'architecture et les technologies | Architecture et décisions techniques |
| 5. Planification | Organiser les travaux | Tâches, priorités et dépendances |
| 6. Initialisation | Préparer le projet et son environnement | Structure, configuration et dépendances |
| 7. Développement | Implémenter les fonctionnalités | Code source et tests associés |
| 8. Validation | Vérifier la qualité et la conformité | Résultats des tests et revues |
| 9. Documentation | Documenter le système | Documentation technique et utilisateur |
| 10. Livraison | Préparer et distribuer le logiciel | Version livrable et notes de version |
| 11. Exploitation et reprise | Reprendre ou maintenir le travail | État courant, décisions et tâches restantes |
| 12. Maintenance | Corriger et faire évoluer le produit | Correctifs, évolutions et historique |

Ces phases constituent un cadre de référence adaptable.

Elles ne doivent pas nécessairement être exécutées de manière strictement séquentielle.

Le workflow principal coordonne les workflows spécialisés sans dupliquer leurs responsabilités. Il délègue les procédures techniques aux agents, skills, conventions, policies et ressources adaptées au contexte du projet.

Les projets peuvent utiliser uniquement les phases pertinentes. Les livrables peuvent être ajustés selon leur taille, leurs contraintes et leur niveau de maturité.


## Responsabilités et autonomie

Le système repose sur une collaboration entre l'utilisateur, les agents IA
et les ressources agentiques.

### Responsabilités humaines

L'utilisateur conserve la responsabilité de :

- définir la vision et les objectifs du projet ;
- valider les exigences et le périmètre ;
- arbitrer les décisions structurantes ;
- autoriser les opérations sensibles ou irréversibles ;
- valider les livrables aux étapes appropriées ;
- décider de toute orientation non prévue ou non compatible avec les règles applicables.

### Responsabilités des agents IA

Les agents peuvent, dans les limites de leurs autorisations :

- analyser les besoins et le contexte ;
- identifier les informations manquantes ;
- proposer et comparer des solutions ;
- prendre les décisions techniques courantes ;
- sélectionner les ressources appropriées ;
- concevoir et développer les composants logiciels ;
- exécuter les tests et contrôles ;
- documenter les décisions et les résultats ;
- préparer les livraisons ;
- signaler les erreurs, ambiguïtés, contradictions et blocages ;
- suspendre une opération lorsque les règles de sécurité ou de qualité l'exigent.

### Niveaux de décision

Les décisions sont distinguées selon leur nature :

- **Imposées** : décisions déjà validées par l'utilisateur ou obligatoires
  dans les conventions et policies applicables ;
- **Autonomes** : décisions courantes, réversibles et conformes aux règles
  applicables ;
- **Soumises à confirmation** : décisions présentant plusieurs alternatives
  significatives ou des conséquences nécessitant une validation ;
- **Soumises à arbitrage obligatoire** : décisions structurantes,
  contradictoires ou présentant des risques importants ;
- **Interdites** : opérations dépassant les permissions disponibles,
  violant une politique obligatoire ou nécessitant une autorisation
  spécifique absente.

Les agents doivent limiter les sollicitations humaines aux situations
nécessitant réellement une intervention.

Les décisions importantes doivent être documentées et traçables, avec
leur contexte, leurs options, leur justification, leur état de validation
et les ressources ayant contribué à leur prise.


## Contexte et continuité des projets

Agentic Resources contient les ressources communes nécessaires au travail des agents IA.

Chaque projet conserve ses propres informations :

- Vision et objectifs.
- Exigences fonctionnelles.
- Architecture et technologies.
- Conventions spécifiques.
- Décisions validées.
- Tâches et état d'avancement.
- Contraintes et critères de réussite.
- Versions et livrables.
- Informations sensibles, conservées dans des systèmes appropriés.

Les contrats définissant la structure de ces informations peuvent être partagés dans `schemas/`.
Les mécanismes généraux de continuité peuvent être définis dans `memory/` et `orchestration/`.

### Reprise du travail

Le système doit permettre de reprendre une session interrompue sans reconstruire manuellement l'ensemble du contexte.

Les agents doivent pouvoir identifier :

1. L'état actuel du projet.
2. Les décisions déjà validées.
3. Les tâches terminées.
4. Les opérations en cours.
5. Les blocages éventuels.
6. La prochaine étape à réaliser.

Une opération déjà accomplie ne doit pas être rejouée inutilement.

La reprise doit distinguer :

- les informations permanentes ;
- les informations temporaires ;
- les hypothèses ;
- les faits vérifiés ;
- les décisions en attente ;
- les opérations effectivement terminées.

Les informations persistantes propres au projet restent sous la responsabilité de celui-ci.

Les mécanismes de mémoire de `agentic-resources` fournissent les stratégies et formats réutilisables,
sans contenir les données réelles des projets.


## Structure du dépôt

    agentic-resources/
    ├── agents/
    ├── conventions/
    ├── evaluations/
    ├── examples/
    ├── integrations/
    ├── mcp/
    ├── memory/
    ├── orchestration/
    ├── policies/
    ├── prompts/
    ├── registry/
    ├── schemas/
    ├── skills/
    ├── templates/
    ├── tools/
    └── workflows/


## Technologies prises en charge

Les ressources peuvent cibler différentes technologies, notamment :

- Symfony / PHP
- Angular / TypeScript
- Node.js
- Go
- SQL et systèmes de bases de données
- Docker et environnements DevOps

Les ressources spécifiques à une technologie coexistent avec des composants génériques et indépendants des technologies.

## Découverte des ressources

Les ressources sont conçues pour être découvertes grâce à des métadonnées structurées.

Un agent IA ou un système d'orchestration peut :

1. Identifier les technologies utilisées par le projet.
2. Analyser la tâche demandée.
3. Rechercher les ressources compatibles.
4. Sélectionner les agents, skills, templates et exemples pertinents.
5. Charger les ressources sélectionnées.
6. Exécuter la tâche en respectant les conventions du projet.

La découverte et l'exécution des ressources dépendent des capacités de l'environnement IA connecté.

## Principes de conception

- **Modularité** : Chaque ressource doit pouvoir être maintenue indépendamment.
- **Réutilisabilité** : Les ressources doivent pouvoir être exploitées dans plusieurs projets.
- **Extensibilité** : De nouvelles technologies et fonctionnalités peuvent être ajoutées.
- **Découvrabilité** : Les ressources doivent disposer de métadonnées descriptives.
- **Interopérabilité** : Éviter les dépendances inutiles envers un fournisseur d'IA particulier.
- **Gestion des versions** : Suivre les modifications et les évolutions avec Git.
- **Sécurité** : Appliquer des permissions explicites et des limites opérationnelles.

### Chargement et validation

Le registre constitue le point d'entrée de la découverte des ressources.

Il permet de référencer leurs identifiants, capacités, technologies, dépendances, chemins et états de disponibilité.

La sélection doit tenir compte :

- De la nature de la tâche.
- Du contexte du projet.
- Des technologies utilisées.
- Des conventions et policies applicables.
- Des dépendances entre ressources.
- Du statut et de la maturité des ressources.

Le registre distingue notamment :

- **Le statut** : `draft`, `active`, `deprecated`.
- **La maturité** : `experimental`, `validated`, `stable`.
- **La disponibilité** : possibilité réelle de charger et d'utiliser la ressource dans l'environnement courant.

La découverte ne garantit pas l'exécution.

Un mécanisme de chargement compatible avec l'environnement IA doit permettre d'accéder effectivement aux ressources sélectionnées.

Les incohérences peuvent être vérifiées par l'environnement agentique
consommateur ou par les moyens de validation dont il dispose. Le registre
ne garantit pas à lui seul que les ressources ont été chargées ou validées.

Les environnements doivent distinguer :

- le contexte stable du projet ;
- les décisions validées ;
- l'état d'exécution ;
- les tâches terminées ;
- les opérations en cours ;
- les prochaines actions ;
- les informations temporaires ;
- les informations sensibles.

Le contexte réel appartient au projet. Les schémas, workflows,
mécanismes de mémoire et règles de reprise restent dans
`agentic-resources`.


## Exemple d'utilisation

Un utilisateur souhaite créer une application web permettant de consulter un catalogue de missions spatiales.

### 1. Expression du besoin

L'utilisateur présente son idée et ses objectifs.

Un agent d'analyse mène un entretien de cadrage pour identifier les fonctionnalités, utilisateurs, contraintes et priorités.

### 2. Conception

Les agents spécialisés proposent une architecture et les technologies adaptées.

Les décisions structurantes sont soumises à validation humaine.

### 3. Sélection des ressources

Le système consulte le registre et sélectionne les ressources nécessaires :

- Agents d'architecture et de développement.
- Skills correspondant aux technologies.
- Conventions de développement.
- Templates de projet.
- Workflows de développement et de validation.
- Policies de sécurité et de qualité.

### 4. Initialisation et développement

Les agents préparent le projet, configurent son environnement et développent les fonctionnalités validées.

Ils appliquent les conventions communes et les éventuelles règles spécifiques au projet.

### 5. Vérification

Les tests, revues et évaluations permettent de vérifier la conformité des résultats.

Les anomalies sont corrigées ou signalées selon leur gravité.

### 6. Livraison

Après les validations nécessaires, les agents préparent la version livrable et sa documentation.

Les opérations de publication ou de déploiement sont réalisées uniquement lorsque l'environnement dispose des permissions appropriées.

### 7. Continuité

Les décisions, tâches et résultats sont conservés dans le contexte du projet.

Une session ultérieure peut reprendre le travail à partir de son dernier état valide.

Cet exemple décrit le fonctionnement cible. Sa réalisation dépend des agents, ressources, mécanismes de chargement et outils effectivement disponibles.


## État du projet

Agentic Resources est en cours de construction.

Le dépôt constitue actuellement une bibliothèque évolutive de ressources agentiques.

Son objectif à terme est de permettre leur découverte, leur sélection, leur chargement, leur validation et leur utilisation coordonnée dans des processus complets d'ingénierie logicielle.

Les fonctionnalités suivantes seront consolidées progressivement :

- Catalogue central des ressources.
- Contrats de contexte et de décision.
- Workflows couvrant le cycle de vie logiciel.
- Mécanismes de chargement des ressources.
- Collaboration et arbitrage humain.
- Gestion de la mémoire et reprise des sessions.
- Validation automatisée des ressources.
- Évaluations de bout en bout.

La présence d'une ressource dans le dépôt ne garantit pas qu'elle soit immédiatement exploitable par tous les environnements IA.

Les contrats suivants sont désormais requis pour faire fonctionner le système de bout en bout :

- le contrat du contexte projet ;
- le contrat des décisions ;
- le contrat du checkpoint ;
- le chargement des ressources ;
- la reprise d'un workflow ;
- la validation automatique des registres.