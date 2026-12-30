---
name: rest-api
description: Concevoir et implémenter une API REST dans un projet créé (ressources, erreurs, pagination, authentification, idempotence, versionnement). À utiliser pour tout endpoint, contrat d'API ou intégration HTTP. / Design and implement a REST API in a created project.
---

# Skill API REST

> Statut : draft / experimental. Non testé sur un projet complet ; à valider
> lors de la première utilisation réelle, puis à ajuster.

## Objectif

Produire des API REST prévisibles : des ressources nommées de façon
stable, des erreurs uniformes et exploitables par le client, une
pagination qui tient à volume réel, une authentification claire et des
écritures idempotentes quand le réseau peut rejouer. Le framework et le
style d'authentification sont choisis à l'interview de cadrage.

## Entrées

- Les cas d'usage et les consommateurs de l'API (front du projet, mobile,
  partenaires, webhooks entrants).
- Le modèle de données et les règles d'autorisation par ressource.
- Les contraintes : API publique ou interne, versionnement attendu,
  volumes et fréquences d'appel.

## Instructions

### Ressources et routes

1. Routes centrées ressources, noms au pluriel : `GET /orders`,
   `GET /orders/{id}`, `POST /orders`, `PATCH /orders/{id}`,
   `DELETE /orders/{id}`. Les actions non CRUD deviennent des
   sous-ressources ou un verbe explicite assumé (`POST /orders/{id}/cancel`),
   jamais un fourre-tout `POST /doAction`.
2. Méthodes selon leur sémantique : `GET` sans effet de bord, `PUT`
   remplacement complet idempotent, `PATCH` modification partielle,
   `DELETE` idempotent dans son effet. Ne jamais muter sur un `GET`.
3. Codes de statut exacts : `200`, `201` avec `Location` à la création,
   `204` sans corps, `400` requête invalide, `401` non authentifié,
   `403` authentifié mais interdit, `404`, `409` conflit d'état ou
   d'unicité, `422` validation métier, `429` limite atteinte, `5xx`
   seulement pour les fautes serveur.
4. DTO d'entrée et de sortie distincts des entités internes : l'API
   n'expose ni les champs sensibles (hachage de mot de passe, mémo
   anti-phishing), ni la structure de la base. Le login étant l'e-mail
   unique, aucun endpoint ne permet d'énumérer les comptes existants.
5. Nommage des champs stable et documenté (`camelCase` ou `snake_case`,
   un seul choix par API), dates en ISO 8601 UTC, identifiants opaques
   pour le client.

### Erreurs uniformes

1. Un seul format d'erreur pour toute l'API, par exemple :

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Certains champs sont invalides.",
    "details": [{ "field": "email", "code": "invalid_format" }],
    "requestId": "…"
  }
}
```

2. `code` stable et documenté (le client programme dessus), `message`
   humain et traduisible, `details` par champ pour la validation,
   `requestId` corrélé aux logs serveur.
3. Jamais de trace d'exécution, de SQL ni de secret dans une réponse
   d'erreur ; le détail technique va dans les logs, pas chez le client.
4. Erreurs d'authentification volontairement génériques (ne pas dire si
   l'e-mail existe), erreurs d'autorisation sans fuite d'existence quand
   la ressource est sensible (`404` plutôt que `403` si le cadrage
   l'exige).

### Pagination, tri, filtres

1. Toute liste est paginée dès le premier jour : `?page=&perPage=` borné
   (maximum explicite) pour les usages simples, curseur opaque
   (`?cursor=&limit=`) pour les gros volumes ou les flux temps réel.
2. Réponse de liste homogène : `data` + métadonnées (`total` si calculable
   à coût raisonnable, `nextCursor` ou liens `next`/`prev`). Ne pas
   promettre un total exact si le calcul coûte une requête pleine table.
3. Tri par liste blanche de champs (`?sort=-createdAt`), filtres nommés
   et documentés ; aucun paramètre ne devient du SQL brut.
4. Ordre déterministe garanti (clé unique en dernier critère) pour que la
   pagination ne duplique ni ne perde de ligne entre deux pages.

### Authentification et autorisation

1. Style choisi à l'interview et tenu partout : session cookie (même
   domaine, CSRF protégé) ou jeton Bearer (API découplée, expiration
   courte + renouvellement). Pas de mélange des deux sans raison écrite.
2. Jetons : durée de vie courte, révocation possible, stockage côté client
   selon le risque (jamais de jeton longue durée exposé sans réflexion),
   transmission HTTPS uniquement.
3. Autorisation vérifiée côté serveur sur chaque endpoint et chaque
   ressource (propriétaire, rôle) ; l'absence de bouton côté client ne
   protège rien. Tester les accès croisés entre utilisateurs.
4. Limitation de débit sur les endpoints sensibles (connexion, inscription,
   réinitialisation) avec `429` et `Retry-After` ; journalisation des
   échecs d'authentification sans mot de passe ni jeton.
5. CORS explicite : origines listées, méthodes et en-têtes minimaux ;
   jamais `*` avec des identifiants.

### Idempotence et concurrence

1. Écritures rejouables (création de commande, paiement, webhook) :
   clé d'idempotence fournie par le client (`Idempotency-Key`), stockée
   avec la réponse, rejouée à l'identique sans double effet.
2. Concurrence optimiste sur les ressources modifiées par plusieurs
   acteurs : version ou `ETag`/`If-Match`, conflit rendu en `409` avec
   l'état courant, plutôt qu'un écrasement silencieux.
3. Webhooks entrants : signature vérifiée, horodatage contrôlé, traitement
   idempotent, réponse rapide puis traitement asynchrone si long.
4. Webhooks sortants : signature, reprises avec délai croissant, journal
   des envois, désactivation après échecs répétés selon le cadrage.

### Contrat et versionnement

1. Contrat écrit avant ou avec le code : OpenAPI (ou équivalent choisi à
   l'interview) versionné dans le dépôt, exemples de requêtes/réponses,
   codes d'erreur listés.
2. Évolution compatible d'abord : ajouter des champs optionnels, ne jamais
   renommer ni retirer sans nouvelle version. Version dans l'URL
   (`/v1/…`) ou par en-tête : un choix par API, documenté.
3. Tests de contrat sur les endpoints critiques : statut, forme de la
   réponse, erreurs de validation, pagination, accès interdit.
4. Documentation consommateur : authentification, limites, exemples
   copiables, aide-mémoire des commandes de test dans `docs/`.

### Exploitation

1. Logs structurés par requête : méthode, route, statut, durée,
   `requestId`, utilisateur si authentifié — jamais de corps sensible.
2. Endpoint de santé séparé, sans donnée métier, pour la supervision.
3. Timeouts explicites côté serveur et côté client documentés ; une API
   qui pend est une API en panne.

## Vérification

- Chaque endpoint testé : cas nominal, validation échouée, non authentifié,
  interdit, introuvable, conflit.
- Pagination vérifiée sur plus d'une page, tri stable, filtres combinés.
- Rejeu d'une écriture idempotente : même réponse, un seul effet en base.
- Contrat OpenAPI à jour dans la même PR que le code ; exemples exécutés.

## Limites

- Skill draft : framework, style d'authentification et outil de contrat
  sont choisis à l'interview.
- GraphQL, gRPC et temps réel (WebSocket/SSE) relèvent de ressources
  dédiées si le cadrage les retient ; ne pas les simuler en REST.
