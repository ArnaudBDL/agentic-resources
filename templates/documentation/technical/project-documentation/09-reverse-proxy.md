# 09 — Reverse proxy

## Objet

Ce chapitre décrit l'exposition HTTP du projet : outil de reverse proxy, routage par domaine, HTTPS, durcissement et journaux. Aucune adresse interne sensible n'y figure.

## Outil utilisé

- Reverse proxy : [nom et version majeure]
- Emplacement de sa configuration : [dépôt ou dossier, sans chemin sensible]
- Environnements concernés : [recette, production…]

## Rôle du reverse proxy

- [Terminaison TLS, routage, équilibrage, en-têtes, limitation de débit…]
- [Ce qui passe par le proxy et ce qui n'y passe pas]

## Routage par domaine

| Domaine public | Service cible | Remarques |
|---|---|---|
| [domaine public] | [service applicatif] | [redirections, sous-domaines…] |
Question guide : les redirections (ancien domaine, www) sont-elles listées ?

## Gestion HTTPS

- Certificats : [autorité, émission et renouvellement automatisés ou manuels]
- [Redirection HTTP vers HTTPS, HSTS si appliqué]
- Surveillance d'expiration : [alerte prévue, renvoi au chapitre 15]

## Sécurité

- [En-têtes ajoutés ou retirés au niveau du proxy]
- [Protection des environnements non publics, sans valeur sensible]
- [Limites : taille des requêtes, délais, débit]

## Journaux

- [Journaux d'accès et d'erreur : emplacement logique, format, rotation]
- [Ce qu'on y cherche en cas d'incident, renvoi au chapitre 16]

## Bonnes pratiques

- Documenter le routage par domaine public ; les adresses internes restent hors documentation.
- Automatiser le renouvellement des certificats et alerter avant expiration.
- Renvoyer au skill `nginx-reverse-proxy-skill` pour la méthode si l'outil est nginx.

## Références

- Chapitre 08 — Conteneurs
- Chapitre 12 — Sécurité
- Skill `nginx-reverse-proxy-skill`
