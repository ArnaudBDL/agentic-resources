# Baseline de sécurité applicative

## 1. Objectif

Définir le socle minimal de sécurité que toute application développée
avec les ressources de cette bibliothèque doit respecter avant d'être
exposée à de vrais utilisateurs, et le rattacher à un référentiel
vérifiable : **OWASP ASVS**, complété par **NIST SP 800-63B** pour
l'authentification (détaillée dans `authentication-convention`).

Elle complète, sans les répéter :

- `secrets-hygiene-policy` : aucun secret réel dans le dépôt, la
  documentation ou les sorties d'outils ; rotation en cas d'exposition.
- `authentication-convention` : login = e-mail unique, mots de passe,
  MFA/passkeys, sessions, rôles et permissions.
- Convention **mémo anti-phishing** (champ User retranscrit dans les
  e-mails sortants) : référencée au §7, détaillée dans sa convention
  dédiée, non redéfinie ici.
- Convention git-workflow : ajout sélectif, contrôle avant commit,
  protection de branche.

Elle ne remplace ni une analyse de risques propre au projet, ni un
audit de sécurité, ni les obligations légales : elle fixe le plancher,
pas le plafond. Un agent ne déclare jamais un projet « conforme » :
il applique les mesures, signale les écarts et les questions ouvertes.

## 2. Niveau cible ASVS selon le projet

**Le niveau d'exigence dépend du projet** — décision maison : ASVS
et NIST sont validés comme références, pas comme un bloc imposé
partout. Le niveau cible est choisi à l'interview de cadrage, écrit
dans la documentation du projet avec ses écarts assumés, et réexaminé
quand le périmètre change (comptes, paiement, données sensibles).

| Projet type | Niveau cible | Exemples |
|---|---|---|
| Vitrine / éditorial sans comptes publics ni données sensibles | **ASVS L1** (baseline allégée) | site statique, CV en ligne, vitrine WordPress sans espace membre |
| Comptes utilisateurs, données personnelles, formulaires sensibles | **ASVS L2** | espace membre, SaaS, boutique sans stockage de cartes |
| Paiement, données très sensibles, forte exposition ou cible | **ASVS L2 renforcé, L3 sur les chapitres concernés** | santé, finance, administration à fort privilège |

On ne colle pas un régime L2/L3 sur un CV statique, et on ne se
contente pas du L1 pour un espace membre. En cas de doute entre deux
niveaux, on retient le plus élevé pour les chapitres touchant aux
données personnelles et à l'authentification, et on l'écrit.

### Mapping des sections aux chapitres ASVS

Les numéros de chapitres renvoient à la structure ASVS (V1–V14) ;
vérifier la version d'ASVS en vigueur au cadrage et consigner celle
retenue, car la numérotation évolue entre versions.

| Section de cette baseline | Chapitres ASVS principalement couverts |
|---|---|
| §3 Secrets et configuration | V1 Architecture, V14 Configuration |
| §4 Validation, injection, XSS, CSRF, SSRF, upload | V5 Validation/encodage, V4 Contrôle d'accès (CSRF), V12 Fichiers/ressources, V13 API (SSRF selon version) |
| §5 En-têtes, CORS, cookies, transport | V3 Sessions, V14 Configuration, V9 Communications |
| §6 Authentification, autorisation, rate-limiting | V2 Authentification, V3 Sessions, V4 Contrôle d'accès |
| §7 Mémo anti-phishing, passkeys (renvois) | V2 Authentification |
| §8 Journaux et observabilité | V7 Erreurs et journalisation |
| §9 Dépendances et chaîne de construction | V1 Architecture, V14 Configuration, V10 Code malveillant (selon version) |
| §10 Données personnelles et RGPD | V8 Protection des données, V9 Communications |
| §11 Sauvegardes RPO/RTO, incidents | V1 Architecture, V8 Protection des données |
| §12 Délais de correction CVSS/KEV | V14 Configuration / gestion des vulnérabilités |

Le mapping sert à auditer : pour le niveau cible, chaque exigence
ASVS applicable est soit satisfaite, soit écartée par écrit avec le
risque assumé (§14).

## 3. Secrets et configuration

- Aucun secret en dur dans le code, la documentation ou les gabarits :
  variables d'environnement ou gestionnaire de secrets, placeholders
  évidents dans les exemples (`.env.example`).
- Configuration par environnement séparée : développement, test et
  production ne partagent ni secrets, ni bases, ni comptes ; le local
  ne doit jamais pouvoir pointer sur la production par erreur.
- Défauts sûrs : une option non configurée échoue **fermée**. Tout
  défaut temporairement insécurisé (compte de démo, débogage,
  vérification désactivée) est marqué, daté, retiré avant production.
