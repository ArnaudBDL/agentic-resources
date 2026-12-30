# Snippet — Index déduits des requêtes

Chaque index nomme la requête qu'il sert, en commentaire.

```text
-- sert: lister les commandes d'un utilisateur, recentes d'abord
index commandes (utilisateur_id, cree_le desc)
-- sert: unicite du login
index unique utilisateurs (email)
```

Règles : vérifier le plan d'exécution sur des données
réalistes ; un index inutilisé se retire par migration ;
pas d'index « au cas où » qui ralentit les écritures.
