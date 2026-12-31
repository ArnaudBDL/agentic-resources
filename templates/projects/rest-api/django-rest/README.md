# API REST Django REST Framework — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
API REST Python sur Django : sérialiseurs explicites, vues par ressource, permissions et administration de secours.

## Transposition depuis la stack sœur
- Stack sœur de référence : FastAPI (plus léger) ou Laravel côté PHP, mêmes principes de ressources et sérialiseurs.
- Les principes (architecture imposée, contrats explicites, tests) se transposent ; la syntaxe et l'outillage, non.
- En cas de doute, aligner le comportement sur la stack sœur, pas sur les habitudes du framework.

## Racine de projet imposée
```text
.git/     historique Git (branche par feature -> dev -> main publication)
.ai/      dossier de travail de l'agent (contexte projet, décisions en cours)
app/     l'application, mono (apps/<nom>/ si multi justifié ; ou packages/ pour une bibliothèque)
docker/   environnements conteneurisés, obligatoires dès la génération
          (exception : brief explicite contre Docker, décision tracée)
docs/     documentation légère : aide-mémoire des commandes, décisions MADR
```
- Ne pas ajouter de dossier racine sans décision tracée dans docs/.
- Le suivi des tâches se fait dans GitHub, visible depuis l'éditeur ; pas de fichier de tâches parallèle.

## Architecture imposée
- app/config/ : réglages, URLs racine, WSGI/ASGI
- app/<domaine>/ : modèles, sérialiseurs, vues, permissions, URLs du domaine
- app/<domaine>/tests/ : tests d'API du domaine
- app/tests/ : tests transverses (authentification, erreurs)
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Interfaces et contrats
- Pas d'interface graphique dans ce starter : les layouts et composants partagés ne s'appliquent pas.
- Les contrats d'entrée/sortie sont explicites (schémas, types, formats d'erreur) et versionnés.
- Tout consommateur externe passe par le contrat public, jamais par l'intérieur.
- Les exemples d'appel vivent dans la documentation légère du projet.

## Identité utilisateur (si comptes utilisateurs)
- Login = adresse e-mail unique, quelle que soit la stack ; aucun identifiant séparé.
- Champ mémo anti-phishing sur l'entité User : terme connu du seul utilisateur, retranscrit dans les e-mails de l'application (emplacement début/fin configurable par projet).
- Mémo renseigné dans l'espace profil ; barre d'alerte tant qu'il est vide ; inscription légère, sans friction inutile.
- Genre optionnel selon l'application : femme, homme, non-binaire, autre, je préfère ne pas répondre.
- Mots de passe hachés avec l'algorithme recommandé de la stack ; jamais journalisés.

## Styles
- Sans interface, pas de styles ; si une page de statut est ajoutée, SCSS par défaut (question d'interview pour un petit statique).

## Versions : placeholders, jamais figées
- Toutes les versions du squelette sont des `<version>` à remplacer pendant l'interview de cadrage.
- Choisir des versions supportées au moment de la création, puis les épingler dans le manifeste et le fichier de verrouillage.
- Noter les versions retenues dans `.ai/project-context.md` et l'aide-mémoire des commandes.
- Variables d'environnement attendues : `DATABASE_URL`, `SECRET_KEY`, `ALLOWED_HOSTS` (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
python -m venv .venv && .venv/bin/pip install -e .
python manage.py migrate
python manage.py runserver
python manage.py test
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

## Décisions à trancher à l'interview
- Authentification : jetons, sessions ou OAuth, permissions par ressource
- Versionnement et politique de dépréciation
- Pagination, filtres, tri : conventions uniques
- Modèle utilisateur personnalisé dès le départ
- Versions exactes de la stack et de l'outillage.
- Environnements (local, test, production) et mode de déploiement, avec feu vert humain avant publication.

## Git, qualité, sécurité
- GitFlow maison : branche par feature, fusion dans dev, main = publication ; Conventional Commits et Conventional Comments.
- SemVer + changelog dès la première publication ; décisions structurantes en MADR dans docs/.
- Génération non destructive : ne jamais écraser un fichier existant sans montrer le diff et obtenir le feu vert.
- Sécurité de base selon le projet (référentiels ASVS/NIST si pertinent) ; secrets hors dépôt, scan avant commit.
- Feu vert humain avant tout push, déploiement ou publication.

## Vérification du squelette
- Installer les dépendances avec les versions choisies, lancer le test de fumée fourni, puis le build.
- Vérifier que l'écran ou l'endpoint de démarrage répond, et que `.env.dist` ne contient aucune valeur.
- Consigner ce qui a dû être corrigé : c'est la matière pour faire mûrir ce starter.

## Limites
- Squelette minimal : pas d'authentification ni de persistance
  fonctionnelles fournies ; Docker et CI GitHub Actions sont générés
  dès la création du projet (voir ci-dessus), pas fournis tout faits
  dans le squelette.
- Non testé de bout en bout ; les commandes sont des points de départ, pas des garanties.
- Toute divergence avec l'architecture imposée se décide à l'interview et se trace, elle ne se glisse pas en silence.
