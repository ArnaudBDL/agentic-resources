# Agentic Resources

**Agentic Resources** est un référentiel centralisé, versionné et réutilisable de ressources destinées à l'ingénierie logicielle assistée par intelligence artificielle.

Son objectif est de permettre à des agents IA de **concevoir, développer, tester, documenter, livrer et maintenir des applications**, en appliquant les méthodes, conventions, politiques et compétences préalablement définies.

Le système couvre l'ensemble du cycle de vie logiciel, depuis l'expression du besoin jusqu'à la livraison et la maintenance, tout en préservant le contrôle humain sur les décisions structurantes.

Les ressources sont indépendantes des projets, réutilisables entre différentes technologies et sélectionnables selon le contexte technique et les besoins du projet. Elles peuvent être exploitées par plusieurs environnements agentiques compatibles.

## Par où commencer

- **Créer ou reprendre un projet** : [`BOOTSTRAP.md`](BOOTSTRAP.md) donne l'ordre de lecture et le déroulement de l'initialisation — projet vierge (interview de cadrage limitée aux points non tranchés par le brief et les défauts maison, plan présenté brièvement puis exécution enchaînée : installation, génération non destructive, développement, tests) ou projet existant (recadrage, consolidation).
- **Travailler dans ce dépôt** : [`AGENTS.md`](AGENTS.md) donne la carte des familles et les règles de contribution.
- **Découvrir les ressources** : [`registry/index.yaml`](registry/index.yaml), puis un catalogue par famille. Une ressource qui n'y est pas n'est pas sélectionnable.

Depuis un projet vide dans VS Code, le déclencheur est l'agent `project-init` installé au niveau utilisateur, qui pointe vers le clone local de cette bibliothèque (gabarits dans `templates/copilot/`, procédure dans `BOOTSTRAP.md`).

## Aperçu

Agentic Resources propose une collection structurée de composants réutilisables destinés à l'ingénierie logicielle assistée par IA et aux workflows agentiques.

Le dépôt comprend :

- **Agents** : rôles spécialisés avec des responsabilités, une autonomie et des limites d'intervention.
- **Skills** : compétences techniques ou méthodologiques réutilisables.
- **Workflows** : processus spécialisés et mécanismes d'orchestration.
- **Templates** : structures réutilisables de projets et de code.
- **Schemas** : structures de données et contrats de validation.
- **Policies** : règles de sécurité, permissions et arbitrage humain.
- **Registry** : métadonnées permettant la découverte des ressources.
- **Conventions** : règles communes de conception et de développement.

Seules les familles contenant au moins une ressource sont annoncées ici et dans le registry ; les autres rejoindront le catalogue quand elles seront remplies.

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

Ces phases constituent un cadre de référence adaptable. Elles ne doivent pas nécessairement être exécutées de manière strictement séquentielle. Les projets peuvent utiliser uniquement les phases pertinentes, et les livrables peuvent être ajustés selon leur taille, leurs contraintes et leur niveau de maturité.

Le cadrage et l'initialisation sont décrits dans [`BOOTSTRAP.md`](BOOTSTRAP.md) et `workflows/development/project-framing.md`.

## Responsabilités et autonomie

Le système repose sur une collaboration entre l'utilisateur, les agents IA et les ressources agentiques.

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

- **Imposées** : décisions déjà validées par l'utilisateur ou obligatoires dans les conventions et policies applicables ;
- **Autonomes** : décisions courantes, réversibles et conformes aux règles applicables ;
- **Soumises à confirmation** : décisions présentant plusieurs alternatives significatives ou des conséquences nécessitant une validation ;
- **Soumises à arbitrage obligatoire** : décisions structurantes, contradictoires ou présentant des risques importants ;
- **Interdites** : opérations dépassant les permissions disponibles, violant une politique obligatoire ou nécessitant une autorisation spécifique absente.

Les agents doivent limiter les sollicitations humaines aux situations nécessitant réellement une intervention. Les règles applicables sont dans `policies/`, notamment `policies/human-in-the-loop.md`.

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

La carte détaillée des familles est dans [`AGENTS.md`](AGENTS.md).

## Technologies prises en charge

Les ressources peuvent cibler différentes technologies, notamment :

- Symfony / PHP, y compris PHP sans framework
- Angular / TypeScript
- Node.js / Express
- WordPress
- Go
- SQL et systèmes de bases de données
- Docker et environnements DevOps

Les ressources spécifiques à une technologie coexistent avec des composants génériques et indépendants des technologies. D'autres stacks sont prévues dans l'arborescence et seront remplies progressivement.

## Découverte des ressources

Les ressources sont conçues pour être découvertes grâce à des métadonnées structurées. Le registre constitue le point d'entrée : il référence identifiants, capacités, technologies, dépendances, chemins et états de disponibilité.

Le registre distingue notamment :

- **Le statut** : `draft`, `active`, `deprecated`.
- **La maturité** : `experimental`, `validated`, `stable`.
- **La disponibilité** : possibilité réelle de charger et d'utiliser la ressource dans l'environnement courant.

La sélection tient compte de la tâche, du contexte du projet, des technologies, des conventions et policies applicables, des dépendances et de la maturité. La découverte ne garantit pas l'exécution : un mécanisme de chargement compatible avec l'environnement IA doit permettre d'accéder effectivement aux ressources sélectionnées. Pour Copilot dans VS Code, voir `conventions/general/copilot-projection.md` et `templates/copilot/`.

## Principes de conception

- **Modularité** : chaque ressource doit pouvoir être maintenue indépendamment.
- **Réutilisabilité** : les ressources doivent pouvoir être exploitées dans plusieurs projets.
- **Extensibilité** : de nouvelles technologies et fonctionnalités peuvent être ajoutées.
- **Découvrabilité** : les ressources doivent disposer de métadonnées descriptives.
- **Interopérabilité** : éviter les dépendances inutiles envers un fournisseur d'IA particulier.
- **Gestion des versions** : suivre les modifications et les évolutions avec Git.
- **Sécurité** : appliquer des permissions explicites et des limites opérationnelles.

## Contexte et continuité des projets

Agentic Resources contient les ressources communes nécessaires au travail des agents IA. Chaque projet conserve ses propres informations : vision, exigences, architecture, décisions validées, tâches, contraintes, versions et informations sensibles conservées dans des systèmes appropriés.

Le système doit permettre de reprendre une session interrompue sans reconstruire manuellement l'ensemble du contexte : état actuel, décisions validées, tâches terminées, opérations en cours, blocages et prochaine étape. Une opération déjà accomplie ne doit pas être rejouée inutilement.

Les mécanismes de mémoire de `agentic-resources` fournissent les stratégies et formats réutilisables, sans contenir les données réelles des projets.

## État du projet

Agentic Resources est en cours de construction. Le dépôt constitue actuellement une bibliothèque évolutive de ressources agentiques, dont les ressources sont en statut `draft` et maturité `experimental` tant qu'elles n'ont pas été validées en usage réel.

Son objectif à terme est de permettre leur découverte, leur sélection, leur chargement, leur validation et leur utilisation coordonnée dans des processus complets d'ingénierie logicielle.

La présence d'une ressource dans le dépôt ne garantit pas qu'elle soit immédiatement exploitable par tous les environnements IA.
