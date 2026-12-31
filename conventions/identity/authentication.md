---
name: authentication
description: Authentification et autorisation
status: draft
maturity: experimental
---

# Authentification et autorisation

## 1. Objectif et périmètre

Ce document définit les conventions communes d'authentification
et d'autorisation des projets qui adoptent les conventions du
dépôt `agentic-resources`.

Il couvre :

- L'identifiant de connexion : la règle maison « login =
  adresse e-mail unique » et son application concrète.
- Le cycle de vie du compte : inscription, vérification,
  récupération, changement d'e-mail.
- Les mots de passe, la MFA, les sessions et les jetons.
- Le modèle d'autorisation : rôles, permissions, scopes,
  séparation des tâches, élévation temporaire, recertification.
- Le champ mémo anti-phishing obligatoire, valeur facultative, mention si vide pour les utilisateurs.

Il ne couvre pas :

- La modélisation de l'entité utilisateur elle-même (champs,
  statut, horodatages, phrase anti-phishing personnalisée) :
  voir `conventions/identity/user.md`, qui fait foi sur le
  modèle. La présente convention s'y articule sans le répéter.
- L'hygiène des secrets du dépôt et des environnements : voir
  `policies/security/secrets-hygiene.md`.
- La sécurité applicative générale (journaux, dépendances,
  RGPD, incidents) : voir
  `policies/security/application-security-baseline.md`.

Ces règles sont indépendantes du langage, du framework et du
mécanisme d'authentification choisi. La section 13 donne les
transpositions par stack sans dupliquer la règle.

Toute exception à une règle obligatoire doit être explicitement
validée par le responsable du projet et consignée comme décision.

## 2. Règle maison : le login est l'adresse e-mail, unique

Pour une entité `User`, quelle que soit la technologie ou le
framework, l'identifiant de connexion (login / username) est
l'adresse e-mail de l'utilisateur, et elle est unique.

Conséquences directes :

- Il n'existe pas de champ `username` distinct servant à se
  connecter. Si le produit affiche un nom public ou un pseudo,
  c'est un champ d'affichage (`display_name` ou équivalent),
  jamais un identifiant de connexion.
- Pas de connexion par numéro de téléphone, par identifiant
  technique ou par identifiant métier, sauf exception validée.
- Un même e-mail ne peut pas désigner deux comptes, y compris
  après désactivation de l'un d'eux : la réutilisation d'un
  e-mail libéré est une décision explicite du projet, jamais
  un effet de bord silencieux (voir section 6.4).
- Les écrans de connexion demandent « adresse e-mail », pas
  « identifiant » : le vocabulaire de l'interface doit refléter
  la règle pour ne pas créer d'ambiguïté chez l'utilisateur.

La modélisation du champ `email` (obligatoire, unique, format
valide) est définie dans `conventions/identity/user.md` §4.
La présente convention définit comment cet e-mail sert à
s'authentifier.

## 3. E-mail de connexion vs identifiant technique interne

Deux identifiants coexistent et ne doivent jamais être confondus :

| Identifiant | Rôle | Propriétés |
|---|---|---|
| `id` technique | Clé interne, relations entre entités | Stable, non modifiable, indépendant des données personnelles (voir user.md §3) |
| `email` | Identifiant de connexion, contact | Unique, modifiable sous contrôle, donnée personnelle |

Règles :

- Les relations métier (auteur, propriétaire, attribution de
  rôle…) référencent toujours l'`id` technique, jamais
  l'e-mail : un changement d'e-mail ne doit casser aucune
  relation.
- L'e-mail n'apparaît pas dans les URLs publiques, les
  identifiants de ressources exposés ou les clés d'API : c'est
  une donnée personnelle, pas un identifiant public.
- Dans les jetons et les sessions, le sujet (`sub`) est l'`id`
  technique ; l'e-mail peut y figurer comme revendication
  informative, jamais comme clé de résolution du compte.
- Les journaux d'audit enregistrent l'`id` technique ; l'e-mail
  n'y est consigné que si la finalité l'exige (voir la baseline
  sécurité, section journaux).

## 4. Normalisation de l'e-mail

L'unicité n'a de sens que sur une forme canonique. Toute adresse
reçue (inscription, connexion, changement, récupération) passe
par la même fonction de normalisation avant recherche ou
stockage.

Forme canonique de référence :

1. Supprimer les espaces en début et fin de chaîne.
2. Passer l'ensemble en minuscules. La partie locale est en
   théorie sensible à la casse selon les RFC, mais en pratique
   aucun fournisseur grand public ne la distingue : traiter
   `Prenom.Nom@Exemple.fr` et `prenom.nom@exemple.fr` comme la
   même adresse évite les comptes doublons et les confusions.
