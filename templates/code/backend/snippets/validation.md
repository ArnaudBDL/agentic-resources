# Snippet — Validation aux frontières

Toute donnée externe est validée avant usage : corps de
requête, paramètres, fichiers, réponses de services tiers.

```text
schemaCreationCommande:
    lignes: liste non vide de { produitId, quantite > 0 }
    commentaire: texte optionnel, longueur max 500
```

Règles :

- Rejeter les champs inconnus plutôt que les ignorer en silence
  quand le contrat est strict.
- Messages d'erreur par champ, sans révéler de détail interne.
- La validation métier (stock, droits) reste dans le service.
