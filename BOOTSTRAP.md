# Initialisation des ressources agentiques

## Objectif

Ce document définit le processus permettant d'initialiser
l'environnement agentique d'un projet à partir du dépôt
`ArnaudBDL/agentic-resources`.

`agentic-resources` est une bibliothèque centralisée de ressources
agentiques réutilisables.

Il ne constitue ni une application ni un projet à initialiser.

Les ressources sont sélectionnées selon les besoins du projet cible,
puis installées dans les emplacements attendus par l'assistant IA utilisé.

## Principes fondamentaux

Le processus d'initialisation doit respecter les principes suivants :

1. `agentic-resources` constitue la source de référence.
2. Les ressources originales ne doivent jamais être modifiées.
3. Chaque projet reçoit uniquement les ressources nécessaires.
4. Les ressources installées peuvent être adaptées au contexte du projet.
5. Les personnalisations locales doivent être préservées.
6. L'installation est réalisée par l'assistant IA.
7. Aucun programme d'installation spécifique n'est nécessaire.
8. Le mécanisme doit rester indépendant de l'assistant IA utilisé.

## Organisation des ressources

Les ressources sont organisées par responsabilité :

- `agents/` : agents spécialisés et réutilisables.
- `skills/` : capacités et procédures réutilisables.
- `conventions/` : règles et standards de développement.
- `workflows/` : processus de travail.
- `templates/` : modèles de projets et de fichiers.
- `policies/` : règles de gouvernance des agents, dont la
  validation humaine (`policies/human-in-the-loop.md`).
- `schemas/` : schémas des données échangées entre ressources.
- `registry/` : catalogue de découverte des ressources
  (`registry/index.yaml` puis un catalogue par famille) ; c'est
  par lui que la sélection trouve les ressources et leurs
  dépendances.
- `examples/`, `evaluations/`, `integrations/`, `mcp/`,
  `memory/`, `orchestration/`, `prompts/`, `tools/` : familles
  du plan, remplies au fil des besoins.

Le dépôt contient également :

- `AGENTS.md` : instructions générales destinées aux agents IA.
- `BOOTSTRAP.md` : documentation du processus d'initialisation.

## Répartition des rôles d'initialisation

Quatre ressources se partagent l'initialisation, sans se recouvrir :

1. `BOOTSTRAP.md` (ce document) : le processus de référence et
   l'arbitrage entre les autres ressources.
2. `agents/development/resource-bootstrap.md` : l'agent qui
   installe les ressources agentiques dans un projet existant ou
   nouveau, à partir du registry.
3. `skills/resource-installer/SKILL.md` : la procédure
   d'installation que cet agent exécute (copie, adaptation au
   format de l'assistant, vérification, suivi).
4. `agents/development/project-initializer.md` : l'agent qui
   initialise le projet logiciel lui-même (structure, stack,
   configuration), une fois les ressources agentiques en place
   ou en s'appuyant sur elles.

En cas de recouvrement, ce document fait foi pour le processus,
le registry fait foi pour la découverte des ressources, et la
policy `policies/human-in-the-loop.md` fait foi pour les
validations humaines.

## Point d'entrée interview / ordre de lecture

Quand le développeur demande à son assistant, dans son éditeur
(par exemple le chat de VS Code / Copilot), d'initialiser ou de
cadrer un projet — « initialise ce projet », « cadre ce projet » —
l'assistant n'a pas à indexer toute la bibliothèque. Il lit, dans
cet ordre, et seulement cela d'abord :

1. `BOOTSTRAP.md` (ce document) : le processus et les rôles.
2. `registry/index.yaml` : le catalogue des familles de
   ressources ; les catalogues par famille ne sont ouverts qu'au
   moment de sélectionner.
3. Le workflow de cadrage
   (`workflows/development/project-framing.md`) : les phases et
   les gates, dont la Definition of Ready.
4. `agents/development/project-interview.md` : l'agent qui conduit
   l'interview d'initialisation.

Cet agent conduit d'abord l'interview de cadrage multi-points de
vue (skill `framing-interview`), puis l'interview technique
conditionnelle de `project-initializer`, écrit le contexte du
projet au fur et à mesure (`00-META/context/`, gabarits
`templates/projects/_shared/context/`) et le profil technique
`00-META/context/stack.yml`, conforme au schéma
`schemas/projects/project-profile.schema.json`. Le profil est le
contrat machine du projet : s'il existe déjà, l'interview n'est
pas relancée et le projet est complété sans réinterview.

