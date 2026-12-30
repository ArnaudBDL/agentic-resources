# Snippet — Erreurs métier et réponses

Une erreur métier porte un code stable et un message pour
l'utilisateur ; le détail technique va au journal, pas à la
réponse.

```text
erreurMetier(code="commande_vide", statut=422)
reponse: { "erreur": { "code": "commande_vide",
                       "message": "La commande est vide." } }
```

Règles :

- Codes stables, documentés dans `docs/` ; pas de message
  d'exception brut exposé.
- 400 validation, 401 non authentifié, 403 interdit,
  404 introuvable, 409 conflit, 422 règle métier.
- Jamais de secret ni de donnée personnelle dans les journaux.
