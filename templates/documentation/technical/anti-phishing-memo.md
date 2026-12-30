# Mémo anti-phishing — gabarit

> Gabarit de la bibliothèque `agentic-resources`, imposé par
> `conventions/identity/authentication.md` §12 : tout projet
> avec des comptes utilisateurs fournit ce mémo à ses
> utilisateurs, adapté à l'application.
>
> La partie A s'adresse à l'équipe projet et ne se publie pas.
> La partie B est le texte destiné aux utilisateurs finaux :
> remplacer les placeholders entre crochets, adapter le ton,
> puis publier.

## Partie A — Pour l'équipe projet (ne pas publier)

### A.1 Objectif

Donner aux utilisateurs les moyens de reconnaître une tentative
d'hameçonnage (phishing) visant l'application — faux e-mail,
faux site, faux message — et de réagir correctement, sans
vocabulaire technique et sans les culpabiliser.

Le mémo ne remplace ni les protections techniques (MFA,
vérification du domaine, phrase anti-phishing personnalisée
voir `conventions/identity/user.md` §5), ni la vigilance de
l'équipe sur ses propres e-mails : il n'est crédible que si les
communications légitimes du projet respectent ce qu'il annonce.

### A.2 Emplacements d'affichage recommandés

Combiner plusieurs emplacements, selon la nature du projet :

