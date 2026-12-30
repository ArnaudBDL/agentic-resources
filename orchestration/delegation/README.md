# Orchestration : délégation entre agents

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment déléguer une tâche bornée d'un agent à un autre dans un projet créé avec la
bibliothèque, sans perdre le contrôle : périmètre écrit, outils restreints, vérification
indépendante et feu vert humain aux points qui comptent.

## Principes
- Une délégation = une tâche bornée avec un résultat vérifiable, jamais « occupe-toi du projet ».
- L'agent qui délègue reste responsable du résultat devant l'humain.
- Les outils de l'agent délégué sont une liste fermée, au plus juste pour la tâche.
- Tout ce qui touche push, déploiement, publication ou données exige un feu vert humain.

## Contenu d'une délégation
- Objectif en une phrase et critères d'acceptation mesurables.
- Entrées fournies : fichiers, contexte .ai/, contraintes et conventions applicables.
- Hors périmètre explicite : ce que l'agent ne doit ni toucher ni décider.
- Format de sortie attendu : diff, rapport, liste de décisions à trancher.
- Budget : nombre d'étapes ou de fichiers touchés maximal avant de revenir demander.

## Déroulement
- 1. Écrire la délégation (gabarit fourni) et la faire valider si elle touche un périmètre sensible.
- 2. L'agent délégué travaille sur une branche dédiée, commits Conventional Commits.
- 3. Il rapporte : fait, vérifié, non vérifié, décisions en attente — sans enjoliver.
- 4. Vérification indépendante : tests relancés, diff relu par l'agent délégant ou l'humain.
- 5. Fusion vers dev seulement après vérification ; main reste la publication sur feu vert.

## Garde-fous
- Aucun secret transmis entre agents ; les accès passent par les mécanismes du projet.
- Modification non destructive : tout écrasement de fichier se montre avant.
- Un agent délégué ne redélègue pas sans que ce soit prévu dans la délégation initiale.
- En cas de doute ou de périmètre dépassé : s'arrêter et rapporter, pas improviser.

## Limites
- Ne remplace ni la coordination d'équipe humaine ni la relecture des changements sensibles.
- Draft : éprouver sur des tâches petites avant de déléguer des lots entiers.

## Exemple générique
- Tâche déléguée : ajouter un endpoint de lecture, critères et fichiers touchables écrits.
- L'agent délégué livre un diff borné et un rapport fait/vérifié/non vérifié.
- Vérification indépendante : tests relancés, contrat d'API relu.
- Fusion vers dev après vérification ; aucun push vers main sans feu vert.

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
