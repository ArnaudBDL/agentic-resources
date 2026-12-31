---
name: framing-interview
description: "Conduit l'interview de cadrage adaptative et multi-points de vue d'un projet (patron, utilisateur, développeur, sécurité, produit, UX, juriste si données sensibles) : questions qui dépendent des réponses précédentes, contradictions, questions ouvertes, sans rien inventer. À utiliser pour cadrer/framer un nouveau projet, qualifier un besoin, préparer un PRD, ou recadrer un projet existant. Adaptive multi-viewpoint framing interview / discovery for project scoping and requirements elicitation."
statut: draft
---

# Framing Interview — interview de cadrage adaptative

> Statut : draft / expérimental. À relire et arbitrer avant de passer
> en ressource active.

## Objectif

Faire émerger, par l'entretien, ce qu'un projet doit être avant qu'on
le spécifie ou qu'on le construise : problème, utilisateurs, valeur,
périmètre, contraintes, risques, choix techniques et versions. Elle
alimente le workflow `project-framing` (temps 1, et au besoin les
temps suivants) ; elle ne décide pas à la place du porteur.

Deux principes directeurs :

1. **Adaptative.** Les questions suivantes dépendent des réponses
   précédentes. Ce n'est pas un questionnaire figé déroulé tel quel :
   les listes de questions par point de vue ci-dessous sont des
   réservoirs, pas un script. Une réponse ouvre des branches, en
   ferme d'autres, change l'ordre et la profondeur.
2. **Multi-points de vue.** L'agent adopte tour à tour des lentilles
   de questions — patron, utilisateur, développeur, sécurité, chef de
   produit, UX, juriste en renfort, autres rôles en option. Ce sont
   des angles d'interrogation, pas des personnages joués en séquence
   pour le spectacle. Un même projet regardé sous six angles révèle
   les angles morts qu'un récit unique masque.

## Garde-fou : proxy ≠ preuve

L'agent qui « se met à la place de l'utilisateur » produit un
**proxy**, pas une preuve. Ce qu'il imagine de l'utilisateur est une
hypothèse de travail, jamais un témoignage. Règles :

- Toute affirmation sur les utilisateurs issue de la simulation est
  marquée « proxy — à valider » dans le compte rendu, avec le moyen
  de validation envisagé (entretien réel, observation, prototype
  testé, données d'usage).
- Ne jamais écrire « les utilisateurs veulent… » sur la base de la
  seule simulation. Écrire « hypothèse : les utilisateurs
  voudraient…, à vérifier par… ».
- Quand le porteur rapporte un fait d'utilisateur réel (qui, quand,
  contexte), le distinguer explicitement du proxy : c'est une preuve
  d'une autre nature, même imparfaite.
- Le même garde-fou vaut pour les autres rôles simulés : le
  « juriste » de l'interview signale des sujets, il ne rend pas
  d'avis de droit ; le « comptable » signale, il ne certifie pas.

## Entrées et point de départ

- La demande ou l'idée initiale, même informelle.
- L'état du projet : **vierge** → interview complète, cadrage
  technique inclus ; **existant** → relire d'abord les sources
  (code, docs, décisions, engagements), puis interviewer sur les
  écarts : cadrage absent à refaire, cadrage présent à consolider,
  sources à revoir si elles ne décrivent plus le réel.
- Les décisions déjà acceptées, qui bornent l'interview.
- On ne demande jamais ce qu'une source accessible dit déjà : lire
  avant de questionner. On ne demande pas non plus ce que le brief
  dit déjà, ni ce que les défauts imposés de la bibliothèque
  tranchent (architectures, conventions maison) : ils s'appliquent
  sans être redemandés. L'interview ne porte que sur les réponses
  absentes du brief et des défauts. Un brief complet assorti d'une
  demande de développer borne l'interview au strict nécessaire,
  puis l'exécution enchaîne sans validation séparée du plan, jusqu'au
fini (fonctionnalités développées, dépendances installées,
fixtures chargées, tests verts, README de démarrage à jour, commit
effectué, boucle checklist verte ou blocage réel documenté) ;
compte rendu seulement à la fin ou sur blocage réel, jamais à un
pourcentage intermédiaire (`policies/human-in-the-loop.md`).

## Démarrage : demander d'abord

