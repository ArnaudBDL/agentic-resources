---
name: rendering-and-api-architecture
description: Architecture de rendu choisie à l'initialisation : SSR seul, SSR + API (défaut si API demandée, le front SSR ne consomme pas l'API), SPA + API, API seule ; réponse au profil projet.
status: draft
maturity: experimental
---

# Convention — Architecture de rendu et API

## Question d'initialisation obligatoire

Dès qu'un projet a une interface web ou une API, l'architecture de
rendu se demande à l'initialisation (si le brief ne tranche pas) :

1. **SSR seul** — pages rendues côté serveur, pas d'API publique.
2. **SSR + API** — pages rendues côté serveur **et** API versionnée
   à côté. **Défaut dès qu'une API est demandée** avec un front
   serveur : le front SSR lit les services internes directement,
   il **ne consomme pas sa propre API** (pas d'appel HTTP interne
   pour afficher une page). L'API sert les clients externes,
   mobile, partenaires.
3. **SPA + API** — application monopage qui consomme l'API ; choix
   explicite, jamais déduit de la seule demande d'une API.
4. **API seule** — aucun front livré.

« Je veux une version API » ne veut jamais dire « le front doit
consommer l'API » : sans précision contraire, c'est SSR + API.

## Règles

- La réponse est tracée au profil du projet (`.ai/stack.yml`,
  champ `rendering`) et vérifiée : un front SSR qui appelle sa
  propre API en HTTP, ou une SPA livrée alors que SSR + API était
  retenu, est un écart bloquant.
- API retenue : versionnée (`/api/v1/…`), documentation OpenAPI,
  mêmes services métier que le SSR (une seule logique, deux
  surfaces), authentification et autorisations vérifiées côté
  serveur sur les deux surfaces.
- Admin : même règle — l'admin SSR ne consomme pas l'API admin ;
  l'API admin, si demandée, est une surface séparée documentée.
- Changement d'architecture en cours de projet : décision tracée,
  pas de bascule silencieuse.
