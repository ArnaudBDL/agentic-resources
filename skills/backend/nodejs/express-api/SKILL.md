---
name: express-api
description: créer une API Express.js complète ou ajouter une ressource à une API Express existante (route, validator, controller, service, model, tests), avec auth JWT, validation systématique et erreurs centralisées, dans le style de la convention Express. utiliser pour démarrer un backend Node/Express ou y exposer un nouveau domaine en HTTP/JSON.
---

# API Express

Statut : draft / experimental.

## Objectif

Créer une API Express.js, ou y ajouter une ressource, dans
l'organisation définie par `conventions/frameworks/expressjs.md`
(couches `Routes/`, `Controllers/`, `Middlewares/`, `Validators/`,
`Services/`, `Models/` pour un nouveau projet ; casse préservée
dans un projet existant).

Ce skill produit le geste répétable. Il ne décide ni du modèle
métier, ni des règles d'accès, ni des versions : ils viennent du
projet et de l'interview de cadrage.

## Entrées

Selon le projet :

- le périmètre : création d'API complète ou ajout d'une ressource,
  et pour chaque ressource son nom (vocabulaire du projet), ses
  champs (nom, type, obligatoire, bornes) et ses relations ;
- le périmètre d'accès : public ou authentifié, rôles, et en
  multi-tenant l'entité propriétaire à rattacher ;
- les choix de cadrage : base de données et bibliothèque de
  persistance, bibliothèque de validation, refresh token ou non,
  pagination, outils de test et de lint, versions ;
- les conventions déjà en place dans le projet : casse des
  répertoires, format d'erreur, enveloppe de liste, noms de routes.

Avant de créer quoi que ce soit, regarder une ressource existante
complète du projet et calquer sa forme. À défaut, suivre la
convention et le gabarit `templates/projects/rest-api/expressjs/`.

## Instructions

### 1. Socle (création d'API uniquement)

- Partir du gabarit `templates/projects/rest-api/expressjs/` :
  `server.js` qui écoute, `src/app.js` qui assemble et exporte
  l'app sans écouter, middleware d'erreur branché en dernier,
  `404` JSON au format d'erreur stable.
- Brancher les middlewares de base : parsing JSON avec limite de
  taille, en-têtes de sécurité, CORS explicite depuis la
  configuration.
- Configuration par variables d'environnement ; `.env.dist`
  versionné avec les clés seulement, valeurs vides. Échec clair
  au démarrage si une variable obligatoire manque.
- Scripts npm `start`, `dev`, `test`, `lint` présents dès le
  départ, même si la suite de tests est encore petite.

### 2. Model

- Créer le modèle de la ressource dans `Models/` selon la
  bibliothèque de persistance du projet : champs explicites,
  contraintes d'unicité et d'obligation au niveau base quand
  elles existent.
- En multi-tenant, rattacher la ressource à son propriétaire dès
  le modèle ; le propriétaire vient du contexte authentifié,
  jamais du corps de la requête.
- Ne jamais exposer les champs sensibles (hash de mot de passe,
  champs internes) dans la sérialisation.

### 3. Validator

- Créer dans `Validators/` un schéma par opération (création,
  mise à jour, paramètres de liste) : champs attendus, types,
  bornes, obligatoires. Champs inconnus rejetés ou ignorés
  explicitement, jamais recopiés tels quels dans le modèle.
- Pagination, tri et filtres validés par schéma, `limit` borné,
  tri/filtres sur liste blanche de champs.

### 4. Service

- Créer dans `Services/` les opérations métier de la ressource :
  liste paginée filtrée par périmètre, lecture, création,
  modification, suppression, sans dépendance à `req`/`res`.
- Lever des erreurs typées (code HTTP + code métier stable) ;
  le formatage de la réponse d'erreur appartient au middleware
  d'erreur central.
- Aucune requête hors périmètre : le filtre propriétaire
  s'applique à la liste comme au détail, à la modification et à
  la suppression.

### 5. Controller

