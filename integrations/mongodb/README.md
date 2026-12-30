# Intégration MongoDB

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment intégrer MongoDB à un projet créé avec la bibliothèque quand le modèle
documentaire est le bon choix : collections par domaine, index pensés dès le départ,
validation des documents et secrets hors dépôt.

## Quand choisir MongoDB
- Documents naturellement imbriqués et lus ensemble ; schéma qui évolue par domaine.
- À éviter si les relations et transactions entre entités dominent : préférer alors une base relationnelle.
- Le choix se fait à l'interview et se trace en MADR, avec l'alternative écartée.

## Modélisation
- Une collection par concept métier ; nommer au pluriel, en kebab-case ou selon la convention du projet.
- Imbriquer ce qui est lu et écrit ensemble ; référencer ce qui vit indépendamment.
- Chaque document porte createdAt/updatedAt en ISO 8601 UTC.
- Validation de schéma côté base quand c'est possible, et côté application toujours.
- Utilisateur : login = e-mail unique avec index unique ; mémo anti-phishing en champ du document, retranscrit dans les e-mails.

## Index et requêtes
- Créer les index avec les requêtes réelles, pas par intuition ; vérifier avec l'explication du plan.
- Index unique sur les clés métier (e-mail, slug) dès la première migration.
- Pagination par curseur pour les grandes collections ; éviter les décalages profonds.
- Migrations de données versionnées et rejouables, comme le code.

## Exploitation
- Chaîne de connexion en variable d'environnement ; .env.example ne contient que des clés vides.
- Sauvegardes et restauration testées avant la production, pas après l'incident.
- Droits au plus juste : l'application n'a pas les droits d'administration.
- Versions du serveur et du pilote en placeholder <version> jusqu'à l'interview, puis épinglées.

## Limites
- Ne couvre ni le sharding ni l'optimisation avancée ; seulement l'intégration de base.
- Draft : valider sur un premier projet avant généralisation.

## Exemple générique
- Collection « commandes » : lignes imbriquées car toujours lues avec la commande.
- Index unique sur la référence métier ; index sur le statut pour la liste de travail.
- Pagination par curseur sur l'historique ; dates ISO 8601 UTC partout.
- Migration d'ajout de champ versionnée et rejouable sur un jeu d'essai.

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
