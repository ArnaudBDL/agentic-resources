# Outils de test : cadre pour les projets créés

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment choisir et organiser les outils de test d'un projet créé avec la bibliothèque :
pyramide sobre, commande unique, déterminisme, et couverture des règles métier plutôt
que chasse au pourcentage.

## Principes
- Tester les comportements et les règles métier, pas l'implémentation.
- Beaucoup de tests unitaires rapides, quelques tests d'intégration, très peu de bout en bout.
- Un test qui échoue doit dire ce qui est cassé : nom par comportement attendu.
- Aucun test ne dépend du réseau réel, de l'heure ou de l'ordre d'exécution.

## Choix des outils
- Prendre l'outil idiomatique de la stack, version en placeholder <version> jusqu'à l'interview.
- Un seul outil par niveau (unitaire, intégration, bout en bout) sauf justification écrite.
- Les doubles de test (simulations) restent aux frontières : réseau, horloge, système de fichiers.
- Données de test génériques et jetables ; jamais de données réelles ni de secrets.

## Organisation
- Tests près du code ou dans le dossier tests/ de l'application, selon la convention de la stack.
- Commande unique pour tout lancer, documentée dans docs/commands.md.
- Le test de fumée du starter reste vert en permanence ; le compléter, pas le supprimer.
- La CI du projet créé lance les tests sur chaque branche de feature avant fusion vers dev.

## Qualité
- Corriger un bogue commence par un test qui le reproduit.
- Un test instable se corrige ou se retire avec justification ; jamais ignoré en silence.
- La couverture se lit comme un indicateur, pas comme un objectif à maximiser.

## Limites
- Ne prescrit aucun outil précis : le choix dépend de la stack retenue à l'interview.
- Draft : éprouver sur quelques projets avant de durcir les règles.

## Exemple générique
- Règle métier critique : un test par cas, nommé par le comportement attendu.
- Frontière réseau simulée ; aucun test ne sort de la machine.
- Commande unique documentée ; la CI la lance sur chaque branche de feature.
- Un bogue corrigé commence par le test qui le reproduit.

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