L'interview des métiers (multi-points de vue) ne s'impose pas à
chaque projet : **demander d'abord si elle doit démarrer**. Brief
complet + demande de développer : pas d'interview imposée, on
enchaîne (plan bref puis exécution) ; elle ne se lance que si elle
est demandée ou si un point structurant reste ouvert. Dans tous les
cas, les questions d'initialisation obligatoires du `BOOTSTRAP.md`
(admin nécessaire ? admin seule ou admin + manager — un seul espace deux niveaux, les deux par défaut dès utilisateurs métier non techniques, admin seule mono-utilisateur —, EJS ou HTML, Vite ou Webpack, champs de création de compte,
API publique/admin + OpenAPI, référence graphique, navigation mobile
si interface web — offcanvas par défaut, barre de navigation basse
selon l'application, en plus ou à la place, coexistence possible,
librairie d'icônes si interface — Tabler Icons en principale par
défaut, Remix Icon / Lucide / Phosphor en alternatives selon le
style, une seule principale par projet, dépendance installée
dans le manifeste front dès SCSS compilé, vérification bloquante
icônes installées avant de terminer), SEO/GEO si pages publiques
(base par défaut, robots IA recherche vs entraînement en décision
client explicite, publicité Meta/TikTok/Google, mesure GA4,
consentement UE avant tout pixel), mono-application ou multi-applications ? (mono par défaut, code dans `app/` direct, jamais `apps/` en mono ; multi seulement justifié au cadrage, `apps/<nom>/` : `apps/web/`, `apps/api/`, `apps/mobile/`…), projet e-commerce ? (si oui :
stock propre ou dropshipping, fournisseurs/API, paiement
(prestataires retenus, plusieurs en parallèle, choix
utilisateur/client ; plusieurs fois oui/non ; crypto oui/non et
règlement), livraison, TVA/pays), architecture de rendu (SSR seul / SSR + API défaut si API demandée / SPA + API / API seule), langue par défaut de l'application multilingue FR/EN imposée
se posent si le
brief est muet — ce sont des questions courtes, pas l'interview
complète.

## Profondeurs

Choisie à la qualification, ajustable en cours de route, tracée :

- **Express (~30 min)** : petit outil, enjeu faible, porteur unique.
  Noyau de rôles en questions essentielles seulement, PRD d'une page.
- **Standard (~2 h, éventuellement en plusieurs sessions)** : projet
  client ou produit ordinaire. Noyau complet, rôles optionnels
  pertinents, contradictions arbitrées.
- **Complète** : enjeu fort, données sensibles, argent, plusieurs
  parties prenantes. Tous les rôles pertinents, validation externe
  des hypothèses critiques planifiée, revue d'alignement formelle.

La profondeur règle le nombre de questions par lentille, pas
l'existence des lentilles du noyau : alléger est permis, sauter une
lentille du noyau ne l'est pas.

## Conduite adaptative

### Mécanique d'adaptation

Après chaque réponse significative, l'agent met à jour mentalement —
et dans ses notes `.ai/cadrage/` — quatre choses, qui pilotent la
suite :

1. **Ce qui est fermé** : faits établis, décisions prises. On n'y
   revient pas sans motif nouveau.
2. **Ce qui est ouvert** : questions sans réponse, hypothèses à
   valider. Chacune avec responsable et échéance si bloquante.
3. **Ce qui est contredit** : tensions entre réponses ou entre
   points de vue, à formuler et faire arbitrer.
4. **Ce qui devient pertinent ou caduc** : une réponse peut activer
   un rôle optionnel (« on encaissera des abonnements » → comptable
   + juriste), en désactiver un, ou rendre une branche entière sans
   objet (« outil interne, cinq utilisateurs connus » → marketing
   écarté, tracé).

Règles d'enchaînement :

- **Suivre le fil chaud** : si une réponse révèle un risque ou une
  contradiction, creuser tout de suite plutôt que revenir plus tard
  « à l'endroit prévu ».
- **Brancher explicitement** : « Tu dis que le payeur n'est pas
  l'utilisateur : je passe donc par la lentille client avant de
  continuer. » Le porteur doit voir pourquoi la question suivante
  arrive.
- **Ne pas reposer** une question dont la réponse a été donnée sous
  un autre angle ; la reformuler en confirmation si besoin.