3. Normaliser l'encodage Unicode (NFC) si le projet accepte des
   adresses internationalisées ; à défaut, refuser proprement
   les caractères non ASCII plutôt que de les stocker de façon
   incohérente.
4. Refuser toute adresse contenant des espaces internes, des
   caractères de contrôle ou plusieurs `@`.

Ce qu'il ne faut pas faire :

- Ne pas appliquer de transformations propres à un fournisseur
  (suppression des points ou des suffixes `+alias`) : ces règles
  ne valent que pour ce fournisseur et créeraient des collisions
  ou des refus injustifiés ailleurs. `prenom+test@exemple.fr`
  et `prenom@exemple.fr` sont deux adresses distinctes au sens
  de l'unicité, même si elles aboutissent à la même boîte.
- Ne pas « corriger » silencieusement une adresse saisie
  (domaine deviné, faute supposée) : signaler, laisser
  l'utilisateur corriger.

Stockage :

- Stocker la forme canonique normalisée ; c'est elle qui porte
  la contrainte d'unicité.
- Si le produit veut afficher l'adresse telle que saisie
  (casse d'origine), conserver un champ d'affichage séparé ;
  il ne sert ni à la recherche ni à l'unicité.
- La validation de format est nécessaire mais pas suffisante :
  seule la vérification de propriété (section 6.1) prouve que
  l'adresse appartient à l'utilisateur.

## 5. Unicité en base de données

L'unicité est garantie par la base, pas seulement par le code
applicatif :

- Contrainte `UNIQUE` sur la colonne portant la forme canonique
  normalisée. Une vérification applicative préalable améliore
  le message d'erreur, elle ne remplace jamais la contrainte :
  deux inscriptions simultanées doivent échouer proprement sur
  la contrainte, pas créer deux comptes.
- Si la base distingue la casse (comparaison binaire), la
  normalisation en minuscules avant stockage est ce qui rend
  la contrainte effective ; sinon, utiliser un type ou un
  index insensible à la casse, de façon explicite et testée.
- Les comptes supprimés logiquement (`deleted_at`) : décider
  explicitement si leur e-mail reste réservé ou redevient
  disponible, et aligner la contrainte (index partiel le cas
  échéant) sur cette décision. Ne jamais laisser le comportement
  dépendre d'un défaut du framework.
- **Comptes fictifs de développement (défaut maison)** : les
  fixtures créent `john@doe.com` (admin), `bob@doe.com` (user) et
  `jane@doe.com` (contributrice), mot de passe de développement
  commun `dev-password`, documenté comme tel dans le README.
  Développement uniquement, **jamais en production** ni sur un
  environnement exposé ; suppression/désactivation avant mise en
  production, signalée dans le README.
- Les environnements de test et de démonstration utilisent des
  adresses fictives sur des domaines réservés
  (`@example.com`, `@example.invalid`), jamais de vraies
  adresses personnelles.

## 6. Cycle de vie du compte

### 6.1 Inscription et vérification d'e-mail

- À l'inscription, le compte est créé dans le statut adapté
  (voir user.md §7, typiquement `pending`) et un lien ou code
  de vérification est envoyé à l'adresse saisie.
- La vérification prouve la propriété de l'adresse : elle est
  requise avant l'activation complète du compte et avant toute
  action sensible (paiement, publication, accès à des données
  d'autrui). Un accès limité avant vérification est possible si
  le projet le décide, à condition de le documenter.
- Le jeton de vérification est à usage unique, à durée de vie
  courte (24 h par défaut), stocké sous forme hachée côté
  serveur, et invalidé dès son utilisation ou l'émission d'un
  nouveau.
- **Champs du formulaire de création de compte : question
  obligatoire à l'initialisation** dès qu'il y a des comptes.
  L'inscription reste légère (e-mail + mot de passe par défaut ;
  nom/prénom, date de naissance, genre, adresse, téléphone seulement
  si l'application en a besoin), mais quels champs, lesquels
  obligatoires, se demandent — jamais décidés en silence.
- **Envoi des e-mails de vérification** : serveur **SMTP
  configurable** par l'environnement, **aucune donnée d'accès dans le
  projet** (`.env.dist` clés vides), plus un **transport simulé**
  pour les tests, qui vérifie les parcours sans envoyer de message
  réel. En mode démo/fictif, les comptes de démonstration sont
  signalés fictifs dans le README et les logs, et l'application est
  dite impropre à une exposition réelle tant que la vérification
  réelle n'est pas branchée.
- **Jamais de message d'infrastructure au visiteur**, même en démo :
  pas de « inscription indisponible, SMTP non configuré » en page
  publique. Message public neutre (« L'inscription est
  momentanément indisponible, réessayez plus tard. »), détail
  technique dans les logs et le README.
- La réponse à une inscription avec un e-mail déjà connu ne
  doit pas révéler l'existence du compte (voir section 6.3) :
  message générique côté écran, et si l'adresse est déjà
  enregistrée, envoi d'un e-mail à son propriétaire l'informant
  de la tentative et lui proposant de se connecter ou de
  réinitialiser son mot de passe.

### 6.2 Connexion

- Échec de connexion : message unique et générique (« adresse
  e-mail ou mot de passe incorrect »), sans distinguer adresse
  inconnue, mot de passe faux ou compte non vérifié, tant que
  l'utilisateur n'a pas prouvé son identité.
- **Rate limit** sur connexion, inscription, réinitialisation
  de mot de passe et tout formulaire public : par adresse
  e-mail et par adresse IP, délais progressifs ; verrouillage
  temporaire après un nombre d'échecs défini par le projet,
  sans verrouillage définitif exploitable pour nuire à autrui
  (déni de service ciblé). **Captcha seulement en escalade**
  (abus avéré / seuil dépassé), jamais en première ligne.
- Un compte `disabled` ne peut pas se connecter ; un compte
  `locked` suit la politique de verrouillage du projet. Les
  transitions de statut sont définies dans user.md §7.

### 6.3 Récupération de compte sans énumération

Inscription, connexion, « mot de passe oublié » et renvoi du
lien de vérification ne doivent jamais permettre de déterminer
si une adresse e-mail correspond à un compte existant :

- Réponses identiques en contenu et, autant que possible, en
  temps de réponse, que le compte existe ou non.
- Formulation type : « Si un compte existe pour cette adresse,
  un e-mail vient d'être envoyé. »
- Le lien de réinitialisation est à usage unique, de courte
  durée (1 h par défaut), stocké haché, et son utilisation
  invalide les autres jetons en attente ainsi que les sessions
  existantes (ou, au minimum, les sessions autres que celle en
  cours, selon la politique du projet).
- La réinitialisation ne contourne pas la MFA : si le compte a
  une MFA active, elle reste exigée après réinitialisation du
  mot de passe, sauf procédure de récupération renforcée
  documentée.
- Aucune question secrète (« nom de votre premier animal ») :
  ce sont des secrets faibles et devinables.

### 6.4 Changement d'e-mail

Le changement d'e-mail change l'identifiant de connexion : c'est
une opération sensible.

1. Exiger une session authentifiée récente (ré-authentification
   si la session est ancienne) et, si la MFA est active, sa
   validation.
2. Normaliser la nouvelle adresse et contrôler son unicité.
3. Envoyer un lien de vérification à la nouvelle adresse ; le
   changement ne prend effet qu'après vérification. L'ancienne
   adresse reste l'identifiant de connexion jusque-là.
4. Notifier l'ancienne adresse du changement (et de son
   annulation possible pendant un délai défini si le projet le
   prévoit), pour détecter une prise de contrôle.
5. Préserver l'`id` technique et toutes les relations.
6. Invalider ou réévaluer les sessions et jetons selon la
   politique de sécurité ; consigner l'opération dans le
   journal d'audit.
7. Décider explicitement du sort de l'ancienne adresse :
   réservée un temps (anti-reprise d'identité) ou libérée.
   Documenter la décision.

Ces étapes complètent user.md §4.2, qui fixe les exigences côté
modèle.

## 7. Mots de passe

- Hachage moderne et lent, avec sel unique par mot de passe :
  Argon2id en premier choix, bcrypt ou scrypt à défaut, via la
  fonction fournie par le framework ou une bibliothèque
  maintenue. Jamais de hachage rapide (MD5, SHA-*) ni de
  chiffrement réversible. Jamais de mot de passe en clair, ni
  en base, ni dans les journaux, ni dans les e-mails.
- Paramètres de coût revus périodiquement ; re-hachage
  transparent à la connexion quand les paramètres ont évolué.
- Politique de composition : longueur minimale de 12 caractères
  recommandée, pas de règles de composition arbitraires
  (majuscule + chiffre + symbole) qui poussent aux motifs
  prévisibles ; autoriser les phrases de passe et le coller
  (gestionnaires de mots de passe) ; longueur maximale généreuse
  (au moins 64 caractères).
- **Mot de passe compromis vérifié à l'inscription et à la
  réinitialisation/recréation** : refus s'il figure dans les
  listes de mots de passe compromis connues. Vérification en
  **k-anonymat** (seul un préfixe du hachage part vers le
  service de contrôle, la comparaison se fait localement) ou
  liste locale : **le mot de passe ne quitte jamais le serveur,
  ni en clair ni en hachage complet**, et n'est jamais journalisé.
  Service de contrôle injoignable : ne pas bloquer l'inscription
  en silence ni accepter sans trace — comportement choisi au
  cadrage (repli liste locale ou acceptation journalisée),
  jamais d'échec muet.
- Aucune expiration périodique forcée sans motif (compromission
  suspectée, changement de rôle sensible) : elle dégrade la
  qualité des mots de passe choisis.
- Les comptes créés par un tiers (invitation, import) ne
  reçoivent jamais de mot de passe initial connu : lien
  d'activation à usage unique permettant de définir le mot de
  passe.

## 8. Authentification multifacteur (MFA)

- **2FA TOTP dans le profil** : proposée à tous les
  utilisateurs, **obligatoire pour l'admin global** (et les
  rôles à privilèges : accès aux données d'autrui, opérations
  financières) dès que le projet dépasse le prototype,
  **optionnelle pour les autres**.
- Facteurs acceptés, par ordre de préférence : clés de sécurité
  et passkeys (WebAuthn), applications TOTP, puis seulement en
  repli les codes par e-mail ou SMS (le SMS est vulnérable à
  l'échange de SIM ; l'e-mail est déjà le canal de récupération).
- **Passkeys optionnelles, en plus du TOTP** (jamais à la place
  sans décision tracée) : question d'initialisation (BOOTSTRAP
  question « Passkeys ») — proposées dès l'initialisation du projet ou
  seulement en **option du profil** une fois le compte créé,
  **défaut option du profil** ; dans les deux cas l'utilisateur
  peut en enregistrer plusieurs, les nommer et les révoquer
  depuis son profil (voir aussi §11bis).
