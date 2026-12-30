# Snippet — Dépôt (accès données)

Le dépôt est le seul endroit qui parle à la base pour son
domaine. Requêtes nommées par intention, jamais construites
par concaténation de chaînes venues de l'utilisateur.

```text
fonction trouverParIdentifiant(id) -> Commande ou rien
fonction listerPourUtilisateur(utilisateur, pagination)
fonction inserer(commande) -> Commande
```

Règles :

- Paramètres toujours liés, jamais interpolés.
- Pagination explicite sur toute liste ; pas de liste sans borne.
- Les index nécessaires sont signalés à `database-designer-agent`.
