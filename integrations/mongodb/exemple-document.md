# Exemple de document (générique)

> Draft. Adapter au domaine ; aucun identifiant réel.

```json
{
  "_id": "<identifiant>",
  "email": "<adresse-e-mail-unique>",
  "createdAt": "<date-iso>",
  "updatedAt": "<date-iso>"
}
```

- Index unique sur `email` si collection utilisateurs (login = e-mail unique).
- Dates en ISO 8601 UTC ; jamais de date locale sans fuseau.