- Codes de secours à usage unique, générés à l'activation,
  stockés hachés, présentés une seule fois à l'utilisateur.
- L'activation, la désactivation et la réinitialisation de la
  MFA sont des opérations sensibles : ré-authentification,
  notification par e-mail, journal d'audit.
- La phrase anti-phishing personnalisée (user.md §5) n'est pas
  un facteur d'authentification et ne remplace jamais la MFA.

## 9. Sessions et jetons

### 9.1 Sessions côté serveur (défaut pour le web)

- Identifiant de session aléatoire, long, opaque, régénéré à la
  connexion et à toute élévation de privilège.
- Cookie : `HttpOnly`, `Secure`, `SameSite=Lax` au minimum
  (`Strict` si le parcours le permet), périmètre de chemin et
  de domaine aussi restreints que possible.
- Durées explicites : expiration par inactivité (par exemple
  30 minutes à quelques heures selon la sensibilité) et durée
  de vie absolue (par exemple 7 à 30 jours). « Se souvenir de
  moi » allonge la durée absolue, il ne la supprime pas.
- Révocation effective : déconnexion, changement de mot de
  passe, changement d'e-mail, désactivation du compte et
  suspicion de compromission invalident les sessions côté
  serveur. Au **changement de mot de passe, toutes les autres
  sessions sont révoquées** (la session courante est régénérée),
  sans exception silencieuse.
