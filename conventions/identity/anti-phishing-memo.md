---
name: anti-phishing-memo
description: Champ mémo anti-phishing de l'entité User, retranscrit dans chaque e-mail sortant ; emplacement configurable par projet.
status: draft
maturity: experimental
---

# Convention — Mémo anti-phishing (champ User + e-mails)

## Mécanisme

L'entité `User` porte un champ texte **mémo anti-phishing** : un
mot ou terme que seul l'utilisateur connaît, renseigné par lui
une fois identifié, dans son **espace profil**. Ce n'est pas un
mot de passe. **Chaque e-mail envoyé par l'application retranscrit
ce terme**, pour que l'utilisateur vérifie que le mail vient bien
de l'application : absent ou différent = ne pas cliquer, signaler.

C'est une défense en profondeur, pas un pilier : elle ne vaut que
couplée à SPF/DKIM/DMARC alignés, un domaine d'envoi unique et
stable, et des passkeys quand le projet les propose.

## Champ et stockage

- Champ texte sur `User` (par exemple `anti_phishing_memo`),
  longueur bornée, échappement systématique à l'affichage.
- Le terme doit être relu en clair pour être retranscrit : **pas
  de hachage**. Chiffrement au repos (chiffrement applicatif ou
  colonne chiffrée), accès restreint, jamais dans les journaux,
  jamais exposé par une API publique, exclu des exports et des
  sauvegardes partagées.
- Donnée personnelle sensible : droit d'accès et d'effacement
  applicables, finalité unique (reconnaissance des e-mails).

## Saisie : profil, pas inscription

- **Inscription légère** : e-mail et mot de passe par défaut ;
  nom/prénom, date de naissance, genre, adresse, téléphone
  seulement si l'application en a besoin. Le mémo n'est pas
  demandé à l'inscription, sauf cas particulier justifié par
  l'application.
- Une fois identifié, l'utilisateur voit le champ dans son espace
  profil, et une **barre d'alerte sympathique** tant qu'il n'est
  pas renseigné (« Renseignez votre mémo anti-phishing pour
  reconnaître nos e-mails »), sans bloquer l'usage.
- Modification uniquement depuis le compte authentifié, avec
  ré-authentification (step-up) ; jamais demandé par e-mail ni
  via un lien. L'ancien terme n'est jamais renvoyé par e-mail ;
  la confirmation du changement part avec le **nouveau** terme et
  signale le changement sans révéler l'ancien.

## E-mails sortants

- Présence dans **tous** les e-mails sortants sans exception
  (transactionnels, alertes, réinitialisation), y compris la
  version texte brut. Un seul e-mail légitime sans mémo détruit
  le réflexe.
- **Emplacement configurable par projet** (début ou fin d'e-mail),
  choisi une fois, constant ensuite, encadré et formulé pour
  apprendre le réflexe : « Votre mémo anti-phishing : … — si ce
  terme est absent ou différent, ne cliquez pas. »
  Recommandation par défaut : en haut, visible avant tout contenu
  et tout lien.
- Champ vide : mention explicite plutôt que rien (« Vous n'avez
  pas encore défini votre mémo anti-phishing ; définissez-le
  depuis votre compte »), sinon l'absence ne signale rien.

## Jamais un authentifiant

Le terme n'authentifie rien, ne remplace ni mot de passe ni MFA,
n'est jamais demandé en saisie pour se connecter ou valider une
opération. Le dire dans l'interface, sinon on entraîne
l'utilisateur à le divulguer.

## Limites honnêtes

Habituation (on cesse de vérifier), terme rejouable s'il fuite
(boîte mail compromise, capture d'écran), confiance entraînée
dans le contenu d'un e-mail. Documenter ces limites dans le
projet ; ne jamais présenter le mémo comme une garantie.
