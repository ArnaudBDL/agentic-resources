---
name: user-account-scope
description: Périmètre fonctionnel du compte utilisateur — socle profil, sécurité, données (dont factures), préférences, droits ; chaque fonction demandée à l'initialisation, isolation toujours.
status: draft
maturity: experimental
---

# Convention — Périmètre du compte utilisateur

Dès qu'une application a des comptes, le périmètre du compte
utilisateur se définit à l'initialisation : **chaque fonction du
socle ci-dessous est demandée une à une** (question « Champs du compte » de
`BOOTSTRAP.md`), retenue ou écartée explicitement, réponse tracée
au profil du projet. Rien n'est injecté en silence, rien n'est
oublié en silence.

## Socle

### Profil

- Informations personnelles modifiables selon l'application
  (nom, prénom, date de naissance, genre optionnel, adresse,
  téléphone — seulement les champs retenus à l'initialisation).
- Inscription légère : le profil riche se complète après, dans
  l'espace compte, jamais un formulaire d'inscription rebutant.

### Sécurité

- Changement de mot de passe (mot de passe actuel exigé).
- Changement d'adresse e-mail (confirmation sur la nouvelle
  adresse ; le login reste l'e-mail unique).
- Mémo anti-phishing : champ du profil, barre d'alerte tant
  qu'il est vide, retranscrit dans tous les e-mails (voir
  `conventions/identity/anti-phishing-memo.md`).
- Sessions et appareils connectés : liste visible par
  l'utilisateur, révocation possible.

### Données de l'utilisateur

- Objets créés, historique, favoris, adresses, **factures**, ou
  équivalents selon le domaine.
- Toujours par **relations vers l'`id`** de l'utilisateur,
  jamais en gonflant l'entité User de colonnes métier.
- Factures : consultables et téléchargeables depuis le compte
  quand l'application facture ; avoirs idem.

### Préférences

- Langue, notifications (canaux et fréquence), consentements
  (mesure, publicité, e-mails non transactionnels) modifiables
  et révocables depuis le compte.

### Droits

- Export des données personnelles, rectification, suppression
  ou anonymisation du compte, dans le respect des obligations
  légales de conservation (factures notamment).

## Isolation — toujours, hors question

Un utilisateur ne voit **jamais** les données d'un autre :
contrôle serveur sur chaque accès (jamais seulement masquage
d'interface), identifiants non énumérables quand l'URL expose
une ressource personnelle, tests d'isolation dans la suite de
tests. Cette règle ne se demande pas à l'initialisation, elle
s'applique.

## Déclinaisons par type d'application

- **E-commerce** : commandes, factures et avoirs, adresses de
  livraison/facturation, favoris, retours, moyens de paiement
  tokenisés (jamais de carte stockée).
- **SaaS** : abonnement et factures, espaces/organisations,
  invitations, quotas, clés API personnelles si retenues.
- **Contenu** : favoris, historique de lecture, abonnements,
  commentaires publiés.
- **Réservation** : réservations à venir et passées, factures,
  annulations.
- **Communauté** : profil public distinct du compte privé,
  publications, relations, blocages/signalements.
- **Outil interne** : périmètre réduit au rôle métier ;
  préférences et sécurité restent, données = objets de travail
  assignés.

Chaque déclinaison reste soumise à la demande fonction par
fonction à l'initialisation : la déclinaison propose, le
cadrage tranche.