- **Appareils connectés au profil** : l'utilisateur voit ses
  sessions actives (appareil/navigateur, dernière activité,
  adresse IP approximative) et peut révoquer chacune ou toutes
  les autres ; imposé dès qu'il y a des comptes, pas une option
  « si le projet le permet ».
- Protection CSRF sur toutes les requêtes modifiant l'état
  lorsqu'un cookie d'authentification est utilisé.

### 9.2 Jetons (API, mobile, intégrations)

- Jetons d'accès à courte durée (minutes à une heure), jetons
  de renouvellement à rotation avec détection de réutilisation
  lorsqu'un renouvellement est nécessaire.
- Un JWT n'est pas une session : il n'est pas révocable par
  nature. Si la révocation immédiate est requise, préférer des
  jetons opaques vérifiés côté serveur, ou assumer et documenter
  le compromis (durée très courte + liste de révocation).
- Vérifier systématiquement signature, émetteur, audience et
  expiration ; refuser l'algorithme `none` et les confusions
  d'algorithme ; clés de signature gérées comme des secrets
  (voir la policy secrets-hygiene) avec procédure de rotation.
- Ne jamais placer de données sensibles ou personnelles
  superflues dans un jeton : il est lisible par son porteur.
- Stockage côté client : jamais de jeton d'accès longue durée
  dans le stockage local d'un navigateur exposé aux scripts ;
  préférer les cookies `HttpOnly` pour le web.

