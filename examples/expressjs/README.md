# Exemple Express — API authentifiée, pagination, erreurs

> **Statut : draft / experimental — non testé.**
> Code d'illustration, jamais exécuté. Versions `<version>` choisies à
> l'interview ; vérifier et tester après intégration dans un projet créé.

## Ce que cet exemple illustre

Une feature API complète (« items » génériques) dans l'architecture en
couches imposée : routes → contrôleurs → services → repositories.
Chaque couche a une responsabilité et ne connaît que la suivante.

Trois sujets sont démontrés de bout en bout :

1. **Authentification** — middleware qui vérifie un jeton Bearer signé
   (HMAC, secret lu depuis l'environnement, jamais en dur), attache
   l'utilisateur à la requête, refuse en `401` sans détail interne.
   Le login reste l'adresse e-mail unique, comme sur toutes les stacks ;
   l'émission du jeton (connexion) est esquissée, le hash du mot de
   passe relève du starter.
2. **Pagination** — paramètres `page` / `perPage` validés et bornés,
   réponse `{ data, page, perPage, total }`, en-têtes `Link` optionnels.
3. **Erreurs** — une classe `ApiError` typée, un middleware d'erreur
   central qui répond toujours au même format JSON, aucune fuite de
   stack trace ni de message interne en production.

## Arborescence

```text
src/
├── app.ts                    # assemblage Express, ordre des middlewares
├── types/http.ts             # utilisateur authentifié, pagination
├── utils/api-error.ts        # erreurs typées + fabriques
├── utils/pagination.ts       # parsing borné de page / perPage
├── middleware/require-auth.ts
├── middleware/error-handler.ts
├── routes/items.routes.ts    # déclaration des routes seulement
├── controllers/items.controller.ts
├── services/items.service.ts # règles métier
└── repositories/items.repository.ts  # persistance (mémoire, exemple)
tests/items.api.test.ts       # tests HTTP (auth, pagination, erreurs)
.env.dist                     # clés vides uniquement
```

## Comment lire cet exemple

1. `src/utils/api-error.ts` et `src/middleware/error-handler.ts` — le
   contrat d'erreur, avant tout le reste.
2. `src/middleware/require-auth.ts` — qui a le droit d'entrer.
3. `src/routes/items.routes.ts` — la surface de l'API en un coup d'œil.
4. Contrôleur, service, repository — descendre les couches.
5. `tests/items.api.test.ts` — le comportement attendu, en exemples.

## Contrat de l'API d'exemple

| Méthode | Route         | Auth | Réponse                          |
|---------|---------------|------|----------------------------------|
| GET     | `/items`      | oui  | `{ data, page, perPage, total }` |
| GET     | `/items/:id`  | oui  | item ou `404`                    |
| POST    | `/items`      | oui  | `201` + item, ou `422`           |
| PUT     | `/items/:id`  | oui  | item mis à jour ou `404`/`422`   |
| DELETE  | `/items/:id`  | oui  | `204` ou `404`                   |
| GET     | `/health`     | non  | `{ status: "ok" }`               |

Format d'erreur unique :
`{ "error": { "code": "not_found", "message": "…" } }`.
Les erreurs de validation ajoutent `details` (champ → messages).

## Limites

- Repository en mémoire : à remplacer par l'accès base de données du
  projet créé (l'interface du repository est le point de branchement).
- Pas d'inscription, pas de refresh token, pas de rate limiting :
  pièces du starter et de la convention d'authentification.
- Validation manuelle et explicite dans le service ; un schéma de
  validation peut la remplacer sans changer le contrat d'erreur.
- Exemple non testé : lancer la suite de tests et le typage du projet
  après intégration.

## Renvois

- Conventions : `expressjs-convention`, `authentication-convention`,
  `user-entity-symfony-node-convention`
- Skills : `express-api-skill`, `rest-api-skill`
- Starter API Express de la bibliothèque
