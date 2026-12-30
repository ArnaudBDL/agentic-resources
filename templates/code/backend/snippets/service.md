# Snippet — Service (règles métier)

Le service porte les règles du domaine et les transactions.
Il ne connaît ni HTTP ni le format de réponse.

```text
fonction creer(utilisateur, donnees):
    si donnees.lignes est vide: erreurMetier("commande_vide")
    dans une transaction:
        commande = depotCommandes.inserer(...)
        depotLignes.insererToutes(commande, donnees.lignes)
    retourner commande
```

Règles :

- Tester le service sans HTTP ni base réelle (doubles aux
  frontières : dépôt, horloge, envoi d'e-mail).
- Toute écriture multiple est transactionnelle ou compensée.
- Les e-mails envoyés retranscrivent le mémo anti-phishing
  de l'utilisateur à l'emplacement configuré du projet.
