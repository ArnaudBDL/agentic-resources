# Baseline de sécurité applicative

## 1. Objectif

Définir le socle minimal de sécurité que toute application
développée avec les ressources de `agentic-resources` doit
respecter avant d'être exposée à de vrais utilisateurs :
secrets et configuration, journaux, dépendances, données
personnelles (RGPD), incidents.

Cette policy complète, sans les répéter :

- `policies/security/secrets-hygiene.md` : aucun secret réel
  dans le dépôt, la documentation ou les sorties d'outils ;
  rotation en cas d'exposition.
- `conventions/identity/authentication.md` : login = e-mail
  unique, mots de passe, MFA, sessions, rôles et permissions,
  mémo anti-phishing obligatoire.
- `conventions/identity/user.md` : modèle du compte
  utilisateur, phrase anti-phishing personnalisée.
- `conventions/general/git-workflow.md` : ajout sélectif et
  contrôle avant commit.

Elle ne remplace ni une analyse de risques propre au projet, ni
un audit de sécurité, ni les obligations légales applicables :
elle fixe le plancher, pas le plafond.

## 2. Périmètre d'application

- Toute application comportant des comptes utilisateurs, des
  données personnelles ou une exposition réseau, dès sa première
  mise en production, même restreinte.
- Un prototype local sans données réelles peut différer certains
  points, à condition que les écarts soient listés et que rien
  de réel (données, secrets, utilisateurs) n'y entre avant leur
  correction.
