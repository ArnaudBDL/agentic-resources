# Récits utilisateurs

> Gabarit à copier dans `docs/requirements/` du projet créé.
> Remplacer les exemples génériques, supprimer cette note.

## Conventions

- Un récit = une capacité observable par un rôle, livrable par
  une ou quelques issues GitHub.
- Format : « En tant que <rôle>, je veux <capacité>, afin de
  <bénéfice>. »
- Identifiants stables `US-01`, `US-02`… cités par les critères
  d'acceptation, les issues et les tests.
- Priorité relative (indispensable / important / souhaitable) et
  jalon visé, sans promesse de délai.
- Hors périmètre écrit explicitement quand une confusion est
  plausible.

## Rôles du projet

| Rôle | Description | Exemple générique |
| --- | --- | --- |
| Visiteur | Non connecté | Consulte les pages publiques |
| Utilisateur | Compte actif, login = e-mail unique | Gère son profil et ses données |
| Administrateur | Droits étendus, tracés | Supervise comptes et contenus |

Adapter les rôles au cadrage ; ne pas créer de rôle « au cas où ».

## Récits

### US-01 — Créer un compte (exemple)

- **Récit** : en tant que visiteur, je veux créer un compte avec
  mon adresse e-mail, afin d'accéder aux fonctionnalités réservées.
- **Priorité** : indispensable. **Jalon** : premier jalon.
- **Notes** : inscription légère ; le mémo anti-phishing est
  proposé sans bloquer l'inscription, puis rappelé par une barre
  d'alerte tant qu'il est vide. Genre optionnel si le champ est
  retenu pour cette application.
- **Hors périmètre** : connexion via un fournisseur externe,
  sauf décision contraire consignée en ADR.
- **Critères** : AC-01 à AC-03 (voir `acceptance-criteria.md`).

### US-02 — Se connecter et retrouver son espace (exemple)

- **Récit** : en tant qu'utilisateur, je veux me connecter avec
  mon e-mail et mon mot de passe, afin de retrouver mes données.
- **Priorité** : indispensable. **Jalon** : premier jalon.
- **Notes** : messages d'erreur neutres ; les e-mails envoyés par
  l'application retranscrivent le mémo anti-phishing à
  l'emplacement configuré.
- **Hors périmètre** : authentification à deux facteurs, sauf
  exigence NFR contraire.
- **Critères** : à écrire.

### US-XX — <titre court de la capacité>

- **Récit** : en tant que <rôle>, je veux <capacité>, afin de
  <bénéfice>.
- **Priorité** : indispensable / important / souhaitable.
  **Jalon** : <jalon>.
- **Notes** : contraintes, règles métier, layouts ou composants
  partagés concernés.
- **Hors périmètre** : ce que ce récit ne couvre pas.
- **Critères** : identifiants AC rattachés.

## Récits écartés ou reportés

| Id | Récit | Raison | Décision datée |
| --- | --- | --- | --- |
| US-XX | <récit> | Hors périmètre initial | <date> |

Garder la trace des renoncements évite de les rediscuter à
chaque jalon ; un récit reporté peut revenir par décision écrite.

## Questions ouvertes

- <Question métier en attente d'arbitrage, avec les options.>
  Les questions bloquantes deviennent des issues `question` ;
  aucun récit ne repose sur une hypothèse silencieuse.