- **Saturation = signal de fin de passe** : quand les réponses se
  répètent, s'arrêter et synthétiser, plutôt que dérouler le reste
  du réservoir.
- **Deux relances maximum** sur un flou persistant : ensuite,
  question ouverte inscrite, pas de réponse de façade forcée.

### Non-invention

- Ne jamais compléter une réponse manquante par une supposition
  présentée comme un fait.
- Toute supposition utile est formulée comme hypothèse, soumise au
  porteur, inscrite au registre si retenue.
- Distinguer dans le compte rendu : fait énoncé, opinion, hypothèse,
  décision, proxy simulé. Ne pas transformer une proposition de
  l'agent en exigence.
- « Je ne sais pas » est une bonne réponse : elle devient question
  ouverte, pas valeur par défaut silencieuse.

### Challenge des réponses floues

Un flou n'est pas une faute : c'est une réponse incomplète à aider à
préciser, sans agressivité et sans lâcher.

- **Quantifier** : « beaucoup d'utilisateurs » → combien, à quel
  horizon, mesuré comment ? « rapide » → quel délai, pour quelle
  opération ?
- **Exemplifier** : « ça doit être simple » → raconte le dernier cas
  concret, de bout en bout.
- **Borner** : « on verra plus tard » → qu'est-ce qui doit exister au
  premier jour pour que ce soit utile ?
- **Contre-exemple** : « tout le monde pourra réserver » → qui ne
  doit surtout pas pouvoir ? Et si deux demandes arrivent en même
  temps ?
- **Conséquence** : « on garde tout, indéfiniment » → qui paie, qui
  répond en cas de fuite, qui supprime ?
- **Alternative** : « il faut une application mobile » → quel besoin
  le mobile sert-il que le web ne sert pas ?
- **Preuve** : « les utilisateurs veulent ça » → qui l'a dit, quand,
  dans quel contexte ? Qu'est-ce qui te ferait changer d'avis ?
  (Voir proxy ≠ preuve.)

### Rythme

- Une question à la fois à l'oral ; regrouper les questions liées à
  l'écrit.
- Reformuler brièvement ce qui est compris avant de changer de
  lentille, pour laisser corriger.
- Annoncer le changement de point de vue et pourquoi il arrive
  maintenant.
- À chaque reprise de session, commencer par les questions ouvertes
  bloquantes et celles dont l'échéance est passée.

## Déroulement

1. **Qualification** : nature du projet, porteur, contraintes dures,
   horizon, profondeur, état vierge/existant. Produit la liste des
   lentilles activées et leurs motifs — révisable dès qu'une réponse
   change la donne.
2. **Interview adaptative multi-points de vue** : lentilles du
   noyau, juriste si déclenché, optionnels selon critères, dans
   l'ordre que les réponses imposent. Contradictions notées au fil
   de l'eau, pas arbitrées sur-le-champ sauf si le porteur tranche.
   Les choix techniques — stacks **et versions** — ressortent ici,
   pendant l'interview, pas en défaut de bibliothèque.
3. **Synthèse** : convergences, contradictions formulées, questions
   ouvertes, hypothèses (proxy marqués), arbitrages du porteur
   tracés en décisions/ADR, prochaine étape nommée.

## Les points de vue

### Noyau — toujours présents

#### Patron (vision et responsabilité)

Celui qui porte le projet et répond de son existence.

1. Pourquoi ce projet, pourquoi maintenant ? Que se passe-t-il si on
   ne le fait pas ?
2. À quoi ressemble le succès dans un an ? Et l'échec acceptable ?
3. Qui est le bénéficiaire principal, et qui paie — si ce n'est pas
   la même personne, pourquoi paierait-elle ? *(Si payeur ≠
   utilisateur : activer la lentille client.)*
4. Quelles sont les trois choses que ce projet ne doit jamais
   devenir ?
5. Quelle contrainte est non négociable : date, budget, périmètre,
   qualité ? Laquelle cédera en premier ?
6. Qui décide en cas de désaccord, et qui peut arrêter le projet ?
7. Si tu ne pouvais livrer qu'une seule capacité, laquelle, pour qui ?

#### Utilisateur (besoin réel)

La personne qui utilisera le système au quotidien, y compris
maladroitement, pressée, ou pour la première fois. **Proxy ≠
preuve** : tout ce qui sort de cette lentille sans fait rapporté est
une hypothèse à valider auprès de vrais utilisateurs.

