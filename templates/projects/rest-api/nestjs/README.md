# API REST NestJS — starter

> Statut : draft / experimental. Starter **non testé** : squelette de départ à valider
> sur un projet réel avant tout usage répété. Aucune version n'est figée ici.

## Objectif
API REST TypeScript structurée en modules par domaine, avec validation des DTO et gardes d'authentification.

## Transposition depuis la stack sœur
- Stack sœur de référence : Symfony ou Laravel côté PHP : modules, injection de dépendances et contrôleurs, transposés en TypeScript.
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
- app/src/<domaine>/ : module, contrôleur, service, DTO du domaine
- app/src/common/ : filtres d'erreur, intercepteurs, décorateurs transverses
- app/src/config/ : configuration typée lue depuis l'environnement
- app/test/ : tests de bout en bout par ressource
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
- Variables d'environnement attendues : `DATABASE_URL`, `JWT_SECRET` (clés vides dans `.env.dist`, valeurs hors dépôt).

## Commandes de départ
```bash
<gestionnaire> install
<gestionnaire> run start:dev
<gestionnaire> run build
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

- [ ] **Sans objet API seule** : Bootstrap SCSS, thème
  dark/light/système, cookie consent, sélecteur de langue,
  SEO/GEO, PWA et accessibilité d'interface sont portés par le
  front consommateur ; l'API fournit les données (head/OG/JSON-LD,
  sitemap, miniatures/`srcset`) sans les dupliquer.
- [ ] **Contrat** : config déclarative, routes lisibles
  domaine.action, contrôleurs/handlers fins un fichier par
  domaine, erreurs homogènes 401/403/404/405/500 (+ CSRF si
  authentification par cookie), messages d'erreur FR/EN par
  domaine (`translations/errors.fr.yml` / `.en.yml`) si exposés
  à l'utilisateur, pagination/filtres/tri dans l'URL.
- [ ] **Données** : `app/.env.dist` séparé de `docker/.env.dist` ;
  migrations/fixtures/seeds `app/database/`, un fichier par
  domaine, comptes fictifs de dev documentés, jamais en prod.
- [ ] **Upload** : validation serveur, stockage isolé hors
  webroot exécutable, miniatures/variantes pour `srcset`.
- [ ] **Comptes** si retenus : login e-mail unique, indicateur
  de force côté front, 2FA TOTP, Google/Apple d'office sans
  doublon silencieux, passkeys question « Passkeys », mémo anti-phishing
  dans les e-mails, mot de passe compromis k-anonymat, Argon2id.
- [ ] **Données personnelles** question « Protection des données personnelles » (défaut oui si
  comptes) : chiffrement champ par champ clé hors base, index
  aveugle HMAC e-mail, minimisation.
- [ ] **Back** : file de tâches/cron, journal d'audit,
  sauvegardes chiffrées hors serveur testées, PDF à la volée
  depuis données figées, API publique versionnée et webhooks
  signés si demandés (question « API publique et/ou API admin »), recherche plein texte par la
  base d'abord (question « Recherche », autocomplétion), notifications
  question « Notifications in-app ».
- [ ] **Sécurité** : en-têtes, sessions durcies si cookie,
  rate limit/anti-bot auth, tests IDOR, CI audit + scan
  secrets, SPF/DKIM/DMARC si e-mails, `security.txt` +
  procédure d'incident.

## Décisions à trancher à l'interview
- Persistance : ORM retenu et migrations
- Authentification : gardes, rôles, jetons
- Validation des DTO et format d'erreur
- Documentation OpenAPI et versionnement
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