| Emplacement | Rôle |
|---|---|
| Page d'aide / centre de sécurité, accessible sans connexion | Référence permanente, lien partageable, consultable même si le compte est compromis |
| E-mail de bienvenue (après vérification de l'adresse) | Premier contact, au moment où l'utilisateur apprend à reconnaître les e-mails légitimes |
| Écran de connexion (lien discret « Un doute sur un message reçu ? ») | Au moment précis où l'utilisateur risque de saisir ses identifiants sur un faux site |
| Première connexion (présentation courte, refermable) | Sensibilisation initiale sans bloquer l'usage |
| Paramètres du compte, section sécurité | À côté de la MFA et de la phrase anti-phishing personnalisée |
| Rappel périodique léger (lettre d'information, bannière ponctuelle) | Entretien de la vigilance, sans spam |
| Après un incident ou une campagne d'hameçonnage ciblant les utilisateurs | Réaction immédiate, avec la description de la tentative en cours |

Au minimum : la page d'aide publique et le lien depuis l'écran
de connexion. Le reste est arbitré par le responsable du projet
selon le public et la sensibilité des données.

### A.3 Adaptation au projet

À remplacer systématiquement :

- `[nom de l'application]` : le nom sous lequel les utilisateurs
  connaissent le service.
- `[domaine officiel]` : le domaine exact du site et des
  e-mails légitimes (par exemple `exemple.fr`). Si plusieurs
  domaines légitimes existent (site, e-mails, aide), les lister
  tous, et eux seuls.
- `[contact de signalement]` : adresse e-mail ou formulaire
  dédié au signalement, effectivement lu par quelqu'un, avec
  un délai de réponse annoncé si possible.
- `[délai / canal d'assistance]` : comment joindre l'assistance
  en cas de compte compromis.

À vérifier avant publication :

- Chaque affirmation « nous ne vous demanderons jamais… » est
  vraie pour tous les e-mails et écrans réels du projet,
  y compris ceux des prestataires (paiement, envoi d'e-mails,
  support). Un seul contre-exemple détruit la crédibilité du
  mémo et apprend aux utilisateurs à obéir aux faux messages.
- Les exemples de signes frauduleux correspondent aux canaux
  réellement utilisés par le projet (e-mail, SMS, messagerie,
  réseaux sociaux) ; retirer les canaux non utilisés, ajouter
  ceux qui le sont.
- Si le projet utilise la phrase anti-phishing personnalisée,
  expliquer où elle apparaît (par exemple dans les e-mails de
  sécurité) et ce que son absence signifie ; sinon, retirer
  la rubrique correspondante.
- Le texte est relu par une personne non technique du public
  visé, ou à défaut à voix haute : toute phrase qui exige une
  connaissance technique est réécrite.

### A.4 Questions ouvertes à trancher par le responsable du projet

Ces questions relèvent de chaque projet ; le gabarit propose
une première version raisonnable, pas une réponse définitive.

1. **Périmètre des utilisateurs** : le mémo vise-t-il tous les
   utilisateurs, ou des versions distinctes sont-elles
   nécessaires (clients, administrateurs, partenaires) avec des
   risques différents ?
2. **Canaux couverts** : e-mail seul, ou aussi SMS, appels,
   messageries et réseaux sociaux ? Le projet envoie-t-il
   réellement des SMS ou des messages sur ces canaux ?
3. **Emplacements retenus** : lesquels, parmi la liste A.2, et
   qui est responsable de leur mise à jour ?
4. **Moments d'affichage** : inscription, première connexion,
   rappel périodique (à quelle fréquence ?), après incident —
   lesquels sont automatisés, lesquels sont manuels ?
5. **Ton et langue(s)** : vouvoiement ou tutoiement, langues
   proposées, niveau de lecture visé, accessibilité (version
   audio, gros caractères) ?
6. **Canal de signalement** : adresse dédiée, formulaire,
   bouton dans l'application ? Qui lit les signalements, sous
   quel délai, et quelle réponse est faite à l'utilisateur ?
7. **Adaptation par domaine métier** : quels risques
   spécifiques au secteur faut-il nommer (fausse facture,
   faux rendez-vous, fausse livraison, faux remboursement…) ?
8. **Phrase anti-phishing personnalisée** : le projet
   l'affiche-t-il, où, et le mémo doit-il l'expliquer ?
9. **Cohérence des e-mails légitimes** : qui relit les nouveaux
   e-mails transactionnels au regard du mémo avant leur mise
   en production ?
10. **Après incident** : qui décide de l'envoi d'une alerte aux
    utilisateurs, avec quel modèle de message préparé à
    l'avance ?

### A.5 Entretien

- Relire le mémo à chaque évolution des e-mails transactionnels,
  des domaines utilisés ou des canaux de contact.
- Après chaque campagne d'hameçonnage signalée, ajouter
  l'exemple anonymisé aux signes décrits si cela aide les
  utilisateurs, et rappeler le mémo par les emplacements retenus.
- Dater la version publiée (« Dernière mise à jour : … ») pour
  que les utilisateurs sachent qu'elle est entretenue.

---

## Partie B — Texte pour les utilisateurs (à publier)

# Protégez votre compte [nom de l'application] : reconnaître les messages frauduleux

Des personnes malveillantes peuvent essayer de se faire passer
pour [nom de l'application] afin de vous voler votre mot de
passe ou vos informations personnelles. C'est ce qu'on appelle
l'« hameçonnage » (ou phishing).

Cette page vous aide à reconnaître ces tentatives et à réagir
calmement. En cas de doute, ne cliquez sur rien et contactez-nous :
[contact de signalement].

## Notre adresse officielle

- Notre site officiel est : **[domaine officiel]**
- Nos e-mails partent uniquement d'adresses se terminant par
  **@[domaine officiel]**.

Si l'adresse du site ou de l'expéditeur ne correspond pas
exactement, ce n'est pas nous — même si le message utilise
notre nom et notre logo. Regardez l'adresse complète, lettre
par lettre : les fausses adresses ressemblent souvent à la
vraie avec une lettre en plus, en moins, ou un mot ajouté
(par exemple `exemple-securite.fr` au lieu de `exemple.fr`).

Le moyen le plus sûr d'accéder à votre compte : tapez vous-même
[domaine officiel] dans votre navigateur, ou utilisez votre
favori habituel, plutôt que de cliquer sur un lien reçu par
message.

## Ce que nous ne vous demanderons jamais

- Votre mot de passe, par e-mail, par téléphone ou par message.
  Personne de notre équipe n'en a besoin, et nous ne le
  connaissons pas.
- Un code de confirmation reçu par SMS ou par e-mail, à
  transmettre à quelqu'un. Ces codes sont pour vous seul :
  ne les communiquez à personne, même à une personne qui se
  présente comme notre assistance.
- De payer quoi que ce soit en suivant un lien reçu par e-mail
  ou par message. Les paiements se font uniquement depuis
  votre compte, sur [domaine officiel].
- De « vérifier », « confirmer » ou « réactiver » votre compte
  en urgence sous peine de fermeture immédiate. Nous ne
  fermons pas un compte sans préavis écrit accessible depuis
  votre espace personnel.

Si un message vous demande l'une de ces choses, c'est une
tentative de fraude, même s'il semble officiel.

## Les signes qui doivent vous alerter

- Un message qui vous presse : « urgent », « votre compte sera
  fermé dans 24 heures », « agissez maintenant ». La précipitation
  est l'arme principale des fraudeurs.
- Une adresse d'expéditeur étrange, qui ne se termine pas par
  @[domaine officiel], ou un lien dont l'adresse réelle (visible
  en passant la souris dessus, ou en appuyant longuement sur
  mobile) ne mène pas à [domaine officiel].
- Des fautes d'orthographe nombreuses, un ton inhabituel, ou
  une salutation vague (« Cher client ») alors que nous vous
  écrivons habituellement par votre nom.
- Une pièce jointe inattendue, surtout si elle vous demande
  d'activer des macros ou d'installer un programme.
- Une demande inhabituelle : coordonnées bancaires, copie de
  pièce d'identité, code reçu par SMS, installation d'un
  logiciel de prise de contrôle à distance.
- Un message reçu sur un canal que nous n'utilisons pas pour
  ce type d'information.

[Ajuster cette liste aux canaux réellement utilisés par
l'application.]

## Votre phrase de reconnaissance

[Rubrique à conserver uniquement si l'application utilise la
phrase anti-phishing personnalisée ; sinon, la retirer.]

Dans les paramètres de sécurité de votre compte, vous pouvez
choisir une phrase personnelle de reconnaissance. Nous
l'affichons [préciser où : par exemple en haut de nos e-mails
de sécurité]. Si un message qui prétend venir de nous ne
contient pas votre phrase, ou contient une phrase différente,
ne cliquez sur rien et signalez-le-nous.

Cette phrase vous aide à nous reconnaître, mais elle ne
remplace pas la vérification de l'adresse de l'expéditeur :
un message peut être frauduleux même s'il semble correct.

## Que faire si vous recevez un message suspect

1. Ne cliquez sur aucun lien, n'ouvrez aucune pièce jointe,
   ne répondez pas.
2. Si le message concerne votre compte, connectez-vous comme
   d'habitude en tapant [domaine officiel] vous-même : si une
   action est réellement nécessaire, elle apparaîtra dans votre
   espace personnel.
3. Signalez-nous le message : [contact de signalement].
   Si possible, transférez-le-nous tel quel, sans le modifier.
4. Supprimez ensuite le message.

## Que faire si vous avez déjà cliqué ou saisi des informations

Ne paniquez pas, mais agissez vite :

1. Changez immédiatement votre mot de passe depuis
   [domaine officiel], en tapant l'adresse vous-même. Si vous
   utilisez le même mot de passe ailleurs, changez-le aussi
   sur ces autres sites.
2. Activez la vérification en deux étapes dans les paramètres
   de sécurité de votre compte, si ce n'est pas déjà fait.
3. Contactez-nous : [contact de signalement] /
   [délai / canal d'assistance]. Nous vérifierons l'activité
   de votre compte avec vous.
4. Si vous avez saisi des coordonnées bancaires, contactez
   aussi votre banque sans attendre pour faire opposition.

Vous ne serez jamais blâmé pour avoir signalé un doute, même
s'il s'avère infondé. Mieux vaut nous demander que de risquer
votre compte.

## Bonnes habitudes

- Utilisez un mot de passe différent pour [nom de l'application]
  et pour vos autres comptes, idéalement conservé dans un
  gestionnaire de mots de passe.
- Activez la vérification en deux étapes.
- Gardez votre navigateur et vos appareils à jour.
- Méfiez-vous des messages qui arrivent « au bon moment »
  (remboursement, livraison, facture) : c'est souvent le
  prétexte choisi par les fraudeurs.

---

*Dernière mise à jour : [date]. Une question, un doute, un
message suspect ? [contact de signalement]*