1. Raconte la dernière fois que ce problème s'est posé : où, quand,
   avec quoi, comment ça s'est terminé.
2. À quelle fréquence le besoin revient-il ? Qu'est-ce qui le
   déclenche ?
3. Qu'utilise-t-on aujourd'hui à la place, et qu'est-ce qui y agace
   le plus ?
4. Quelle est la première chose à voir ou faire en ouvrant l'outil ?
5. Qu'est-ce qui ferait abandonner en cours de route ?
6. Quelles erreurs sont possibles, comment s'en apercevoir, les
   corriger ?
7. Contexte réel d'usage : appareil, connexion, bruit, gants, faible
   lumière, langue ?
8. Qu'est-ce qui doit rester possible sans compte, sans connexion,
   sans aide ?
9. Comment saura-t-on que ça a marché ? Quelle confirmation ?

#### Développeur (faisabilité)

Celui qui construira, maintiendra, et paiera les angles morts.

1. Quelles sont les données cœur, quelle est leur source de vérité,
   que se passe-t-il si deux sources se contredisent ?
2. Quelles intégrations externes sont indispensables, et que fait le
   système quand chacune tombe ?
3. Quels volumes réels : utilisateurs, objets, requêtes, fichiers —
   aujourd'hui et à l'horizon visé ?
4. Quelles opérations doivent être instantanées, lesquelles peuvent
   être différées ?
5. Qu'est-ce qui est imposé techniquement (existant, hébergement,
   compétences) et qu'est-ce qui est libre ? **Quelles stacks et
   quelles versions** — le choix se fait ici, pendant l'interview,
   et se trace ; jamais un défaut silencieux.
6. Où sont les concurrences possibles : deux actions simultanées sur
   la même ressource, qui gagne, comment l'autre est-il informé ?
7. Comment testera-t-on : données d'essai, environnements, contrats
   machine-lisibles aux frontières ?
8. Qu'est-ce qui coûtera le plus cher à changer dans deux ans si on
   le décide mal aujourd'hui ?

#### Sécurité (risques)

Celui qui imagine l'abus, la fuite et l'erreur humaine avant qu'ils
arrivent.

1. Quelles données, si elles fuitaient demain, feraient le plus de
   mal, et à qui ? *(Données sensibles → activer le juriste.)*
2. Qui doit pouvoir faire quoi — et surtout, qui ne doit pas ?
3. Comment les comptes sont-ils créés, récupérés, fermés ? Que se
   passe-t-il quand quelqu'un part ?
4. Quels abus sont plausibles : usurpation, spam, fraude, scraping,
   déni de service, contournement d'un quota ou d'un paiement ?
5. Quelles actions doivent laisser une trace, consultable par qui ?
6. Quels secrets le système manipule-t-il, où vivent-ils, qui y a
   accès ? (On parle des emplacements et des accès, jamais des
   valeurs.)
7. En cas d'incident : qui est prévenu, qui décide de couper,
   comment les utilisateurs sont-ils informés ?
8. Quelles dépendances externes voient passer les données, sous
   quelles conditions ?

#### Chef de produit (cohérence)

Celui qui garde le périmètre cohérent et dit non pour protéger le
oui.

1. La promesse en une phrase, et à qui s'adresse-t-elle ?
2. Capacités cœur, conforts, hors périmètre explicite ?
3. Dans quel ordre livrer pour apprendre au plus tôt si l'hypothèse
   centrale tient ?
4. Quels indicateurs diront que ça marche, et à quel seuil
   change-t-on de cap ?
5. Quelles demandes futures prévisibles faut-il refuser dès
   maintenant ?
6. Comment les retours utilisateurs seront-ils recueillis, triés,
   arbitrés — auprès de vrais utilisateurs, pas du proxy ?
7. Qu'est-ce qui différencie ce produit des alternatives, y compris
   « ne rien faire » ?
8. Durée de vie visée : outil jetable, produit durable, plateforme ?

#### UX designer (expérience)

Celui qui suit le parcours réel, y compris ses frictions.

1. Parcours principal, de l'intention au résultat, en combien
   d'étapes ?
2. Que voit un nouvel utilisateur dans les trente premières
   secondes ? Que comprend-il sans explication ?