- Les agents n'inventent ni secrets, ni identifiants, ni versions
  précises : placeholders et `TODO` explicites, choix humain à
  l'interview, épinglage ensuite.
- Détails d'infrastructure privée non exposés publiquement sans
  nécessité ; intégrations externes revues avant d'être traitées
  comme fiables (données envoyées/reçues et validées, secrets,
  indisponibilité).

## 4. Validation des entrées et attaques classiques

Toute donnée entrante (formulaire, API, fichier, webhook, réponse
d'un tiers) est **non fiable** jusqu'à validation.

- **Validation avant assainissement** : valider rejette ce qui ne
  correspond pas au format attendu (type, longueur, plage, liste
  blanche) ; assainir transforme. Les deux selon le champ, jamais
  l'assainissement seul comme substitut de validation. Encodage de
  sortie selon le contexte, au plus tard (échappement tardif).
- **Injection** (SQL, NoSQL, LDAP, commande, template) : requêtes
  paramétrées/préparées systématiquement, aucune concaténation de
  données dans une requête ou une commande ; moindre privilège du
  compte de base ; ORM utilisé dans ses voies paramétrées.
- **XSS** : échappement contextuel à l'affichage (HTML, attribut,
  URL, JS, CSS), HTML riche filtré par liste blanche, CSP en défense
  en profondeur (§5), cookies de session `HttpOnly` (§5).
- **CSRF** : jeton anti-CSRF sur toute action qui modifie l'état via
  le navigateur (ou mécanisme du framework équivalent), `SameSite`
  sur les cookies, vérification d'origine en complément — jamais un
  GET qui modifie l'état.
- **SSRF** : toute URL fournie par un utilisateur et appelée côté
  serveur est validée contre une liste blanche de destinations ;
  blocage des adresses privées/locales et des métadonnées cloud,
  redirections suivies de façon contrôlée, délais bornés.
