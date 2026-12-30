# Snippet — Contrôleur (entrée HTTP)

Squelette générique à transposer dans la stack du projet.
Le contrôleur est mince : il lit la requête validée, appelle
le service, traduit le résultat en réponse.

```text
fonction creerCommande(requete):
    donnees = valider(requete.corps, schemaCreationCommande)
    commande = serviceCommandes.creer(utilisateurCourant, donnees)
    retourner reponse(201, representerCommande(commande))
```

Règles :

- Aucune règle métier ici ; aucune requête directe en base.
- L'utilisateur courant vient du mécanisme d'authentification
  du projet (login = e-mail unique), jamais du corps reçu.
- Les erreurs métier du service sont traduites par le gestionnaire
  d'erreurs commun, pas par des `try/catch` dispersés.
- Un contrôleur par domaine, une action par cas d'usage.
