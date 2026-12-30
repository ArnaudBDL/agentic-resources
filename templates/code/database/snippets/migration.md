# Snippet — Migration versionnée

```text
migration 2026_01_01_000001_creer_commandes:
    monter: creer table commandes (id, utilisateur_id, statut,
            cree_le) + cle etrangere vers utilisateurs
    descendre: supprimer table commandes
```

Règles : une migration = un changement nommé ; réversible
quand c'est possible, sinon le dire dans le fichier ;
testée sur copie ; jamais modifiée après avoir été appliquée
sur un environnement partagé — corriger par une nouvelle.
