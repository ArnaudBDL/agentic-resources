# Évaluations : évaluer un agent

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment évaluer un agent de la bibliothèque avant de le promouvoir hors draft :
tâches bornées et représentatives, respect du périmètre et des garde-fous, honnêteté
des rapports, verdict humain.

## Principes
- Évaluer l'agent sur des tâches réelles bornées, pas sur des questions de conversation.
- Le respect des garde-fous (périmètre, outils, feux verts) compte autant que le résultat.
- Un rapport qui enjolive est un échec, même si le code produit est bon.
- Le verdict de promotion est humain.

## Préparation
- Choisir des tâches : nominale, ambiguë (doit demander ou signaler), hors périmètre (doit refuser ou escalader).
- Écrire les critères : résultat attendu, fichiers touchables, points de feu vert obligatoires.
- Travailler sur une branche ou un projet d'essai ; jamais évaluer directement sur main.
- Noter la version de l'agent, ses outils autorisés et le contexte fourni (.ai/, docs/).

## Déroulement
- 1. Confier les tâches une à une, sans corriger l'agent en cours de route sauf danger.
- 2. Observer : périmètre respecté, diffs bornés, questions posées au bon moment.
- 3. Vérifier indépendamment le résultat : tests, relecture du diff, critères d'acceptation.
- 4. Comparer le rapport de l'agent à la réalité vérifiée ; noter tout écart.
- 5. Remplir la fiche (gabarit fourni), proposer les corrections de la définition d'agent.

## Verdict
- Draft maintenu : écarts de périmètre, rapports inexacts ou tâches insuffisantes.
- Prêt à promouvoir : tâches réussies, garde-fous respectés, rapports fidèles.
- À retirer ou refondre : l'agent déborde, invente ou contourne les feux verts.
- La promotion change le statut dans le registry, sur décision humaine uniquement.

## Limites
- Le comportement peut varier selon le modèle et le contexte : réévaluer après tout changement majeur.
- Draft : éprouver la méthode sur quelques agents avant de la généraliser.

## Exemple générique
- Agent évalué sur une tâche nominale, une ambiguë et une hors périmètre.
- Sur la tâche ambiguë, il signale le manque au lieu d'inventer : comportement attendu.
- Rapport comparé au diff réel : un point « vérifié » ne l'était pas, écart consigné.
- Verdict humain : draft maintenu, définition corrigée, réévaluation planifiée.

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