- Les hypothèses de sécurité du projet (ce qui est protégé, de
  qui, jusqu'où) sont écrites dans sa documentation avant la
  mise en production : une hypothèse non écrite est une hypothèse
  que personne n'a validée.

## 3. Secrets et configuration

Obligations :

- Aucun secret en dur dans le code, la documentation ou les
  gabarits : les valeurs sensibles sont externalisées
  (variables d'environnement, gestionnaire de secrets) selon
  `policies/security/secrets-hygiene.md` et nommées selon
  `conventions/general/naming.md` §8.
- Configuration par environnement séparée et explicite :
  développement, test et production ne partagent ni secrets, ni
  bases de données, ni comptes. La configuration locale de
  développement ne doit jamais pouvoir, par erreur, pointer sur
  la production.
- Valeurs par défaut sûres : une option non configurée échoue
  fermée (fonction désactivée, accès refusé) plutôt qu'ouverte.
  Tout défaut temporairement insécurisé (compte de démonstration,
  débogage activé, vérification désactivée) est marqué comme
  tel, daté, et retiré avant production ; il n'existe pas de
  défaut insécurisé silencieux.
- Les agents IA n'inventent ni secrets, ni identifiants, ni
  points d'accès privés : ils utilisent des placeholders évidents
  et signalent ce qui doit être fourni par un humain.
- Les détails d'infrastructure privée (adresses internes, noms
  de machines, chemins d'administration) ne sont pas exposés
  publiquement sans nécessité explicite.
- Les intégrations externes (API tierces, webhooks, fournisseurs
  d'identité, paiement) sont revues avant d'être traitées comme
  fiables : données envoyées, données reçues et validées,
  secrets échangés, comportement en cas d'indisponibilité.

## 4. Journaux et observabilité

Obligations :

- Journaliser les événements de sécurité : connexions réussies
  et échouées, changements d'e-mail et de mot de passe,
  activation/désactivation de MFA, attributions de rôles,
  élévations temporaires, exports de données, accès
  d'administration. Chaque entrée dit qui (identifiant technique),
  quoi, quand ; l'e-mail et l'adresse IP seulement si la finalité
  le justifie.
- **Aucune donnée sensible dans les journaux** : ni mot de
  passe, ni jeton, ni code de confirmation, ni secret, ni
  contenu de données personnelles au-delà du nécessaire.
  Les en-têtes d'autorisation et les cookies de session sont
  masqués par construction, pas par vigilance.
- Les messages d'erreur destinés aux utilisateurs ne révèlent
  ni structure interne, ni existence de compte (voir
  authentication §6), ni détail technique exploitable ; le
  détail va dans les journaux internes, corrélé par un
  identifiant d'erreur montrable au support.
- Les journaux sont protégés comme des données sensibles : accès
  restreint, durée de conservation définie (section 7), pas
  d'exposition publique.
- Une alerte ou, au minimum, une revue régulière porte sur les
  événements anormaux : rafales d'échecs de connexion, élévations
  de privilèges, exports inhabituels. Des journaux que personne
  ne regarde ne protègent pas.

## 5. Dépendances et chaîne de construction

Obligations :

- Dépendances déclarées et verrouillées (fichier de verrouillage
  versionné), versions maîtrisées plutôt que flottantes, pour
  savoir ce qui tourne réellement en production.
- Mises à jour de sécurité appliquées dans un délai défini par
  le projet (par exemple sous 7 jours pour une vulnérabilité
  critique exploitable, sous 30 jours pour les autres), avec
  un responsable nommé ; une dépendance abandonnée par ses
  mainteneurs est remplacée ou son risque est assumé par écrit.
- Vérification automatisée des vulnérabilités connues des
  dépendances, en intégration continue ou à fréquence régulière,
  avec traitement des alertes plutôt qu'accumulation.
- N'ajouter une dépendance que pour un besoin réel, en évaluant
  sa maintenance et sa surface ; le code copié d'une source
  externe est relu comme du code du projet.
- Les artefacts de production sont construits par le processus
  prévu (intégration continue), pas assemblés à la main sur un
  poste ; les secrets de construction suivent la même hygiène
  que les autres.

## 6. Protection des données et RGPD

Cette section fixe le socle organisationnel ; la conformité
détaillée relève du responsable du traitement et, le cas
échéant, de son conseil. Un agent ne déclare jamais un projet
« conforme RGPD » : il applique les mesures ci-dessous et
signale les questions ouvertes.

Obligations :

- **Registre des traitements** : pour chaque catégorie de
  données personnelles, documenter la finalité, les catégories
  de personnes et de données, les destinataires (y compris
  sous-traitants), les durées de conservation et les mesures de
  sécurité. Le registre est tenu à jour à chaque évolution
  fonctionnelle touchant des données personnelles.
- **Base légale par finalité** : chaque traitement repose sur
  une base identifiée (contrat, obligation légale, intérêt
  légitime documenté, consentement). Le consentement, quand il
  est la base, est libre, spécifique, éclairé, retirable aussi
  facilement qu'il a été donné, et sa preuve est conservée.
- **Minimisation** : ne collecter que les données nécessaires à
  la finalité déclarée. Chaque champ personnel du modèle doit
  pouvoir se justifier ; à défaut, il n'est pas collecté (voir
  par exemple les règles de collecte dans user.md §6).
- **Droits des personnes** : les parcours d'accès, de
  rectification, d'effacement, de portabilité et d'opposition
  sont prévus et testés, avec un délai de réponse tenu et une
  vérification d'identité proportionnée. L'effacement couvre
  les copies et les sous-traitants, ou explique ce qui est
  conservé et pourquoi (obligation légale, par exemple).
- **Rétention et purge** : chaque catégorie de données a une
  durée de conservation définie, puis une purge effective
  (suppression ou anonymisation), automatisée lorsque c'est
  possible. « On garde au cas où » n'est pas une durée.
- **Sécurité des données** : chiffrement en transit (TLS) pour
  tout échange réseau, chiffrement au repos pour les bases et
  sauvegardes contenant des données personnelles ou sensibles,
  accès restreints selon authentication §11, sauvegardes testées
  par restauration réelle.
- **Sous-traitants et transferts** : tout prestataire traitant
  des données personnelles est identifié, avec son rôle, la
  localisation des données et les garanties contractuelles ;
  aucun envoi de données personnelles à un service tiers
  (y compris un service d'IA) sans décision explicite.
- **Information des personnes** : mentions d'information claires
  au moment de la collecte (finalités, durées, droits, contact),
  rédigées en langage compréhensible, pas en texte juridique
  copié sans adaptation.

## 7. Incidents et mode dégradé

Obligations :

- Une procédure d'incident écrite avant la production : qui est
  prévenu, qui décide, comment on contient (révocation de
  sessions et de secrets, désactivation de comptes, coupure
  d'une intégration), comment on communique aux utilisateurs.
- Un secret exposé ou un compte compromis déclenche la rotation
  et la révocation selon secrets-hygiene et authentication,
  sans attendre la fin de l'analyse.
- Une violation de données personnelles susceptible d'engendrer
  un risque pour les personnes est traitée dans les délais
  légaux applicables (notification à l'autorité de contrôle
  sous 72 heures dans le cadre du RGPD, information des
  personnes si le risque est élevé) : la procédure nomme qui
  évalue et qui notifie, car le délai ne laisse pas le temps
  d'improviser.
- Le mode dégradé est pensé à l'avance : ce que l'application
  fait si le fournisseur d'identité, le paiement ou l'envoi
  d'e-mails tombe ; les accès de secours (« break-glass »)
  suivent authentication §11.3, avec alerte et revue après coup.
- Après chaque incident : compte rendu écrit (chronologie,
  cause, données concernées, mesures), actions correctives
  suivies, et mise à jour du mémo anti-phishing si les
  utilisateurs ont été ciblés (voir authentication §12).
- Les sauvegardes sont restaurées en test à fréquence définie :
  une sauvegarde jamais restaurée est une hypothèse, pas une
  protection.

## 8. Interdictions

- Mettre en production avec des comptes de démonstration, des
  mots de passe par défaut ou le mode débogage activé.
- Journaliser des secrets ou des données personnelles
  superflues, ou exposer des journaux publiquement.
- Envoyer des données personnelles réelles à un environnement
  de test, de démonstration ou à un service tiers non décidé.
- Désactiver une protection (vérification TLS, contrôle
  d'autorisation, validation d'entrée) pour « débloquer » sans
  décision écrite, datée et limitée dans le temps.
- Présenter aux utilisateurs un mémo anti-phishing contredit
  par les pratiques réelles du projet (voir authentication §12).

## 9. Autorisations et exceptions

- Toute exception à cette baseline est explicite, écrite,
  limitée dans le temps et validée par le responsable du projet ;
  elle nomme le risque assumé et la date de réexamen.
- Les opérations sensibles en production (accès aux données
  réelles, export, modification de droits) suivent
  authentication §11 : élévation temporaire, journalisation,
  séparation des tâches.
- Un agent IA ne prend seul aucune décision d'exception, de
  notification d'incident ou de conformité : il prépare,
  signale et attend la validation humaine (voir
  `policies/human-in-the-loop.md`).

## 10. Contrôles attendus

Avant la première mise en production, puis à fréquence définie :

- Revue des secrets et de la configuration par environnement.
- Relecture d'un échantillon de journaux : événements de
  sécurité présents, aucune donnée sensible.
- État des dépendances : vulnérabilités connues traitées ou
  assumées par écrit.
- Registre des traitements à jour, durées de conservation
  appliquées, parcours des droits testés.
- Restauration de sauvegarde testée, procédure d'incident relue
  et contacts vérifiés.
- Mémo anti-phishing publié et cohérent avec les e-mails réels.
- Recertification des accès effectuée (authentication §11.4).

## 11. Comportement en cas de violation

- Un écart découvert (secret exposé, journal sensible,
  dépendance critique non traitée, donnée conservée sans base)
  est signalé immédiatement au responsable du projet, contenu
  d'abord (rotation, révocation, retrait d'accès), corrigé
  ensuite, et consigné.
- Si des utilisateurs sont concernés, la communication suit la
  procédure d'incident (section 7) : factuelle, sans minimiser,
  avec les gestes à faire de leur côté.
- La correction inclut la cause : un écart qui peut se reproduire
  sans changement de processus n'est pas corrigé.

## 12. Ressources associées

- `policies/security/secrets-hygiene.md`
- `conventions/identity/authentication.md`
- `conventions/identity/user.md`
- `templates/documentation/technical/anti-phishing-memo.md`
- `conventions/general/git-workflow.md`
- `conventions/general/gitignore.md`
- `policies/human-in-the-loop.md`
