# Application CLI Node.js — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
Outil en ligne de commande Node.js/TypeScript : commandes par domaine, sortie lisible et codes de retour explicites.

## Transposition depuis la stack sœur
- Stack sœur de référence : CLI Go (binaire unique) ou Python Typer selon l'écosystème du projet.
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
- app/src/commands/ : une commande par fichier, enregistrée explicitement
- app/src/core/ : logique métier, sans accès direct au terminal
- app/src/io/ : lecture de fichiers, réseau, affichage
- app/tests/ : tests des commandes et du cœur
- Un concept métier = un dossier autonome ; une responsabilité par fichier.
- Le code transverse ne connaît aucun domaine ; un domaine n'importe pas l'intérieur d'un autre.

## Interfaces et contrats
- Pas d'interface graphique dans ce starter : les layouts et composants partagés ne s'appliquent pas.
- Les contrats d'entrée/sortie sont explicites (schémas, types, formats d'erreur) et versionnés.
- Tout consommateur externe passe par le contrat public, jamais par l'intérieur.
- Les exemples d'appel vivent dans la documentation légère du projet.

## Identité utilisateur
- Pas de comptes utilisateurs dans ce starter par défaut.
- Si l'interview en ajoute : login = e-mail unique, mémo anti-phishing sur l'entité User retranscrit dans les e-mails, genre optionnel selon l'application.
- Aucun secret dans le dépôt : .env.dist ne contient que des clés vides.

## Styles
- Sans interface, pas de styles ; si une page de statut est ajoutée, SCSS par défaut (question d'interview pour un petit statique).

## Versions : placeholders, jamais figées
- Toutes les versions du squelette sont des `<version>` à remplacer pendant l'interview de cadrage.
- Choisir des versions supportées au moment de la création, puis les épingler dans le manifeste et le fichier de verrouillage.
- Noter les versions retenues dans `.ai/project-context.md` et l'aide-mémoire des commandes.
- Variables d'environnement attendues : aucune par défaut (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
<gestionnaire> install
<gestionnaire> run build
node app/dist/main.js --help
<gestionnaire> run test
```
- Reporter ces commandes, une fois adaptées, dans `docs/commands.md` (aide-mémoire du quotidien).
- CI GitHub Actions dès la génération : workflow `.github/workflows/`
  (lint, tests, build) créé avec le projet ; exception seulement si le
  brief tranche explicitement contre la CI (décision tracée).


## Socle front / back / sécurité — checklist du starter

Prose et points de contrôle seulement, squelette draft. Détail
dans les conventions, jamais recopié :
`conventions/general/frontend-experience.md`,
`conventions/general/backend-services.md`,
`conventions/general/security.md`,
`conventions/identity/authentication.md`,
`conventions/general/multilingual-application.md`. Clause
« sans objet » selon le type de projet (BOOTSTRAP).

- [ ] **Questions d'initialisation canoniques de `BOOTSTRAP.md`** si brief muet, ordre
  canonique `BOOTSTRAP.md` (dont admin global/manager limité en
  question regroupée si comptes/back-office, recherche,
  notifications, PWA, protection des données, passkeys) —
  référencées, jamais recopiées.
- [ ] **CI** `.github/workflows/ci.yml` projetée à la racine
  (feature → `dev` → `stage` → `main`, install reproductible,
  lint/vet, tests par domaine, audit, scan secrets à brancher,
  publication sur feu vert humain) ; compose `.yml` uniquement
  si service Docker ; `layouts/` pluriel et `public/` plat
  seulement si interface servie.

- [ ] **Sans objet CLI** : interface web, Bootstrap/thème/cookie,
  SEO/GEO, PWA, admin/manager et pages d'erreur web ; codes de
  sortie et messages d'erreur documentés à la place, aide FR/EN
  par domaine si outil public (français par défaut configurable).
- [ ] **Config** déclarative (fichier + environnement, aucun
  secret versionné, `.env.dist` seulement si variables réelles,
  séparé de tout `docker/.env.dist`) ; pas de migrations/
  fixtures sauf base locale, alors `app/database/` par domaine.
- [ ] **Données personnelles** si traitées (question « Protection des données personnelles ») :
  minimisation, chiffrement au repos des données relues, secrets
  Argon2id/hachés, jamais de secret en argument de commande
  visible ; journal d'audit local si actions sensibles.
- [ ] **Sécurité** : audit dépendances et scan secrets en CI,
  signature/checksums des artefacts publiés si distribution,
  rate limit des appels sortants, sauvegardes chiffrées des
  données locales si l'outil en détient.

## Décisions à trancher à l'interview
- Bibliothèque d'analyse d'arguments retenue
- Formats de sortie : humain, JSON, les deux
- Configuration : fichier, variables d'environnement, drapeaux
- Distribution : registre npm, binaire, installation locale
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
