# Template compagnon — Compte utilisateur (PHP sans framework)

> Statut : draft / experimental. Squelette non testé en production :
> audit sécurité du projet créé indispensable avant ouverture réelle.

## Ce que c'est

Module compte utilisateur **fusionnable dans `apps/web/`** d'un
projet créé avec le template `php-vanilla` : inscription légère,
connexion, profil, réinitialisation de mot de passe, sessions
sécurisées et protection CSRF. Il applique les conventions
`user-identity`, `anti-phishing-memo` et `authentication`.

## Fusion dans un projet existant

Copier le contenu de ce dossier (hors ce README) par-dessus
`apps/web/`, **sans écraser** : génération non destructive, feu
vert humain avant fusion, diff relu fichier par fichier.

```text
apps/web/
  config/user-account.php        réglages du module
  config/routes.user-account.php routes à inclure depuis routes.php
  src/Entity/User.php
  src/Repository/UserRepository.php
  src/Service/AuthService.php
  src/Service/PasswordResetService.php
  src/Service/Mailer.php         interface, implémentation au projet
  src/Security/Csrf.php
  src/Security/Session.php
  src/Controller/AuthController.php
  src/Controller/ProfileController.php
  views/pages/site/auth/…  views/pages/site/profile/…  views/emails/…
  views/components/memo-alert-bar/memo-alert-bar.php
  database/migrations/001_create_users.sql
```

Branchement : dans `config/routes.php`, inclure le fichier de
routes du module ; dans le layout principal, afficher la barre
d'alerte mémo pour l'utilisateur connecté (voir plus bas).

## Règles appliquées

1. **Login = adresse e-mail unique**, quelle que soit la stack :
   normalisée en minuscules, unicité en base (`UNIQUE`), jamais
   de nom d'utilisateur séparé.
2. **Mot de passe** : jamais en clair, `password_hash()` /
   `password_verify()` (algorithme par défaut de la version PHP
   choisie), rehash transparent si l'algorithme évolue.
3. **Mémo anti-phishing** : champ texte de l'entité `User`,
   terme connu du seul utilisateur, retranscrit dans **tous**
   les e-mails de l'application (début ou fin, configurable par
   projet dans `config/user-account.php`). Renseigné dans
   l'espace profil ; tant qu'il est vide, une barre d'alerte
   s'affiche pour l'utilisateur connecté. Jamais demandé à
   l'inscription (inscription légère), jamais accepté comme
   preuve d'identité.
4. **Genre optionnel**, seulement si l'application le demande
   (réglage `gender_enabled`) : liste élargie `femme`, `homme`,
   `non-binaire`, `autre`, `je-prefere-ne-pas-repondre` —
   jamais obligatoire, jamais déduit.
5. **Inscription légère** : e-mail + mot de passe, rien d'autre
   d'obligatoire ; le reste se complète dans le profil.
6. **Réinitialisation** : jeton aléatoire envoyé par e-mail,
   seul son **hash** est stocké, expiration courte
   (configurable), usage unique, réponse identique que le compte
   existe ou non (pas d'énumération d'e-mails).
7. **CSRF** : jeton par session sur tous les formulaires POST,
   vérifié en temps constant (`hash_equals`).
8. **Sessions sécurisées** : cookie `HttpOnly`, `SameSite=Lax`,
   `Secure` dès que HTTPS, régénération d'identifiant à la
   connexion et après reset, expiration d'inactivité.

## Base de données

`database/migrations/001_create_users.sql` est un SQL **générique**
(table `users`, index unique sur l'e-mail, table des jetons de
reset) : adapter les types au moteur choisi à l'interview
(PostgreSQL, MySQL/MariaDB, SQLite) sans changer les noms de
colonnes du module. Le repository utilise PDO avec requêtes
préparées uniquement.

## E-mails

`views/emails/layout.php` retranscrit le mémo à la position
configurée (`memo_position` : `start` ou `end`). Si le mémo est
vide, l'e-mail le signale explicitement (« vous n'avez pas encore
défini votre mémo ») plutôt que de laisser un blanc imitable.
L'envoi passe par l'interface `Mailer` : le projet branche son
transport (**SMTP configurable** par l'environnement, **aucune
donnée d'accès dans le projet**) et un **transport simulé** pour les
tests. Mode démo/fictif : comptes signalés fictifs dans le README et
les logs, jamais de message technique public (« SMTP non configuré »
ne s'affiche pas au visiteur, même en démo) : message public neutre,
détail dans les logs et le README.

## Décisions d'interview à enregistrer

Moteur de base de données, durée du jeton de reset, position du
mémo dans les e-mails, genre activé ou non, confirmation
d'e-mail à l'inscription ou non, politique de mot de passe
(longueur minimale selon ASVS/NIST et sensibilité du projet).

## Limites

Pas de rôles/permissions fins, pas de 2FA, pas d'OAuth : les
ajouter au projet si l'interview les demande, sans affaiblir les
règles ci-dessus. Limitation de débit (login, reset) à brancher
au niveau projet/serveur. Aucun secret ici : `.env.example` du
template de base reçoit les clés mail/base, valeurs vides.