## 10. OAuth2, OIDC et fournisseurs d'identité externes

- OAuth2 est un cadre de délégation d'autorisation ; OpenID
  Connect (OIDC), construit dessus, est le protocole
  d'authentification. Ne pas utiliser un flux OAuth2 « pur »
  comme preuve d'identité.
- Flux par défaut : code d'autorisation avec PKCE, y compris
  pour les clients confidentiels. Flux implicite et flux
  « mot de passe du propriétaire » : interdits pour les
  nouveaux développements.
- **Connexion Google et Apple d'office** dès qu'il y a des
  comptes : ce n'est **pas une question d'initialisation**.
  Clés préparées en variables d'environnement (`.env.dist`
  documenté, aucun secret versionné) ; activation dès que le
  client fournit ses identifiants, sans code mort en attendant.
- L'**e-mail unique reste l'identifiant** : l'e-mail renvoyé
  par le fournisseur n'est accepté que s'il est marqué vérifié
  par lui ; le **rattachement se fait au même utilisateur**
  (compte local de même e-mail) après preuve supplémentaire
  (connexion locale ou lien de vérification) — **jamais de
  doublon ni de fusion silencieuse**.
- La règle maison s'applique aussi en fédération : le compte
  local reste identifié par son e-mail unique ; l'identifiant
  du fournisseur (`sub`) est stocké comme liaison externe,
  pas comme login.
- Décider explicitement si un compte peut n'avoir aucun mot de
  passe local (fédération seule) et comment il récupère l'accès
  si le fournisseur disparaît.

## 11. Autorisation : rôles, permissions, scopes

### 11.1 Modèle

- **Permission** : le droit d'effectuer une action précise sur
  une ressource précise (`facture:valider`, `utilisateur:inviter`).
  C'est l'unité que le code vérifie.
- **Rôle** : un regroupement nommé de permissions, attribué à
  des utilisateurs (`comptable`, `administrateur`). Les rôles
  servent à administrer, pas à coder en dur des vérifications :
  le code teste une permission, jamais un nom de rôle.
- **Scope** : la portée d'un droit (organisation, équipe,
  établissement, ses propres données uniquement). Une permission
  sans scope clair est une faille en attente : « peut consulter
  les factures » doit toujours répondre à « de qui ? ».

Règles :

- Refus par défaut : tout ce qui n'est pas explicitement permis
  est interdit. Les vérifications se font côté serveur, à chaque
  requête, jamais uniquement dans l'interface.
