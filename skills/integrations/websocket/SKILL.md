---
name: websocket
description: >-
  Mettre en place une communication WebSocket (canaux, authentification, reconnexion) quand le projet exige du temps réel bidirectionnel. / Set up WebSocket real-time communication (channels, authentication, reconnection) when a project needs bidirectional real-time updates.
status: draft
maturity: experimental
---

# WebSocket : temps réel bidirectionnel

> Statut : draft / experimental, non éprouvé sur un projet réel. À valider avant usage répété.

## Objectif
Ajouter un canal temps réel bidirectionnel fiable à un projet créé avec la bibliothèque :
événements typés, authentification à la connexion, reconnexion avec reprise, et repli
propre quand le temps réel n'est pas indispensable. Le temps réel est un choix d'interview,
pas un réflexe : si un rafraîchissement périodique suffit, le dire et s'y tenir.

## Entrées
- Besoin temps réel décrit : qui émet, qui reçoit, quelle latence acceptable
- Stack du projet et hébergement (connexions longues acceptées ou non)
- Modèle d'authentification existant (login e-mail unique, sessions ou jetons)
- Volume attendu : connexions simultanées, fréquence des messages
- Données diffusées et leur sensibilité (qui a le droit de voir quoi)

## Instructions
- 1. Confirmer le besoin à l'interview : bidirectionnel réel, ou simple diffusion serveur (auquel cas évaluer SSE d'abord).
- 2. Définir le contrat d'événements avant le code : nom, charge utile typée, sens, erreurs possibles ; versionner le contrat.
- 3. Authentifier à l'établissement de la connexion avec le mécanisme du projet ; refuser proprement, sans fuiter d'information.
- 4. Autoriser par canal : un utilisateur ne rejoint que les canaux de ses droits ; revérifier à chaque abonnement, pas seulement à la connexion.
- 5. Prévoir la reconnexion côté client : délai croissant borné, reprise de l'état (dernier événement vu ou resynchronisation complète).
- 6. Borner les ressources : taille maximale des messages, débit par connexion, délai d'inactivité, nombre de canaux par client.
- 7. Journaliser connexions, refus et erreurs sans contenu sensible ; exposer un indicateur de connexions actives.
- 8. Tester : connexion refusée sans authentification, canal interdit, reconnexion après coupure, message malformé.
- 9. Documenter le contrat d'événements dans docs/ et les commandes de test dans l'aide-mémoire.
- 10. Ne jamais diffuser de secret ni de donnée d'un autre utilisateur dans un canal partagé.
- 11. Prévoir l'arrêt propre du serveur : fermer les connexions avec un code explicite lors d'un déploiement.
- 12. Si plusieurs instances serveur : choisir le mécanisme de diffusion entre instances à l'interview, ne pas l'improviser.

## Vérification
- Test automatisé : connexion sans authentification refusée
- Test automatisé : abonnement à un canal interdit refusé
- Coupure réseau simulée : reconnexion et état resynchronisé
- Message malformé : rejeté sans faire tomber la connexion des autres
- Charge modeste simulée : pas de fuite mémoire ni de file qui gonfle sans borne

## Limites
- Ne couvre pas la diffusion vidéo/audio ni les protocoles temps réel spécialisés.
- Les garanties de livraison sont à définir par projet ; ce skill ne promet ni ordre global ni exactly-once.
- Hébergements incompatibles avec les connexions longues : le signaler dès l'interview.
- Draft non éprouvé : valider sur un premier projet avant de généraliser.

## Quand l'utiliser, quand s'abstenir
- Utiliser : notifications instantanées, présence, collaboration, tableaux de bord vivants.
- S'abstenir : données qui changent rarement, diffusion unidirectionnelle simple (évaluer SSE), contraintes d'hébergement incompatibles.
- Le choix temps réel se trace à l'interview avec l'alternative écartée et son motif.
- Prévoir dès le départ le comportement quand le canal tombe : l'application reste utilisable, dégradée proprement.

## Exemple générique de déroulé
- 1. Une page affiche une liste ; le serveur émet « élément-modifié » avec l'identifiant concerné, pas tout l'objet.
- 2. Le client, abonné au canal de son périmètre, recharge l'élément par l'API habituelle.
- 3. Coupure : le client se reconnecte avec délai croissant et resynchronise la liste complète.
- 4. Un autre utilisateur, hors périmètre, ne reçoit rien : le canal ne lui est pas ouvert.

## Erreurs fréquentes
- Diffuser la donnée complète à tous puis filtrer côté client : fuite d'information.
- Faire confiance à l'identité déclarée par le client au lieu de la session authentifiée.
- Reconnexion immédiate en boucle qui sature le serveur après un redémarrage.
- Oublier les limites : un client lent ou malveillant bloque les autres.
- Tester seulement le cas nominal, jamais le refus ni la coupure.

## Promotion hors draft
- Éprouver sur un projet réel avec coupures et refus testés automatiquement.
- Consigner les écarts rencontrés et corriger ce skill avant promotion.
- Promotion sur décision humaine, statut mis à jour dans le registry.
