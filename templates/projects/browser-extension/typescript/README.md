# Extension navigateur TypeScript — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
Extension navigateur TypeScript : popup, script d'arrière-plan et scripts de contenu, permissions minimales déclarées.

## Transposition depuis la stack sœur
- Stack sœur de référence : Extension en JavaScript simple si le périmètre reste minuscule ; mêmes surfaces (popup, arrière-plan, contenu).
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
- app/src/popup/ : interface du popup (pages, composants partagés, SCSS)
- app/src/background/ : logique d'arrière-plan, aucun accès DOM
- app/src/content/ : scripts injectés, isolés du reste
- app/src/shared/ : messages typés entre surfaces, stockage
- app/public/manifest.json : manifeste, permissions au plus juste
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Layouts et composants partagés
- Layouts (coquille) : header, top bar, sidebar, footer, breadcrumb, drawer, loader — dans le dossier layouts/, jamais dans une feature.
- Composants partagés : modal, toast, alerte, accordéon, carousel — dans shared/, réutilisés tels quels par toutes les features.
- Une feature ne redéfinit ni un layout ni un composant partagé ; elle compose.
- Chaque composant a une responsabilité, un fichier principal, ses styles SCSS associés.
- Les écrans restent autonomes : aucun écran n'importe l'intérieur d'un autre écran.

## Identité utilisateur
- Pas de comptes utilisateurs dans ce starter par défaut.
- Si l'interview en ajoute : login = e-mail unique, mémo anti-phishing sur l'entité User retranscrit dans les e-mails, genre optionnel selon l'application.
- Aucun secret dans le dépôt : .env.dist ne contient que des clés vides.

## Styles
- SCSS par défaut : variables, mixins et partiels par composant ; question d'interview uniquement pour un petit site statique.
- Aucune valeur de couleur ou d'espacement codée en dur dans un composant : passer par les variables.

## Versions : placeholders, jamais figées
- Toutes les versions du squelette sont des `<version>` à remplacer pendant l'interview de cadrage.
- Choisir des versions supportées au moment de la création, puis les épingler dans le manifeste et le fichier de verrouillage.
- Noter les versions retenues dans `.ai/project-context.md` et l'aide-mémoire des commandes.
- Variables d'environnement attendues : aucune par défaut (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
<gestionnaire> install
<gestionnaire> run dev
<gestionnaire> run build
<gestionnaire> run test
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).

## Décisions à trancher à l'interview
- Navigateurs cibles et version du manifeste
- Permissions demandées, chacune justifiée
- Données stockées localement et synchronisation éventuelle
- Publication sur les stores : feu vert humain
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