Aucune génération de code avant la Definition of Ready du
cadrage. Une fois celle-ci atteinte, l'agent d'interview passe la
main à `resource-bootstrap` / `resource-installer` pour
l'installation des ressources, puis à `project-initializer` pour
l'initialisation technique, selon la convention de workspace
`conventions/architecture/general/project-workspace-layout.md`
(sections numérotées, défaut maison adaptable, tout conditionnel)
et la policy `policies/non-destructive-generation.md` (jamais
d'écrasement, rapport créés/préservés).

Les formats natifs de l'assistant (pour Copilot :
`.github/agents/*.agent.md`, `.github/skills/*/SKILL.md`,
`.github/prompts/*.prompt.md`, `.github/muse-instructions.md`)
sont générés par l'installation à partir des ressources
canoniques neutres de la bibliothèque, selon la règle déjà posée
par ce document : format natif de l'assistant d'abord, `.ai/`
ensuite, `AGENTS.md` point d'entrée commun. L'indépendance
d'assistant et le `.gitignore` de référence restent inchangés.

## Ressources d'initialisation

### Agent d'initialisation

Emplacement :

`agents/development/project-initializer.md`

Cet agent est responsable de :

1. Analyser le projet cible.
2. Identifier les technologies utilisées.
3. Comprendre son architecture.
4. Interroger le développeur lorsque nécessaire.
5. Identifier les conventions applicables.
6. Déterminer les ressources agentiques nécessaires.
7. Préparer leur installation.

L'agent doit privilégier l'analyse autonome du projet.

Il ne doit poser des questions que lorsque les informations
disponibles ne permettent pas de prendre une décision fiable.

### Skill d'installation

Emplacement :

`skills/resource-installer/SKILL.md`

Ce skill définit la procédure permettant à l'assistant IA de :

1. Localiser les ressources sélectionnées.
2. Lire leurs instructions et leurs dépendances.
3. Identifier les emplacements d'installation.
4. Copier les ressources dans le projet cible.
5. Adapter les fichiers aux exigences de l'assistant utilisé.
6. Vérifier la cohérence des ressources installées.
7. Enregistrer les informations nécessaires à leur suivi.

Le skill décrit une procédure à suivre.

Il ne dépend d'aucun programme d'installation spécifique.

## Processus d'initialisation

### 1. Découverte du projet

L'assistant IA examine le projet cible.

Il doit notamment identifier :

- Le type de projet.
- Les langages de programmation.
- Les frameworks et bibliothèques.
- L'architecture existante.
- Les outils de développement.
- Les systèmes de stockage.
- Les conventions déjà présentes.
- Les mécanismes de test et de validation.

Pour un nouveau projet, il détermine ces informations
à partir des exigences exprimées par le développeur.

### 2. Interview du développeur

L'assistant interroge le développeur lorsque certaines
informations restent indéterminées.

Les questions doivent :

- Être pertinentes pour le projet.
- Tenir compte des informations déjà disponibles.
- Éviter les répétitions.
- Permettre de résoudre les choix architecturaux importants.
- Être posées progressivement.

L'assistant ne doit pas imposer arbitrairement
une technologie ou une architecture.

### 3. Sélection des ressources

À partir des informations recueillies, l'assistant sélectionne :

- Les agents nécessaires.
- Les skills applicables.
- Les conventions pertinentes.
- Les workflows adaptés.
- Les templates correspondant au projet.

Seules les ressources réellement utiles doivent être retenues.

L'assistant doit vérifier les éventuelles dépendances
entre les ressources sélectionnées.

### 4. Installation des ressources

L'installation est réalisée conformément aux instructions
du skill `resource-installer`.

Les ressources doivent être copiées dans les emplacements
reconnus par l'environnement agentique du projet.

Pour GitHub Copilot :

Agents :

`.github/agents/`

Skills :

`.github/skills/`

Instructions générales :

`.github/copilot-instructions.md`

Les agents doivent utiliser le format :

`<nom-agent>.agent.md`