- Distinguer rôle métier (ce que la personne fait dans
  l'organisation) et rôle technique (ce que le système autorise) :
  la correspondance est documentée, pas implicite.
- La source de vérité des attributions est unique et
  identifiable (base de données du projet ou fournisseur
  d'identité), jamais dispersée entre code, configuration et
  mémoire des développeurs.
- Les attributions référencent l'`id` technique de
  l'utilisateur, jamais son e-mail.
- Toute attribution, retrait ou modification de rôle sensible
  est journalisée (qui, quoi, quand, par qui) et, pour les
  rôles à privilèges, notifiée à l'intéressé.
- Les droits effectifs d'un utilisateur doivent pouvoir être
  affichés et expliqués (écran d'administration, export) :
  un droit qu'on ne peut pas lister est un droit qu'on ne
  contrôle pas.

### 11.2 Séparation des tâches

- Les actions sensibles enchaînées (demander / approuver /
  exécuter, créer / valider un paiement, modifier / publier)
  ne doivent pas pouvoir être accomplies par une seule personne
  lorsque l'enjeu le justifie : définir les incompatibilités de
  rôles et les faire respecter par le système, pas par la
  procédure seule.
- Le compte qui administre les droits ne doit pas être le compte
  d'usage quotidien de la même personne : comptes
  d'administration séparés, utilisés ponctuellement.
- Aucun compte partagé entre plusieurs personnes : chaque action
  doit être attribuable à un `id` technique unique.

### 11.3 Élévation temporaire

- Un privilège élevé permanent est un risque permanent :
  préférer l'élévation temporaire (demande motivée, durée
  bornée en heures ou en jours, expiration automatique) pour
  les opérations exceptionnelles : accès support aux données
  d'un client, intervention en production, export massif.
- L'élévation est journalisée, visible par les administrateurs,
  et révocable immédiatement. Elle ne se renouvelle pas en
  silence.
- En mode dégradé (fournisseur d'identité indisponible, incident),
  les accès de secours (« break-glass ») sont définis à
  l'avance : procédure, comptes concernés, alerte automatique
  à l'utilisation, revue après coup obligatoire.

### 11.4 Recertification des accès

- Revue périodique des attributions : au moins trimestrielle
  pour les rôles à privilèges, au moins annuelle pour les
  autres, ou à chaque changement d'organisation.
- La revue porte sur les personnes (toujours présentes ? toujours
  ce rôle ?), les comptes dormants, les élévations expirées non
  retirées et les comptes de service.
- Le départ d'une personne entraîne la désactivation immédiate
  de son compte et la révocation de ses sessions et jetons ;
  la procédure est écrite et testée, pas improvisée.
- Les comptes de service et clés d'API ont un propriétaire
  nommé, une portée minimale et une date de revue ; ils ne
  sont pas des comptes utilisateurs déguisés et ne sont pas
  soumis à la règle « login = e-mail » d'une personne, mais
  leur identité reste unique et traçable.

### 11.5 Niveau d'assurance selon le projet

Déclarer un niveau cible OWASP ASVS selon le projet (L1 minimum
dès qu'il y a des comptes, L2 dès données personnelles sensibles,
L3 cas critiques ; un site statique sans compte n'a pas de niveau
à déclarer). NIST SP 800-63B-4 et ASVS sont validés comme
références, pas imposés en bloc partout.

**Tests d'autorisation imposés** dès qu'il y a des comptes : un
utilisateur ne lit, ne modifie et ne supprime **jamais** les
données d'un autre (IDOR) — chaque ressource possédée est testée
avec un second compte qui tente l'accès direct par identifiant
(lecture, modification, suppression, export, pièce jointe),
réponse refusée sans fuite d'existence si le projet l'exige.
Isolation multi-tenant testée de même quand applicable. Tests
**découpés par domaine** (un fichier par domaine métier, miroir
du code), jamais un fichier fourre-tout ; un nouveau domaine
avec des données possédées arrive avec ses tests d'autorisation.

## 11bis. Mots de passe et passkeys (NIST SP 800-63B-4)

- Longueur : 15 caractères minimum en facteur unique, 8 si MFA ;
  pas de règles de composition arbitraires, pas d'expiration
  périodique.
- Blocklist des mots de passe compromis obligatoire
  (vérification par préfixe de hachage), coller/autofill et
  gestionnaires autorisés, Unicode NFC.
- Hachage Argon2id aux paramètres OWASP ; piège bcrypt 72 octets
  nommé si bcrypt est imposé par la stack.
- **Passkeys = facteur primaire résistant au phishing**, pas un
  second facteur (synchronisées ≈ AAL2, liées à l'appareil
  ≈ AAL3) : cérémonie d'enregistrement, conditional UI
  (`autocomplete="username webauthn"`), révocation, récupération.
  C'est la vraie réponse anti-phishing, devant tout mémo.
- Liens de vérification/reset : les scanners anti-spam
  pré-cliquent ; page de confirmation intermédiaire ou code,
  liaison au navigateur d'origine, magic links traités
  explicitement, step-up pour les opérations sensibles.
- Sessions : cookie `__Host-`, bornes idle/absolue selon
  sensibilité, détection de credential stuffing.

## 12. Mémo anti-phishing

Tout projet comportant des comptes utilisateurs implémente le
mémo anti-phishing : champ texte de l'entité User, renseigné
dans l'espace profil une fois identifié, retranscrit dans chaque
e-mail sortant (emplacement configurable par projet), mention
explicite si vide, jamais un authentifiant. Conception complète :
`conventions/identity/anti-phishing-memo.md`.

## 13. Transpositions par stack

La règle est unique ; seule sa mise en œuvre change. Dans tous
les cas : normalisation centralisée dans une seule fonction ou
un seul service, contrainte d'unicité en base, recherche du
compte par l'e-mail normalisé.

### 13.1 Symfony (PHP)

- Entité `User` implémentant `UserInterface` : le champ `email`
  porte `#[ORM\Column(unique: true)]` et `getUserIdentifier()`
  retourne l'e-mail normalisé. Ne pas ajouter de champ
  `username`.
- Configurer le provider de sécurité sur la propriété `email`
  et le hacheur moderne par défaut (`auto`, Argon2id selon
  l'environnement) ; vérifier le hacheur effectif en production.
- Normalisation dans un listener ou un service dédié appliqué à
  l'inscription, au changement d'e-mail et à la connexion, pas
  dans le seul formulaire.
- Rôles Symfony (`ROLE_*`) : les traiter comme des rôles
  techniques et vérifier des permissions métier via les voters
  plutôt que des noms de rôles dispersés dans le code.

### 13.2 Node.js

- Schéma de validation unique pour l'e-mail (normalisation +
  format) partagé entre inscription, connexion et changement.
- Contrainte unique sur la colonne ou l'index correspondant à
  l'e-mail normalisé (SQL ou MongoDB) ; gérer l'erreur de
  violation d'unicité comme un cas normal, sans énumération.
- Bibliothèque d'authentification maintenue plutôt qu'un
  mécanisme maison ; hachage Argon2id ou bcrypt via la
  bibliothèque prévue à cet effet.
- Sessions ou jetons selon la section 9 ; cookies `HttpOnly`
  pour le web, jamais de jeton longue durée en stockage local.

### 13.3 Go

- Normalisation dans un type ou une fonction du domaine
  (`NormalizeEmail`) utilisée par tous les points d'entrée ;
  le reste du code ne manipule que des adresses normalisées.
- Contrainte `UNIQUE` dans le schéma SQL ; l'erreur de
  contrainte est traduite en réponse générique.
- Hachage Argon2id (`golang.org/x/crypto/argon2`) ou bcrypt
  (`golang.org/x/crypto/bcrypt`) avec paramètres explicites et
  testés.
- Middleware d'autorisation vérifiant des permissions, pas des
  rôles, avec le scope résolu avant l'accès aux données.

### 13.4 Angular (côté formulaire)

- Le champ de connexion est un champ e-mail : `type="email"`,
  `autocomplete="email"`, libellé « Adresse e-mail ». Le champ
  mot de passe porte `autocomplete="current-password"` (ou
  `new-password` à l'inscription et au changement) pour
  fonctionner avec les gestionnaires de mots de passe.
- Validation de format côté client pour le confort, jamais
  comme garantie : le serveur revalide et normalise. Ne pas
  transformer l'adresse côté client au-delà de la suppression
  des espaces de bord, pour ne pas diverger de la règle serveur.
- Messages d'erreur génériques alignés sur la section 6.2 :
  l'interface ne doit pas réintroduire l'énumération que le
  serveur évite.
- Aucune décision d'autorisation dans le front : masquer un
  bouton est du confort, le serveur reste seul juge.

## 14. Application par les agents IA

Lorsqu'un agent crée ou modifie une authentification :

1. Lire la présente convention et `conventions/identity/user.md`.
2. Examiner le modèle utilisateur et le mécanisme existants.
3. Vérifier que le login est l'e-mail unique normalisé, sans
   champ `username` de connexion.
4. Vérifier la contrainte d'unicité en base et la fonction de
   normalisation unique.
5. Vérifier l'absence d'énumération de comptes sur
   l'inscription, la connexion et la récupération.
6. Vérifier hachage, sessions/jetons, MFA et journalisation
   selon les sections 7 à 9.
7. Vérifier que les autorisations testent des permissions avec
   scope, côté serveur, en refus par défaut.
8. Vérifier la présence du mémo anti-phishing et de ses
   emplacements d'affichage.
9. Tester les cas limites : doublons de casse, espaces,
   changement d'e-mail, jetons expirés ou réutilisés, comptes
   désactivés.

Les agents signalent toute contradiction avec ces règles et ne
modifient pas un mécanisme d'authentification existant sans
analyser les conséquences sur les comptes et les sessions en
cours.

## 15. Validation

Avant de livrer une implémentation :

- Unicité de l'e-mail normalisé garantie par la base, testée en
  concurrence.
- Aucun parcours ne révèle l'existence d'un compte.
- Mots de passe hachés avec un algorithme moderne, paramètres
  vérifiés.
- Sessions révocables, cookies durcis, CSRF couvert le cas
  échéant.
- Permissions vérifiées côté serveur, refus par défaut, scopes
  explicites.
- Élévations temporaires expirant automatiquement et
  journalisées.
- Mémo anti-phishing présent, adapté au projet, accessible
  depuis les emplacements retenus.
- Procédure de départ d'une personne et de recertification
  écrites.

## 16. Évolution

Ces conventions sont maintenues dans `agentic-resources`. Toute
modification est documentée, préserve autant que possible la
compatibilité et prévoit la migration des comptes existants si
nécessaire. Les projets existants ne sont pas modifiés
automatiquement lors d'une évolution de ces conventions.

## Hachage, genre, force du mot de passe

Hachage **Argon2id** partout où la stack le permet ; bcrypt seulement en écart tracé. Genre optionnel : femme, homme, non-binaire, autre (**champ libre si « autre »**), je préfère ne pas répondre. **Indicateur de force de mot de passe** à l'inscription et à la recréation/réinitialisation : évaluation côté client (type zxcvbn), jauge + libellé, modèle https://bitwarden.com/password-strength/ ; jamais d'envoi du mot de passe à un tiers pour évaluation. Fixtures de dev : `john@doe.com`, `bob@doe.com`, `jane@doe.com`, `dev-password`, dev uniquement.

## Protection des données personnelles

Question posée à l'initialisation (BOOTSTRAP, question « Protection des données personnelles ») :
**défaut oui recommandé dès qu'il y a des comptes
utilisateurs**, sans objet si le projet ne collecte aucune
donnée personnelle. Le modèle distingue trois catégories —
on ne traite pas toutes les données de la même façon, et le
hachage systématique de toutes les informations est
explicitement écarté : irréversible, il rendrait
l'application inutilisable (impossible de relire un e-mail
pour écrire à l'utilisateur, d'afficher son nom, etc.).

1. **Secrets jamais relus** — mot de passe, codes de secours,
   clés API : **hachage Argon2id** (§7, §8), jamais de
   chiffrement réversible ni de clair. On vérifie une valeur
   présentée, on ne la retrouve jamais.
2. **Données personnelles relues** — e-mail, nom, adresse,
   téléphone, mémo anti-phishing (§12) : **chiffrement au
   repos, champ par champ**, avec une **clé hors base**
   (variable d'environnement ou coffre de secrets, jamais
   dans la base ni dans le dépôt). Une base fuitée seule est
   alors illisible. Chiffrer champ par champ, pas la base
   entière : les données non personnelles restent
   interrogeables normalement.
3. **Recherche sur données chiffrées** — pour retrouver un
   compte sans stocker l'e-mail en clair : **index aveugle**,
   c'est-à-dire un **HMAC de l'e-mail normalisé** (§4) stocké
   à côté du champ chiffré, avec sa propre clé (ou une clé
   dérivée distincte). La connexion calcule le HMAC de
   l'e-mail saisi et cherche par égalité ; l'unicité (§5) se
   porte sur cet index. Même principe, au cas par cas, pour
   tout autre champ devant être retrouvé par égalité exacte.

Règles associées :

- **Minimisation** : ne collecter que les données
  personnelles nécessaires au service ; chaque champ
  personnel ajouté se justifie, et ce qui n'est pas collecté
  n'a pas à être protégé.
- **Clé perdue = données perdues** : le chiffrement est réel,
  il n'y a pas de porte de secours. Prévoir dès le départ
  une **sauvegarde séparée de la clé** (hors base, hors
  dépôt, accès restreint) et une **rotation prévue** :
  versionner la clé, pouvoir rechiffrer les champs avec la
  nouvelle clé sans interruption, puis retirer l'ancienne.
- **Limites assumées** : pas de tri ni de recherche plein
  texte sur les champs chiffrés (l'index aveugle ne donne
  que l'égalité exacte) ; un besoin de recherche riche sur
  des données personnelles se tranche explicitement, il ne
  justifie pas de repasser en clair en silence.
- Les journaux, exports et sauvegardes ne contiennent pas
  les données personnelles en clair ; une sauvegarde de la
  base et la clé ne voyagent jamais ensemble.

## Alerte de nouvelle connexion

- À chaque connexion réussie depuis un **nouvel appareil ou un
  contexte inhabituel** (nouveau navigateur, nouveau pays ou
  réseau, première connexion après réinitialisation) : **e-mail
  d'alerte** à l'utilisateur, avec date/heure, appareil et
  localisation approximative, et la consigne « si ce n'était pas
  vous » (changer le mot de passe, révoquer les sessions depuis
  le profil, §9.1).
- L'alerte porte le **mémo anti-phishing** de l'utilisateur comme
  tout e-mail sortant (§12) : c'est l'e-mail qu'un attaquant
  imiterait, il doit être reconnaissable.
- Pas d'alerte à chaque connexion habituelle (fatigue d'alerte =
  alertes ignorées) ; seuil et critères du « nouveau » configurables
  par projet, journalisés dans l'audit. Connexions échouées
  répétées : rate limit et captcha en escalade (socle back),
  alerte seulement si le compte finit par être atteint.