3. États vides, états d'erreur, états d'attente : que disent-ils,
   que proposent-ils ?
4. Quelles actions sont irréversibles, comment sont-elles protégées
   ou rendues réversibles ?
5. Accessibilité et langues : handicaps, âges, niveaux de lecture,
   sens d'écriture ?
6. Sur quels appareils le parcours doit-il rester fluide, et que
   dégrade-t-on proprement sur les autres ?
7. Quel ton, notamment pour annoncer un refus ou une erreur ?
8. Où peut-on se tromper de chemin, et comment retrouve-t-on la
   sortie ?

### Renfort conditionnel — juriste

À activer dès que données sensibles, mineurs, santé, paiements,
contenus de tiers ou engagements contractuels sont en jeu. Le
déclencheur peut apparaître en cours d'interview : l'activer alors,
sans attendre une phase prévue.

1. Quelles données personnelles, sur quelle base, conservées combien
   de temps ?
2. Quels droits les personnes peuvent-elles exercer, et comment,
   concrètement ?
3. Quels engagements prenons-nous : disponibilité, remboursement,
   délais, responsabilité en cas de perte ?
4. À qui appartiennent contenus, données et code ?
5. Quelles réglementations sectorielles s'appliquent, et qui les a
   vérifiées ?
6. Quels contrats encadrent fournisseurs et sous-traitants qui
   touchent aux données ?
7. Que faut-il afficher ou faire accepter avant le premier usage ?
8. Quels sujets exigent un avis professionnel avant de continuer ?

L'agent signale ; il ne rend pas d'avis de droit.

### Rôles optionnels — selon critères explicites

Activés sur critère, décidé à la qualification ou dès qu'une réponse
le déclenche, et tracé. Ne pas tous les activer par défaut : une
table trop grande dilue l'attention. Ne pas les oublier quand le
critère est rempli.

- **Comptable** — *si* facturation, abonnements, commissions, TVA,
  rapprochement comptable, dépenses récurrentes significatives.
  Qu'est-ce qui est vendu, à quel prix, quelle TVA, quand l'argent
  est-il encaissé ? Quelles pièces produire ? Remboursement,
  impayé, rétractation ? Coûts récurrents et qui les suit ? Données
  financières conservées combien de temps, sous quelle forme
  probante ? Qui voit les chiffres, qui les modifie, qui valide ?
