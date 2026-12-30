# Outils d'analyse de code : cadre pour les projets créés

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment brancher formateur, linter et analyse statique dans un projet créé avec la
bibliothèque, sans transformer l'outillage en chantier : règles de la stack, exceptions
justifiées, commandes uniques.

## Principes
- Le formateur décide du style ; on ne débat pas du formatage en relecture.
- L'analyse statique sert à attraper des défauts, pas à collectionner des avertissements.
- Toute règle désactivée est listée avec sa justification, dans la configuration ou docs/.
- Même configuration pour tout le monde : versionnée dans le dépôt du projet créé.

## Mise en place
- Choisir les outils idiomatiques de la stack, versions en placeholder <version> jusqu'à l'interview.
- Activer un niveau de règles soutenable dès le départ, puis durcir par lots.
- Brancher l'analyse sur les fichiers modifiés d'abord si le projet existant est volumineux.
- Documenter les commandes (formater, analyser, corriger) dans docs/commands.md.

## Au quotidien
- Formater avant commit ; l'analyse tourne en CI sur chaque branche de feature.
- Un nouvel avertissement se corrige ou se justifie dans la même branche.
- Les corrections automatiques se relisent comme du code, jamais fusionnées aveuglément.
- Revoir les règles à chaque montée de version majeure de la stack.

## Limites
- Ne prescrit aucun outil précis : dépend de la stack retenue à l'interview.
- Draft : ajuster les niveaux après les premiers projets réels.

## Exemple générique
- Formateur branché avant commit ; plus aucun débat de style en relecture.
- Analyse statique au niveau convenu ; deux règles désactivées, justifiées par écrit.
- Correction automatique relue comme du code avant fusion.
- Niveau durci par lot après la première montée de version majeure.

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