- Créer dans `Controllers/` un contrôleur mince : lit les données
  déjà validées, appelle le service, répond avec le bon code
  HTTP (`200`, `201` avec la ressource créée, `204` sans corps).
- Transmettre les erreurs au middleware central (`next(err)` ou
  équivalent du projet) ; ne pas formater d'erreur localement.
- Aucune logique métier réutilisable dans le contrôleur.

### 6. Route

- Déclarer dans `Routes/` les chemins et méthodes, dans l'ordre :
  authentification, autorisation, validation, contrôleur.
- Brancher la ressource dans `src/app.js` sous le préfixe du
  projet (par exemple `/api/<ressources>`).
- Rate limiting sur les endpoints sensibles, au minimum ceux
  d'authentification.

### 7. Authentification (si le périmètre l'inclut)

Appliquer `conventions/identity/authentication.md` et
`conventions/identity/user.md` sans les recopier ; en particulier :

- login = adresse e-mail unique, normalisée ;
- mémo anti-phishing : champ de l'entité User selon
  `conventions/identity/anti-phishing-memo.md`, jamais exposé
  dans une réponse publique ;
- mots de passe hachés avec Argon2id (bcrypt écart tracé sinon), jamais renvoyés ni
  journalisés ;
- JWT : access token court en `Authorization: Bearer`, refresh
  seulement si le cadrage l'a retenu, secrets hors dépôt via
  variables d'environnement, payload minimal.

Endpoints types, chacun en route → validator → controller →
service → model :

- `register` : validation, unicité de l'e-mail (`409` si déjà
  pris, sans fuite d'information au-delà de ce que le cadrage
  autorise), hash Argon2id, création ;
- `login` : vérification e-mail + mot de passe, réponse d'échec
  indiscernable (`401` générique), émission des tokens ;
- `profile` : lecture (et mise à jour si prévue) du compte
  authentifié, sans champ sensible ;
- `reset` : demande et confirmation de réinitialisation selon le
  cycle de vie défini par la convention identité, rate limiting
  renforcé, réponse indiscernable à la demande.

### 8. Tests

- Tests unitaires sur service et validator.
- Tests d'intégration HTTP sur l'app exportée : nominal,
  validation `400` structurée, `401`/`403`, `404`, conflit `409`
  si applicable, format d'erreur stable, absence de champ
  sensible dans les réponses.
- Base de test isolée, données créées et nettoyées par les
  tests, aucun secret réel.
- Lancer `test` et `lint` ; rapporter les échecs tels quels.

### 9. Vérifier

- Démarrage réel (`dev` ou `start`) et parcours complet de la
  ressource à la main ou en test, y compris refus hors périmètre.
- `.env.dist` à jour (clés seulement), aucune valeur de secret
  dans le dépôt, les logs ou les réponses.
- Rapporter les fichiers créés et ce qui reste manuel (variables
  d'environnement à fournir, migration à appliquer, choix de
  versions) plutôt que de le décider seul.
- Travail sur une branche par feature, merge dans `dev`, `main`
  réservée à la publication : voir
  `conventions/general/git-workflow.md`.

## Contraintes

- Calquer la forme d'une ressource existante avant d'appliquer la
  convention : la cohérence du projet prime, casse des
  répertoires comprise.
- Ne pas créer de couche, de service ou d'endpoint sans usage
  dans le périmètre demandé.
- Aucune entrée externe sans schéma de validation ; aucun champ
  inconnu recopié dans un modèle.
- Aucune donnée sensible dans les réponses ou les logs ; aucune
  stack trace dans les réponses.
- Ne figer aucune version de dépendance : les versions viennent
  du cadrage.
- Ne pas modifier les ressources existantes au passage ; signaler
  les incohérences repérées au lieu de les corriger sans demande.

## Résultat attendu

- Une API ou une ressource complète : route, validator,
  controller, service, model et tests, dans l'organisation du
  projet ou de la convention.
- Authentification conforme aux conventions identité si elle est
  dans le périmètre.
- Vérifications effectuées et rapportées, échecs inclus, reste
  manuel explicité.