- **Upload de fichiers** : type vérifié par le contenu (pas seulement
  l'extension ou le `Content-Type` déclaré), taille bornée, nom
  régénéré, stockage hors racine web ou sans exécution, analyse
  antivirus selon le niveau cible, accès par URL signée ou contrôle
  d'autorisation — jamais d'exécution de code depuis un téléversement.
- **Redirections ouvertes** : destinations internes ou liste blanche,
  jamais une URL de retour utilisateur non validée.
- **Désérialisation, XXE, path traversal** : formats et parseurs sûrs
  par défaut, chemins normalisés et confinés au répertoire prévu.

## 5. En-têtes, CORS, cookies, transport

- **HTTPS partout**, redirection forcée, HSTS en production une fois
  le HTTPS stable ; TLS à jour côté serveur/reverse-proxy.
- **En-têtes de sécurité** posés au niveau serveur/reverse-proxy ou
  framework, testés pour ne pas casser l'application :
  `Content-Security-Policy` (progressive : report-only puis
  appliquée), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, protection anti-clickjacking
  (`frame-ancestors` CSP ou `X-Frame-Options`).
- **CORS** : fermé par défaut ; origines explicites en liste blanche
  quand une API navigateur l'exige, jamais `*` avec credentials,
  méthodes et en-têtes minimaux.
- **Cookies** : `Secure`, `HttpOnly` pour les cookies de session,
  `SameSite=Lax` par défaut (`Strict` si le parcours le permet),
  préfixe `__Host-` quand les conditions sont réunies, durée de vie
  bornée, aucun secret ni donnée personnelle dans un cookie lisible
  par JS.
- Messages d'erreur utilisateurs sans structure interne ni existence
  de compte ; détail dans les journaux internes, corrélé par un
  identifiant d'erreur.

## 6. Authentification, autorisation, limitation de débit

Le détail est dans `authentication-convention` (login = e-mail
unique, NIST SP 800-63B, MFA, sessions, permissions plutôt que rôles
seuls). Ici, les obligations de socle :

- Refus par défaut : toute route/action sensible exige une
  autorisation explicite, vérifiée **côté serveur**, au niveau de
  l'objet (anti-IDOR) et du tenant le cas échéant.
- **Rate-limiting** sur connexion, inscription, réinitialisation,
  envoi d'e-mails/SMS, formulaires publics et endpoints coûteux :
  seuils, fenêtre et réponse (délai, blocage temporaire, captcha en
  dernier recours) documentés ; protection anti credential-stuffing
  et anti-énumération de comptes.
- Sessions bornées (inactivité et durée absolue selon sensibilité),
  révocation possible, régénération à l'élévation de privilège.
- Inscription légère, champs selon l'application ; champ **genre
  optionnel** seulement si la finalité le justifie, valeurs **femme /
  homme / non-binaire / autre / je préfère ne pas répondre**.

## 7. Anti-phishing : mémo du champ User et passkeys

- **Mémo anti-phishing** : chaque utilisateur peut renseigner dans
  son profil un terme que seul lui connaît, retranscrit dans les
  e-mails sortants de l'application selon la convention dédiée de la
  bibliothèque. Ici on **référence** ce mécanisme : toute application
  avec comptes et e-mails l'implémente ou écarte le point par écrit ;
  le détail (stockage chiffré au repos, emplacement configurable,
  mention si champ vide, jamais un authentifiant) vit dans cette
  convention, pas ici.
- **Passkeys/WebAuthn** : facteur primaire résistant au phishing,
  à proposer dès que la stack le permet, en priorité pour les comptes
  à privilège ; ce n'est pas un simple « second facteur ». Détail
  d'enregistrement, révocation et récupération dans
  `authentication-convention`.
- Hygiène d'envoi qui rend le mémo vrai : SPF/DKIM/DMARC alignés,
  domaine d'envoi unique et stable. Un mémo contredit par les
  pratiques réelles est pire que pas de mémo.

## 8. Journaux et observabilité

- Journaliser les événements de sécurité : connexions réussies et
  échouées, changements d'e-mail/mot de passe, MFA activée/désactivée,
  attributions de rôles, élévations, exports, accès d'administration.
  Qui (identifiant technique), quoi, quand ; e-mail/IP seulement si
  la finalité le justifie.
- **Aucune donnée sensible dans les journaux** : ni mot de passe, ni
  jeton, ni code, ni secret, ni contenu personnel superflu ; en-têtes
  d'autorisation et cookies masqués par construction.
- Journaux protégés (accès restreint, rétention définie), relus ou
  alertés : un journal que personne ne regarde ne protège pas.

## 9. Dépendances et chaîne de construction

- Dépendances déclarées et **verrouillées** (lockfile versionné),
  versions choisies à l'interview puis épinglées, aucune version
  flottante en production.
- **SCA** (analyse des dépendances vulnérables) et **SAST** (analyse
  statique du code maison) en CI ou à fréquence régulière, alertes
  traitées plutôt qu'accumulées ; seuils de blocage selon le niveau
  cible.
- **Secret scanning** sur le dépôt avec **push protection** activée
  quand la plateforme le permet ; un secret poussé est considéré
  compromis : rotation immédiate, pas seulement suppression du commit.
- **Dependabot ou Renovate** (ou équivalent) pour proposer les mises
  à jour, regroupées et testées ; jamais d'auto-fusion aveugle sur
  une majeure. Une dépendance abandonnée est remplacée ou son risque
  assumé par écrit.
- **SBOM** généré pour les livraisons dès le niveau L2 (format
  standard, par exemple SPDX ou CycloneDX), conservé avec l'artefact.
- **`SECURITY.md`** à la racine du dépôt : comment signaler une
  vulnérabilité, contact, délais de réponse annoncés ; fichiers
  community-health associés selon le projet.
- Artefacts de production construits par la CI, pas assemblés à la
  main ; secrets de construction sous la même hygiène ; n'ajouter une
  dépendance que pour un besoin réel, maintenance et surface évaluées.

## 10. Données personnelles et RGPD

Socle organisationnel ; la conformité détaillée relève du responsable
du traitement et, le cas échéant, de son conseil.

- **Registre des traitements** : finalité, catégories de personnes et
  de données, destinataires/sous-traitants, durées, mesures — tenu à
  jour à chaque évolution touchant des données personnelles.
- **Base légale par finalité** ; consentement libre, spécifique,
  éclairé, retirable aussi facilement qu'il a été donné, preuve
  conservée.
- **Minimisation** : chaque champ personnel se justifie par la
  finalité, sinon il n'est pas collecté (inscription légère, §6).
- **Droits des personnes** prévus et testés : accès, rectification,
  effacement, portabilité, opposition ; délai tenu, vérification
  d'identité proportionnée ; l'effacement couvre copies et
  sous-traitants ou explique ce qui est conservé et pourquoi.
- **Rétention et purge** définies par catégorie, purge effective
  (suppression/anonymisation), automatisée quand c'est possible.
- **Sécurité des données** : chiffrement en transit (TLS) partout,
  au repos pour bases et sauvegardes contenant des données
  personnelles ou sensibles, accès restreints, sauvegardes testées.
- **Sous-traitants et transferts** identifiés (rôle, localisation,
  garanties) ; aucun envoi de données personnelles à un tiers — y
  compris un service d'IA — sans décision explicite.
- **Information des personnes** claire au moment de la collecte,
  en langage compréhensible.

## 11. Sauvegardes (RPO/RTO) et incidents

- **RPO** (perte de données maximale acceptée) et **RTO** (délai de
  remise en service) **chiffrés par projet** à l'interview, écrits
  dans sa documentation ; fréquence et rétention des sauvegardes
  découlent du RPO. Exemples de calibrage, pas des défauts : vitrine
  RPO 24 h / RTO 24 h ; espace membre RPO 24 h / RTO 4 h ; boutique
  RPO 1 h / RTO 1 h.
- Règle **3-2-1** : 3 copies, 2 emplacements/supports, 1 hors site ;
  chiffrées si données personnelles ; **restauration testée** à
  fréquence définie (au moins trimestrielle dès L2), durée mesurée
  comparée au RTO. Une sauvegarde jamais restaurée est une hypothèse.
- Procédure d'incident écrite avant la production : qui est prévenu,
  qui décide, containment (révocation sessions/secrets, désactivation
  de comptes, coupure d'intégration), communication utilisateurs.
- Secret exposé ou compte compromis : rotation et révocation
  immédiates, sans attendre la fin de l'analyse.
- Violation de données personnelles : évaluation et notification dans
  les délais légaux applicables (RGPD : autorité de contrôle sous
  72 h si risque, personnes si risque élevé) ; la procédure nomme qui
  évalue et qui notifie — décision humaine, jamais automatique.
- Mode dégradé pensé à l'avance (IdP, paiement, e-mail en panne) ;
  accès de secours (« break-glass ») journalisés et revus après coup.
- Après chaque incident : compte rendu écrit, actions correctives
  suivies, mémo anti-phishing et veille ajustés si besoin.

## 12. Délais de correction des vulnérabilités

Délais par défaut, resserrés ou relâchés par écrit selon le niveau
cible et l'exposition ; le responsable et le canal d'alerte sont nommés.

| Situation | Délai de correction par défaut |
|---|---|
| Vulnérabilité **activement exploitée** (catalogue KEV ou équivalent) sur un composant exposé | **24–48 h**, contournement immédiat si le correctif n'existe pas |
| Critique (CVSS ≥ 9) exploitable à distance, sans exploitation connue | **7 jours** |
| Haute (CVSS 7–8,9) | **30 jours** |
| Moyenne / basse | **90 jours**, ou prochaine montée de version planifiée si plus tôt |
| Secret exposé | **Immédiat** : rotation/révocation avant tout le reste |

Un délai dépassé sans correction devient un écart écrit (§14) avec
mesure compensatoire, pas un oubli silencieux.

## 13. Interdictions

- Production avec comptes de démonstration, mots de passe par défaut
  ou débogage activé.
- Journaliser des secrets ou des données personnelles superflues ;
  exposer des journaux publiquement.
- Envoyer des données personnelles réelles à un environnement de test
  ou à un tiers non décidé.
- Désactiver une protection (TLS, autorisation, validation) pour
  « débloquer » sans décision écrite, datée, limitée dans le temps.
- Présenter un mémo anti-phishing contredit par les pratiques réelles.

## 14. Exceptions et écarts

Toute exception à cette baseline — y compris une exigence ASVS du
niveau cible non satisfaite — est explicite, écrite, limitée dans le
temps, validée par le responsable du projet, avec le risque assumé
et la date de réexamen. Un agent ne prend seul aucune décision
d'exception, de notification d'incident ou de conformité : il prépare,
signale, attend la validation humaine (`human-in-the-loop-policy`).
La génération sur un existant reste **non destructive** : plan et diff
avant application (`non-destructive-generation-policy`).

## 15. Contrôles attendus

Avant la première production, puis à fréquence définie selon le niveau :

- Niveau ASVS cible et écarts relus ; mapping §2 vérifié sur la
  version d'ASVS retenue.
- Secrets et configuration par environnement revus ; secret scanning
  et push protection actifs.
- SAST/SCA sans alerte critique non traitée ; Dependabot/Renovate
  actif ; SBOM et `SECURITY.md` présents dès L2.
- En-têtes, CORS, cookies vérifiés sur l'environnement réel.
- Échantillon de journaux relu : événements présents, rien de sensible.
- Registre des traitements à jour, rétentions appliquées, droits testés.
- Restauration de sauvegarde testée, durée vs RTO, procédure
  d'incident relue, contacts vérifiés.
- Mémo anti-phishing effectif dans les e-mails réels, passkeys
  proposées aux comptes à privilège.
- Recertification des accès selon `authentication-convention`,
  proportionnée au niveau (pas de régime d'entreprise sur un L1).

## 16. Ressources associées

- `secrets-hygiene-policy`, `human-in-the-loop-policy`,
  `non-destructive-generation-policy`
- `authentication-convention` (login e-mail unique, NIST, passkeys)
- Convention mémo anti-phishing (champ User, e-mails sortants)
- `wordpress-convention` et skill `wordpress-security-maintenance`
  pour la déclinaison WordPress
- Références externes : OWASP ASVS, NIST SP 800-63B, catalogue KEV —
  vérifier les versions en vigueur au cadrage du projet