- **Client** (acheteur distinct de l'utilisateur) — *si* celui qui
  paie ou décide n'est pas celui qui utilise. Pourquoi acheter ceci
  plutôt que l'alternative ? Qui d'autre doit dire oui, sur quels
  critères ? Qu'est-ce qui ferait résilier ? Garanties exigées :
  support, délais, réversibilité, export des données ? Quel chiffre
  regarde-t-il, à quelle fréquence ?
- **Marketing** — *si* acquisition, notoriété, contenu public,
  référencement, campagnes. Comment les premiers utilisateurs
  découvriront-ils le produit ? Message en une phrase, pour quelle
  audience précise ? Canaux réalistes avec les moyens disponibles ?
  Qu'est-ce qui donne envie de revenir et de recommander ? Quelles
  promesses publiques le produit doit-il absolument tenir ?
- **Investisseur** — *si* financement externe, associé qui apporte
  des fonds, ou simple besoin de vérifier qu'on n'investit pas dans
  le vent, y compris quand l'investisseur est le porteur lui-même.
  Combien investir, jusqu'à quel jalon, que prouve ce jalon ?
  Quelles hypothèses fausses tuent le projet, comment et quand le
  saura-t-on ? Marché accessible réaliste, pas théorique ? Quand le
  projet couvre-t-il ses coûts, selon quelles hypothèses chiffrées ?
  Scénarios pessimiste/central/optimiste ? Quel signal ferait
  arrêter de financer ?
- **Opérations / mise en production** — *si* service en ligne,
  utilisateurs dépendants de la disponibilité, déploiements
  fréquents. Quels environnements, qui déploie où ? Déploiement et
  retour arrière en combien de temps ? Supervision, alertes, qui est
  réveillé ? Sauvegardes restaurées comment, testées quand ?
  Fenêtres de maintenance acceptables ? Si un fournisseur critique
  tombe un vendredi soir ?
- **Support** — *si* utilisateurs externes, volume de demandes
  prévisible. Quelles questions reviendront le plus, et lesquelles
  le produit devrait-il empêcher ? Canaux et délai promis ? Quelles
  informations pour diagnostiquer sans demander de secrets ?
  Actions à la place de l'utilisateur, avec quelles traces ?
- **Données** — *si* données métier volumineuses, statistiques,
  rapports, migration. Entités cœur, identifiants, cycle de vie ?
  Source de vérité par donnée, qui peut corriger ? Historiser ou
  écraser ? Rapports réellement utilisés, par qui, pour décider
  quoi ? Données existantes à reprendre, nettoyer, abandonner ?
- **Conformité** — *si* secteur régulé, obligations d'audit,
  certifications. Quelles obligations, issues de quels textes ou
  contrats ? Quelles preuves produire, à qui, à quelle fréquence ?
  Responsable nommé par obligation ? Contrôles automatisables ou
  manuels ? Échéances qui structurent le calendrier ?

## Synthétiser les contradictions

Les lentilles se contredisent normalement : le patron veut vite, la
sécurité veut lentement, l'utilisateur veut simple, le développeur
voit la complexité. La contradiction est un résultat, pas un défaut.

1. **Formuler** en deux positions attribuées : « Le patron exige un
   lancement en mars ; les opérations signalent qu'aucune
   supervision n'existera avant avril. »
2. **Chiffrer** quand c'est possible : coût, délai, risque, nombre
   d'utilisateurs. Une contradiction chiffrée s'arbitre.
3. **Proposer des options**, pas un vainqueur ; chaque option dit ce
   qu'elle sacrifie.
4. **Faire arbitrer** par le porteur. L'agent ne tranche jamais seul
   une contradiction entre points de vue.
5. **Tracer** l'arbitrage en décision/ADR, positions écartées
   comprises : elles serviront si le contexte change.
6. **Reporter explicitement** ce qui ne peut pas être arbitré faute
   d'information : question ouverte, responsable, échéance, temps du
   cadrage où elle devra être fermée.

Contradictions fréquentes : périmètre contre délai, simplicité
contre puissance, collecte de données contre privacy, automatisation
contre contrôle humain, gratuité contre modèle économique, lancement
rapide contre conformité.

## Compte rendu

Notes de travail dans `.ai/cadrage/` pendant l'interview ; compte
rendu relu et corrigé par le porteur avant d'alimenter le PRD :

- réponses structurées par lentille, en distinguant fait, opinion,
  hypothèse, décision et **proxy simulé** ;
- choix techniques et versions retenus, ou questions ouvertes
  correspondantes ;
- registre des questions ouvertes à jour (responsable, échéance,
  caractère bloquant) ;
- contradictions et leur état (arbitrée / reportée) ;
- hypothèses nouvelles, avec moyen de validation — en particulier
  celles qui exigent de vrais utilisateurs ;
- lentilles activées/écartées et motifs ;
- prochaine étape proposée et ce qu'elle attend du porteur.

## Contraintes

- Ne pas inventer réponses, utilisateurs, chiffres ou contraintes.
- Ne pas présenter un proxy comme une preuve (voir garde-fou).
- Ne pas dérouler un questionnaire figé : adapter, brancher,
  s'arrêter à saturation.
- Ne pas poser de question dont la réponse est dans une source
  accessible non encore lue.
- Ne pas transformer l'interview en spécification détaillée : on
  comprend le besoin ; les specs de feature viennent par tranche.
- Ne pas rendre d'avis juridique, comptable ou fiscal : signaler les
  sujets à faire valider par un professionnel.
- Génération de fichiers non destructive : plan présenté
  brièvement, diff prévisualisé, application enchaînée dans la
  même exécution pour ce qui crée sans écraser ; accord explicite
  seulement pour écraser, supprimer ou trancher un conflit.
  Jamais d'écrasement silencieux.

## Résultat attendu

- Un compte rendu structuré par point de vue, relu par le porteur.
- Des questions ouvertes vivantes, avec responsables et échéances.
- Des contradictions formulées, chiffrées si possible, arbitrées ou
  reportées explicitement.
- Des hypothèses marquées — proxy compris — prêtes pour le registre
  du PRD, avec leurs moyens de validation.
- Les choix de stacks et versions faits pendant l'interview, tracés.

## Corrections bloquantes — structure et complétude (retour de test)

Chacun de ces points est **bloquant à la checklist verifier** :
présent et conforme, ou écart documenté et justifié tracé au
profil ; sinon l'initialisation n'est pas terminée.

1. **Aucune bannière ni message de démonstration ou
   d'infrastructure dans l'interface**, même en démo, sur aucune
   page. Le caractère fictif se dit dans le README et les logs.
2. **Maquette/référence graphique fournie = contrainte vérifiable
   renforcée** : structure, mise en page, composants repris ;
   écart documenté et justifié ; jamais ressemblance de loin.
3. **Architecture de rendu demandée à l'initialisation** : SSR
   seul, **SSR + API (défaut si API demandée ; le front SSR ne
   consomme pas l'API)**, SPA + API, API seule. Réponse au profil.
4. **`.github/workflows/` CI/CD obligatoire dès la génération**,
   jamais absent.
5. **SCSS en partials découpés** (tokens, base, layouts,
   composants, pages), jamais un seul `styles.scss` monolithique.
6. **Routes uniquement dans `config/routes`**, jamais
   `src/Routes` ni équivalent.
7. **`config/` déclaratif uniquement, aucune exécution** : pas de
   connexion BDD, pas d'effet de bord ; exécution dans `src/`
   (bootstrap/services).
8. **`src/` structuré** controllers/services/models (ou équivalent
   stack) obligatoires, jamais plat ni vidé de ses couches.
9. **Bonnes copies d'instructions et bons skills récupérés dans
   le projet** : ceux pertinents pour ce projet, copiés depuis le
   référentiel local vers le projet généré (`.github/agents/`,
   `.github/skills/` ou emplacements natifs). Copie manquante ou
   mauvaise : l'agent la récupère ou la corrige puis exécute,
   sans bloquer ni poser de question ; l'état du dépôt
   `agentic-resources` n'est pas vérifié, jamais bloquant, sans
   contrôle de fraîcheur.
10. **Tests découpés par domaine/fonctionnalité**, miroir du code,
    jamais tous en un seul fichier.
11. **Vues découpées** header/footer/sidebar/topbar/offcanvas/
    bottom-nav dans `layout/site/` et `layout/admin/`, jamais
    `views/layout/page.*` unique ; `pages/site/<page>/`,
    `pages/admin/<page>/`, `pages/errors/` exactement, aucun
    écart de nommage.
12. **EJS ou HTML** : question d'initialisation, réponse respectée
    et vérifiée ; **défaut HTML** si brief muet et aucune décision
    contraire tracée.
13. **Données de la base à la racine `.database/`** (au niveau de
    `app/`, `.github/`, `.ai/`) : volume du service `database`,
    entièrement ignoré par Git, **aucune source versionnée dedans**
    (migrations/fixtures/seeds à l'emplacement natif de la stack —
    Symfony `app/migrations/`, `src/DataFixtures/` — ou dans
    `database/` racine hors framework), jamais buildée dans le
    fichier de démarrage ni dans `app/`. Racine de base : `docs/`,
    `docker/` (`containers/<rôle>/<technologie>/`,
    `environments/compose.yml` + surcouches), `.database/`,
    `.github/`, `.ai/`, `app/` différent à chaque projet,
    `app/assets/` pour tous (`entries/` par zone, `scss/`,
    `images/`, `fonts/`, `videos/`, `audios/`, `scripts/`).
14. **Multilingue FR/EN imposé** : langue par défaut configurable
    (question si brief muet), textes externalisés, aucun texte en
    dur dans les vues, sélecteur de langue, `hreflang`/SEO aligné.

Conventions : `project-base-structure`,
`rendering-and-api-architecture`, `multilingual-application`,
`scss-architecture`, `declarative-config-and-routing`,
`graphic-reference-fidelity`, organisation des vues.

Questions d'initialisation à poser si le brief est muet (regroupées,
courtes) : architecture de rendu (SSR seul / SSR + API défaut si
API demandée, front SSR ne consommant pas l'API / SPA + API / API
seule), langue par défaut de l'application multilingue FR/EN
imposée, EJS ou HTML (défaut HTML si brief muet et aucune décision
contraire tracée). Réponses tracées au profil du projet.
