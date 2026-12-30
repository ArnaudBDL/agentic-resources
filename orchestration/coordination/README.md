# Orchestration : coordination de plusieurs agents

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment faire travailler plusieurs agents sur un même projet sans collisions :
périmètres exclusifs, ordre explicite, points de synchronisation et arbitrage humain
quand les propositions divergent.

## Principes
- Chaque agent a un périmètre exclusif ; deux agents ne modifient jamais les mêmes fichiers en parallèle.
- L'ordre des travaux et leurs dépendances sont écrits avant de commencer.
- La coordination sert le projet, pas l'inverse : si un seul agent suffit, ne pas en ajouter.
- L'humain arbitre les divergences ; aucun agent ne tranche un conflit métier seul.

## Préparation
- Découper l'objectif en lots indépendants, chacun avec critères d'acceptation.
- Attribuer chaque lot à un agent et lister les fichiers/dossiers de son périmètre.
- Identifier les zones partagées (configuration, contrats, documentation) et leur propriétaire unique.
- Fixer les points de synchronisation : quand, sous quel format, qui consolide.

## Déroulement
- 1. Chaque agent travaille sur sa branche, dans son périmètre, commits Conventional Commits.
- 2. Aux points de synchronisation : rapports courts (fait, vérifié, bloqué, décisions en attente).
- 3. Consolidation par un agent désigné ou l'humain : fusion vers dev lot par lot, tests relancés à chaque fusion.
- 4. Tout conflit de fusion ou de conception remonte à l'humain avec les options, pas de résolution silencieuse.
- 5. main ne reçoit que du vérifié, sur feu vert humain.

## Communication
- Le suivi vit dans GitHub (tâches) et .ai/ (contexte) ; pas de canal parallèle invisible.
- Un rapport dit ce qui n'est pas vérifié ; l'absence de mention ne vaut pas validation.
- Les décisions prises en coordination se tracent en MADR si elles engagent l'architecture.

## Limites
- La coordination a un coût : au-delà de quelques agents, le découpage doit être revu.
- Draft : commencer par deux agents sur des lots disjoints avant d'étendre.

## Exemple générique
- Deux agents : l'un sur l'API, l'autre sur le front, contrats figés avant de commencer.
- Point de synchronisation : rapports courts, écarts de contrat remontés à l'humain.
- Consolidation lot par lot vers dev, tests relancés à chaque fusion.
- Le contrat partagé a un propriétaire unique pendant toute l'opération.

## Erreurs fréquentes
- Appliquer ce cadre mécaniquement sans l'adapter au risque et à la taille du projet.
- Sauter la vérification parce que le premier essai semblait bon.
- Laisser les écarts non tracés : ils se répètent au projet suivant.
- Promouvoir hors draft sans essai réel ni décision humaine.

## Promotion hors draft
- Éprouver sur un premier usage réel et consigner les écarts.
- Corriger ce document avant de le généraliser.
- Promotion sur décision humaine, statut mis à jour dans le registry.

## Mise en place dans un projet créé
- Copier les gabarits fournis dans le projet (`.ai/` pour le travail d'agent, `docs/` pour la documentation légère).
- Adapter les placeholders au projet pendant l'interview de cadrage ; ne rien laisser en `<...>` sans le signaler.
- Brancher le suivi dans GitHub : une tâche par lot, critères d'acceptation écrits.
- Respecter la racine imposée (.git/.ai/apps/docker/docs) et l'architecture du starter retenu.
- Versions des outils en placeholder `<version>` jusqu'à l'interview, puis épinglées dans les manifestes.
- Feu vert humain avant tout push, déploiement ou publication qui découle de ce cadre.

## Vérification
- Relire le résultat produit avec les critères écrits avant de commencer.
- Lancer les tests et le build du projet créé ; consigner ce qui n'a pas pu être vérifié.
- Vérifier qu'aucun secret ni donnée réelle n'a été introduit dans le dépôt.
- Mettre à jour `docs/commands.md` si une commande du quotidien a changé.
- Noter les écarts par rapport à ce cadre et leur motif, dans `.ai/` ou en MADR si l'architecture est touchée.
- Faire relire par l'humain tout point qui engage la sécurité, les données ou la publication.