Les skills doivent conserver leur structure,
notamment leur fichier `SKILL.md`.

Les workflows, policies et schémas sélectionnés s'installent
dans le projet cible sous `.ai/workflows/`, `.ai/policies/` et
`.ai/schemas/`, sauf emplacement imposé par l'assistant utilisé ;
ils sont référencés depuis les instructions générales du projet
(`AGENTS.md` ou équivalent) plutôt que copiés dans les formats
propres à un assistant. Priorité des cibles : le format natif de
l'assistant utilisé d'abord, `.ai/` ensuite comme emplacement
neutre, `AGENTS.md` comme point d'entrée commun.

Pour les autres assistants IA, les emplacements
et formats doivent être adaptés à leurs exigences.

### 5. Adaptation au projet

Les ressources installées peuvent être adaptées
aux caractéristiques du projet cible.

Ces adaptations peuvent concerner :

- Les technologies utilisées.
- L'architecture applicative.
- Les conventions de développement.
- Les outils disponibles.
- Les contraintes du projet.
- Les procédures de validation.

Les ressources originales du dépôt central
ne doivent jamais être modifiées.

Les adaptations doivent rester dans le projet cible.

### 6. Validation

Après l'installation, l'assistant doit :

1. Vérifier la présence des fichiers attendus.
2. Vérifier leur structure et leur format.
3. Contrôler les références entre ressources.
4. Détecter les éventuels conflits.
5. Vérifier la compatibilité avec l'assistant IA utilisé.
6. Présenter un compte rendu de l'installation.

L'assistant ne doit pas déclarer une installation réussie
si certaines opérations n'ont pas été effectuées.

## Synchronisation des ressources

Les ressources installées doivent pouvoir être mises à jour
à partir du dépôt central.

Le processus de synchronisation doit :

1. Identifier les ressources précédemment installées.
2. Comparer les versions locales avec les ressources centrales.
3. Détecter les modifications propres au projet.
4. Préserver les personnalisations locales.
5. Mettre à jour les ressources sans conflit.
6. Demander une décision en cas de conflit.
7. Actualiser les informations de suivi.

Pour GitHub Copilot, le suivi peut être enregistré dans :

`.github/agentic-resources.lock.json`

Ce fichier peut contenir :

- L'origine des ressources.
- Leur emplacement d'installation.
- Leur version de référence.
- Leur empreinte SHA-256.

Aucune synchronisation ne doit écraser
automatiquement les personnalisations locales.

## Indépendance des assistants IA

Le dépôt `agentic-resources` doit rester indépendant
des outils qui utilisent ses ressources.

Les agents, skills, conventions et workflows
sont définis de manière générique.

Le processus d'installation est responsable
de leur adaptation aux formats attendus.

Les environnements concernés peuvent notamment être :

- GitHub Copilot
- Claude Code
- Cursor
- D'autres assistants compatibles

Les particularités de chaque environnement
ne doivent pas être imposées à l'ensemble du dépôt.

## Utilisation

Le développeur demande à son assistant IA :

> Initialise ce projet à partir de mon dépôt
> `ArnaudBDL/agentic-resources`.
>
> Analyse le projet et ses technologies.
>
> Interroge-moi lorsque des décisions sont nécessaires.
>
> Sélectionne les ressources adaptées.
>
> Installe les agents, skills et conventions nécessaires.
>
> Vérifie leur installation.

L'assistant doit disposer d'un accès au dépôt central
et des autorisations nécessaires sur le projet cible.

## Résultat attendu

À l'issue du processus :

- Le projet possède les ressources agentiques adaptées à ses besoins.
- Les ressources sont installées dans les emplacements appropriés.
- Les instructions tiennent compte du contexte du projet.
- Les ressources installées peuvent fonctionner indépendamment du dépôt central.
- Les futures mises à jour peuvent être effectuées de manière contrôlée.

Le dépôt `agentic-resources` reste la source de référence
pour l'ensemble des ressources réutilisables.

## .gitignore de référence

Chaque projet intègre le `.gitignore` de référence de la
bibliothèque (`templates/code/gitignore/.gitignore`) à sa
racine, dès l'initialisation et avant le premier commit, selon
la convention `conventions/general/gitignore.md`. L'installation
des ressources agentiques vérifie sa présence.
